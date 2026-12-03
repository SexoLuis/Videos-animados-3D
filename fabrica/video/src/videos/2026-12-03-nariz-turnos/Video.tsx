/**
 * Ahora mismo respiras casi solo por un lado de la nariz (2026-12-03) — 44,7 s + remate
 * Protagonista: Don Chema. Secundarias: Doña Rosa y la Dra. Lupe.
 * Ciclo nasal: los cornetes (tejido eréctil) se congestionan y descongestionan por turnos (control autónomo);
 * ~80 % de los adultos; cada ~2-6 h según la fuente; acostado de lado se congestiona el orificio de abajo.
 * Los cornetes son «almohadillas-globo» rosas con ojitos. Sin texto salvo cifras.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Gota, Zzz, Video, PlanoDef } from '../../lib/base';
import { Persona, REPARTO } from '../../lib/Reparto';
import { Ojitos, Boquita, Cerebro } from '../../lib/Cuerpo';
import type { Ojos } from '../../lib/Cuerpo';
import { Cifra, BurbujaSueno } from '../../lib/Utileria';
import { Reloj, SalaControl, Recamara } from '../../lib/Escenarios';
import { Sala, Consultorio, TejidoCuerpo } from '../../lib/Invierno';
import tiempos from './tiempos.json';

export const TOTAL = 1396;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const CHEMA = REPARTO.abuelo;
const ROSA = REPARTO.abuela;
const LUPE = REPARTO.doctora;

// ---------- utilería propia ----------
/** Chorrito de aire: líneas onduladas que salen de (x,y) hacia dir (grados); fuerza 0-1 */
const Aire: React.FC<{ x: number; y: number; dir?: number; fuerza?: number; s?: number; seed?: number }> = ({ x, y, dir = 90, fuerza = 1, s = 1, seed = 0 }) => {
  const f = useCurrentFrame();
  if (fuerza <= 0.02) return null;
  return (
    <g transform={`translate(${x},${y}) rotate(${dir - 90}) scale(${s})`}>
      {[0, 1, 2].map((k) => {
        const p = ((f * (1.5 + fuerza * 2) + k * 33 + seed * 11) % 100) / 100;
        const len = 60 + fuerza * 220;
        const off = (k - 1) * (10 + fuerza * 26);
        const d = `M${off},${20 + p * len} q${12 * fuerza},${25} 0,${50} q${-12 * fuerza},${25} 0,${50}`;
        return <g key={k} opacity={(1 - p) * (0.4 + fuerza * 0.6)}><path d={d} fill="none" stroke={INK} strokeWidth={10 + fuerza * 10} strokeLinecap="round" opacity={0.5} />
          <path d={d} fill="none" stroke="#eaf6ff" strokeWidth={4 + fuerza * 8} strokeLinecap="round" /></g>;
      })}
    </g>
  );
};

/** Corte de la nariz por dentro: dos pasillos con su almohadilla-globo (cornete). l, r = cuánto se infla cada una (0-1). */
const NarizCorte: React.FC<{ x: number; y: number; s?: number; l: number; r: number; ojosL?: Ojos; ojosR?: Ojos; sangre?: boolean; casco?: boolean; humedad?: number; rot?: number }> = ({ x, y, s = 1, l, r, ojosL, ojosR, sangre = false, casco = false, humedad = 0, rot = 0 }) => {
  const f = useCurrentFrame();
  const lado = (sg: number, inf: number, ojos: Ojos | undefined) => {
    const rx = 46 + inf * 74;
    const cx = sg * (250 - rx * 0.55);
    return (
      <g>
        {/* pasillo */}
        <path d={`M${sg * 34},-330 Q${sg * 300},-250 ${sg * 300},80 Q${sg * 300},330 ${sg * 140},400 L${sg * 34},400 Z`} fill="#7a1e3a" {...P} />
        {/* aire que pasa por el lado abierto */}
        {inf < 0.6 && [0, 1, 2].map((k) => {
          const p = ((f * 3 + k * 33) % 100) / 100;
          return <path key={k} d={`M${sg * (110 - k * 24)},${380 - p * 640} q${sg * 14},-30 0,-60`} fill="none" stroke="#eaf6ff" strokeWidth={10} strokeLinecap="round" opacity={(1 - inf) * (1 - p) * 0.9} />;
        })}
        {/* almohadilla (cornete) */}
        <g transform={`translate(${cx},40)`}>
          {sangre && <ellipse rx={rx + 26} ry={236} fill="#ff4a6a" opacity={0.15 + 0.1 * Math.sin(f / 5)} />}
          <ellipse rx={rx} ry={210} fill={inf > 0.5 ? '#ff6a86' : '#f59aaa'} {...P} />
          <path d={`M${-rx * 0.4},-150 Q${-rx * 0.6},0 ${-rx * 0.4},150`} fill="none" stroke="#c8506a" strokeWidth={6} strokeLinecap="round" />
          <ellipse cx={-rx * 0.35} cy={-120} rx={rx * 0.25} ry={30} fill="#fff" opacity={0.4} />
          <Ojitos y={-30} sep={Math.min(24, rx * 0.35)} r={14} tipo={ojos ?? (inf > 0.5 ? 'normal' : 'sueño')} piel="#f59aaa" />
          <Boquita y={20} tipo={inf > 0.5 ? 'grande' : 'sonrisa'} w={12} />
          {casco && <path d={`M-40,-190 Q-40,-250 0,-250 Q40,-250 40,-190 Z`} fill="#ffd23f" {...P} strokeWidth={5} />}
          {sangre && [0, 1, 2, 3].map((k) => { const p = ((f * 2 + k * 25) % 100) / 100; return <circle key={k} cx={sg * -rx * 0.2} cy={200 - p * 380} r={11} fill="#e8303a" stroke={INK} strokeWidth={3} opacity={1 - p * 0.5} />; })}
        </g>
        {/* gotitas de humedad en el lado que descansa */}
        {humedad > 0 && inf < 0.5 && [0, 1, 2].map((k) => <Gota key={'h' + k} x={sg * (120 + k * 30)} y={-120 + k * 110 + Math.sin(f / 8 + k) * 10} s={0.7 * humedad} />)}
      </g>
    );
  };
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
      <path d="M0,-470 C90,-320 300,40 340,280 Q360,430 200,450 Q100,480 0,450 Q-100,480 -200,450 Q-360,430 -340,280 C-300,40 -90,-320 0,-470 Z" fill="#f0c8a0" {...P} />
      <path d="M220,120 Q300,240 290,360" fill="none" stroke="#d8a47c" strokeWidth={16} strokeLinecap="round" />
      {lado(-1, l, ojosL)}
      {lado(1, r, ojosR)}
      {/* tabique */}
      <rect x={-24} y={-340} width={48} height={760} rx={20} fill="#f4b0b8" {...P} />
      {/* fosas */}
      {[-1, 1].map((sg) => <ellipse key={sg} cx={sg * 120} cy={420} rx={80} ry={30} fill="#3a1020" {...P} strokeWidth={5} />)}
    </g>
  );
};

/** Flecha grande hacia abajo (gravedad) */
const FlechaAbajo: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-40,-140 L40,-140 L40,0 L100,0 L0,120 L-100,0 L-40,0 Z" fill="#ffd23f" {...P} />
  </g>
);

/** Cara mínima en círculo (para la fila de 5 personas) */
const Carita: React.FC<{ x: number; y: number; c: string; on: boolean; s?: number }> = ({ x, y, c, on, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-70,200 L-70,110 Q-70,70 -30,66 L30,66 Q70,70 70,110 L70,200 Z" fill={c} {...P} />
      <circle r={62} fill="#f1b38a" {...P} />
      <circle cx={-20} cy={-8} r={7} fill={INK} /><circle cx={20} cy={-8} r={7} fill={INK} />
      <path d="M-8,10 Q0,26 8,10" fill="#dc9670" stroke={INK} strokeWidth={4} />
      {on && <g transform={`translate(0,-110) rotate(${f * 6})`}>
        <path d="M-34,0 A34,34 0 0 1 34,0" fill="none" stroke="#7ed957" strokeWidth={10} strokeLinecap="round" />
        <path d="M34,0 A34,34 0 0 1 -34,0" fill="none" stroke="#6ec8ff" strokeWidth={10} strokeLinecap="round" />
        <path d="M24,-8 L44,-8 L34,10 Z" fill="#7ed957" />
      </g>}
    </g>
  );
};

/** Palomita verde */
const Palomita: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <circle r={70} fill="#7ed957" {...P} />
    <path d="M-30,0 l20,24 l40,-46" fill="none" stroke={INK} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

/** Globo (pantalla de la sala de control) */
const Globo: React.FC<{ x: number; y: number; a: number; c: string }> = ({ x, y, a, c }) => (
  <g transform={`translate(${x},${y})`}>
    <path d={`M0,${70 * a + 20} q-14,40 6,90`} fill="none" stroke="#fff" strokeWidth={4} opacity={0.7} />
    <ellipse cx={0} cy={0} rx={30 + 50 * a} ry={36 + 60 * a} fill={c} {...P} />
    <ellipse cx={-12 * a - 6} cy={-24 * a - 6} rx={8 + 8 * a} ry={14 + 10 * a} fill="#fff" opacity={0.45} />
  </g>
);

// pos de las fosas del personaje (cabeza ~200 arriba de los hombros; fosas en y≈+38 de la cabeza)
const fosa = (x: number, y: number, s: number, sg: number): [number, number] => [x + sg * 10 * s, y - 200 * s + 42 * s];

// =============== planos ===============
const P1: React.FC = () => { // Ahora mismo respiras casi solo por un lado de la nariz.
  const f = useCurrentFrame();
  const z = f < 8 ? ip(f, [0, 8], [0.9, 1.25]) : ip(f, [8, 127], [1.25, 1.12]);
  const [sx, sy] = f < 24 ? shake(f * 0.5, 8 * Math.exp(-f / 6)) : [0, 0];
  const X = 540, Y = 1640, S = 2.3;
  const [lx, ly] = fosa(X, Y, S, -1), [rx, ry] = fosa(X, Y, S, 1);
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540 + sx} cy={1180 + sy} s={z}>
        <Sala piso={1900}>
          <Persona r={CHEMA} x={X} y={Y} s={S} cabeza={{ boca: 'o', cejas: 'arriba', mira: [0, 0.6] }} />
          <Aire x={lx} y={ly} dir={115} fuerza={1} s={2} />
          <Aire x={rx} y={ry} dir={65} fuerza={0.15} s={2} seed={3} />
        </Sala>
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // Tápate un orificio y luego el otro: uno deja pasar más aire.
  const f = useCurrentFrame();
  const cambia = f > 45;
  const X = 380, Y = 1400, S = 1.0;
  const [lx, ly] = fosa(X, Y, S, -1), [rx, ry] = fosa(X, Y, S, 1);
  // tapa el derecho primero (sale fuerte el izquierdo), luego el izquierdo (sale flojito el derecho)
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={ip(f, [0, 132], [470, 520])} cy={1150} s={ip(f, [0, 132], [1.15, 1.25])}>
        <Sala piso={1700}>
          <Persona r={ROSA} x={830} y={1440} s={0.8} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-1, 0] }}
            brazoD={{ e: [180, 40], m: [20, -150], mano: 'señala' }} />
          <Persona r={CHEMA} x={X} y={Y} s={S} cabeza={{ boca: cambia ? 'ondulada' : 'sonrisa', cejas: cambia ? 'preocupado' : 'arriba', mira: [0, 0.3] }}
            brazoD={cambia ? { e: [200, 140], m: [150, 260] } : { e: [190, 20], m: [30, -150], mano: 'señala' }}
            brazoI={cambia ? { e: [-190, 20], m: [-30, -150], mano: 'señala' } : { e: [-200, 140], m: [-150, 260] }} />
          {!cambia ? <Aire x={lx} y={ly} dir={120} fuerza={1} s={1.3} /> : <Aire x={rx} y={ry} dir={60} fuerza={0.2} />}
        </Sala>
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // Se llama ciclo nasal, y le pasa a cuatro de cada cinco adultos.
  const f = useCurrentFrame();
  const cols = ['#ed5446', '#3f7fe0', '#4ccf6a', '#9a5ab8', '#ffc83d'];
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1120} s={ip(f, [0, 144], [1.0, 1.08])}>
        <Consultorio piso={1640}>
          {[0, 1, 2, 3, 4].map((i) => <Carita key={i} x={160 + i * 190} y={1080} c={cols[i]} on={i !== 2 && f > 60 + i * 8} s={0.95 * pop(f, i * 5)} />)}
          <Persona r={LUPE} x={540} y={1560} s={0.62} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0, -1] }}
            brazoD={{ e: [180, 0], m: [260, -160], mano: 'señala' }} />
        </Consultorio>
        {f > 70 && <Cifra x={540} y={900} texto="4 / 5" s={0.7 * pop(f, 70)} />}
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // Dentro de tu nariz hay unas almohadillas que se llenan de sangre.
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={1140} s={ip(f, [0, 111], [0.9, 1.05])}>
        <TejidoCuerpo tono={0.3}>
          <NarizCorte x={540} y={1210} s={1.0} l={ip(f, [10, 80], [0.2, 0.9])} r={0.25} sangre={f > 30} />
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // Tu cerebro infla una y desinfla la otra, como dos globos.
  const f = useCurrentFrame();
  const a = ip(f, [20, 70], [1, 0]);
  const palanca = ip(f, [16, 26], [0, 1]);
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={560} cy={1150} s={ip(f, [0, 124], [1.0, 1.08])}>
        <SalaControl modo={0.6} palanca={palanca}>
          <g transform="translate(330,1170)"><Cerebro audifonos ojos="feliz" boca="sonrisa" mira={[1, -0.4]} /></g>
          <rect x={560} y={680} width={440} height={420} rx={24} fill="#14101c" {...P} />
          <rect x={580} y={700} width={400} height={380} rx={14} fill="#1a3a3a" />
          <Globo x={690} y={880} a={a} c="#ff6a86" />
          <Globo x={880} y={880} a={1 - a} c="#ff6a86" />
        </SalaControl>
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // Cada dos a seis horas, cambian de turno.
  const f = useCurrentFrame();
  const t = ip(f, [10, 70], [0, 1]);
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={1160} s={ip(f, [0, 89], [1.0, 1.06])}>
        <TejidoCuerpo tono={0.3}>
          <NarizCorte x={540} y={1260} s={0.85} l={0.9 - 0.7 * t} r={0.2 + 0.7 * t} casco />
          <Reloj x={540} y={720} r={110} hora={2 + lin(f, [0, 89], [0, 4])} ojos="normal" />
        </TejidoCuerpo>
        {f > 20 && <Cifra x={830} y={760} texto="2-6" s={0.42 * pop(f, 20)} />}
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // Así, el lado que descansa recupera humedad, y tu nariz no se reseca.
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={ip(f, [0, 135], [520, 420])} cy={1160} s={ip(f, [0, 135], [1.05, 1.25])}>
        <TejidoCuerpo tono={0.3}>
          <NarizCorte x={540} y={1180} s={1.0} l={0.15} r={0.9} ojosL="sueño" humedad={pop(f, 20)} />
          <Zzz x={340} y={860} s={0.9} />
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // Y al acostarte de lado, la gravedad tapa justo el orificio de abajo.
  const f = useCurrentFrame();
  const burb = pop(f, 40);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1180} s={ip(f, [0, 129], [1.05, 1.12])}>
        <Recamara hora={2} camaY={1400}>
          {/* colchón y almohada */}
          <rect x={150} y={1260} width={780} height={140} rx={30} fill="#f4f1ea" {...P} />
          <ellipse cx={300} cy={1240} rx={150} ry={60} fill="#fff" {...P} />
          <g transform="translate(560,1210) rotate(-90)">
            <Persona r={CHEMA} x={0} y={0} s={0.62} cabeza={{ boca: 'sonrisa', dormido: true }} brazoI={{ e: [-180, 160], m: [-120, 250] }} brazoD={{ e: [180, 160], m: [120, 250] }} />
          </g>
          <path d="M520,1130 Q720,1080 940,1140 L940,1400 L500,1400 Z" fill="#3f6fae" {...P} />
          <Zzz x={260} y={1020} s={0.7} />
          {burb > 0 && (
            <BurbujaSueno x={700} y={780} s={0.95 * burb} desdeX={360} desdeY={1080}>
              <NarizCorte x={0} y={0} s={0.27} l={0.15} r={ip(f, [50, 100], [0.3, 1])} rot={-90} />
            </BurbujaSueno>
          )}
          {f > 70 && <FlechaAbajo x={960} y={860} s={0.7 * pop(f, 70)} />}
        </Recamara>
      </Cam>
    </Stage>
  );
};

const P9: React.FC = () => { // No estás enfermo: es tu nariz trabajando por turnos.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1150} s={ip(f, [0, 113], [1.1, 1.18])}>
        <Sala piso={1700}>
          <Persona r={CHEMA} x={420} y={1420} s={0.95} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [0.6, -0.3] }}
            brazoD={{ e: [230, 40], m: [260, -120], mano: 'puño' }} />
          {/* termómetro normal */}
          <g transform={`translate(840,1150) rotate(20) scale(${pop(f, 6)})`}>
            <rect x={-26} y={-200} width={52} height={330} rx={26} fill="#f4f6f8" {...P} />
            <rect x={-10} y={-60} width={20} height={170} rx={10} fill="#ff5a5a" />
            <circle cx={0} cy={150} r={44} fill="#ff5a5a" {...P} />
          </g>
          {f > 40 && <Palomita x={840} y={860} s={pop(f, 40)} />}
        </Sala>
      </Cam>
    </Stage>
  );
};

const P10: React.FC = () => { // Pero si un lado vive tapado siempre, ahí sí, ve al médico.
  const f = useCurrentFrame();
  const luz = 0.5 + 0.5 * Math.sin(f / 4);
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={ip(f, [0, 132], [520, 580])} cy={1120} s={ip(f, [0, 132], [1.05, 1.15])}>
        <Consultorio piso={1640}>
          <Persona r={CHEMA} x={700} y={1420} s={0.85} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [-1, 0], sudor: 1 }} />
          <Persona r={LUPE} x={260} y={1400} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [1, 0] }}
            brazoD={{ e: [220, -20], m: [330, -90], mano: 'puño' }} />
          {/* lamparita */}
          <g transform="translate(600,1150)">
            <path d={`M0,0 L80,-40 L80,40 Z`} fill="#fff8c0" opacity={0.3 + 0.3 * luz} />
            <rect x={-60} y={-18} width={70} height={36} rx={10} fill="#c8ccd8" {...P} strokeWidth={4} />
          </g>
          {f > 70 && <g transform={`translate(${700},${880}) scale(${pop(f, 70)})`}><circle r={60} fill="#6ec8ff" {...P} /><path d="M-26,0 L26,0 M0,-26 L0,26" stroke="#fff" strokeWidth={14} strokeLinecap="round" /></g>}
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P11: React.FC = () => { // Así que tu nariz no está fallando... solo está haciendo su cambio de turno.
  const f = useCurrentFrame();
  const burb = pop(f, 30);
  const choca = ip(f, [70, 95], [0, 1]);
  const guino = f > 115;
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 172], [1180, 1140])} s={ip(f, [0, 172], [1.2, 1.1])}>
        <Sala piso={1700}>
          <Persona r={CHEMA} x={540} y={1500} s={1.0} cabeza={{ boca: 'sonrisa', cejas: guino ? 'picaro' : 'arriba', mira: guino ? [0, 0] : [0.7, -0.7], ojoGuino: guino && f < 145 }}
            brazoD={guino ? { e: [230, 40], m: [210, -120], mano: 'puño' } : undefined} />
          {burb > 0 && (
            <BurbujaSueno x={780} y={800} s={1.1 * burb} desdeX={640} desdeY={1180}>
              {[-1, 1].map((sg) => (
                <g key={sg} transform={`translate(${sg * (60 - choca * 18)},${sg * 10}) rotate(${sg * (10 - choca * 25)})`}>
                  <ellipse rx={42} ry={70} fill="#f59aaa" stroke={INK} strokeWidth={5} />
                  <Ojitos y={-10} sep={14} r={9} tipo="feliz" piel="#f59aaa" />
                  <path d="M-30,-60 Q-30,-96 0,-96 Q30,-96 30,-60 Z" fill="#ffd23f" stroke={INK} strokeWidth={4} />
                </g>
              ))}
              {choca > 0.9 && [0, 1, 2, 3].map((k) => <line key={k} x1={0} y1={-90} x2={Math.cos(k * 1.2 - 2.6) * 70} y2={-90 + Math.sin(k * 1.2 - 2.6) * 70} stroke="#ffd23f" strokeWidth={8} strokeLinecap="round" />)}
            </BurbujaSueno>
          )}
        </Sala>
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [115, P2, 'barrido'], [247, P3, 'iris'], [391, P4, 'zoom'], [502, P5, 'destello'], [626, P6, 'zoom'],
  [715, P7, 'fundido'], [850, P8, 'barrido'], [979, P9, 'destello'], [1092, P10, 'empuje'], [1224, P11, 'zoom'],
];
const CLAVES = ['lado', 'aire.', 'ciclo', 'cuatro', 'almohadillas', 'globos.', 'turno.', 'humedad,', 'gravedad', 'enfermo:', 'turnos.', 'médico.', 'fallando...', 'cambio'];

export const Componente: React.FC = () => <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />;
