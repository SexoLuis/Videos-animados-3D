/**
 * Con el frío, tus testículos suben solos (2026-12-02) — 45,8 s + remate
 * Protagonista: el barbudo (en la nieve, con gorro). Secundaria: la Dra. Lupe.
 * Metáfora (nada explícito): «los gemelos», dos bolitas con ojitos y gorro de lana que viven en una «hamaca-aire acondicionado»
 * y suben en elevador con el frío (los jala el cremáster, un músculo rojo con rayas y ojitos) y bajan en hamaca con el calor.
 * Los espermatozoides son los «nadadores» de lib/Nadador.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Gota, Video, PlanoDef, mix } from '../../lib/base';
import { Barbudo } from '../../lib/Barbudo';
import { Persona, REPARTO } from '../../lib/Reparto';
import { Ojitos, Boquita } from '../../lib/Cuerpo';
import type { Ojos } from '../../lib/Cuerpo';
import { Cifra, Nieve } from '../../lib/Utileria';
import { Nadador } from '../../lib/Nadador';
import tiempos from './tiempos.json';

export const TOTAL = 1430;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const LUPE = REPARTO.doctora;
const GORROS = ['#ff5a7a', '#ffd23f', '#3fb8a8', '#8a7ae0', '#ff9a3c', '#6ec8ff'];
type BocaN = 'sonrisa' | 'o' | 'bostezo' | 'plana' | 'triste' | 'grande';

// ---------- utilería propia ----------
/** Sol con lentes oscuros */
const Sol: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 90 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y})`}>
      <circle r={r * 1.8} fill="#ffcf4a" opacity={0.18} />
      <g transform={`rotate(${f})`}>{Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M-14,${-r - 14} L0,${-r - 54} L14,${-r - 14} Z`} fill="#ffcf4a" {...P} strokeWidth={4} transform={`rotate(${i * 36})`} />)}</g>
      <circle r={r} fill="#ffd23f" {...P} />
      <path d={`M${-r * 0.6},${-r * 0.2} h${r * 0.5} v${r * 0.25} a${r * 0.25},${r * 0.2} 0 0 1 ${-r * 0.5},0 Z M${r * 0.1},${-r * 0.2} h${r * 0.5} v${r * 0.25} a${r * 0.25},${r * 0.2} 0 0 1 ${-r * 0.5},0 Z`} fill={INK} />
      <line x1={-r * 0.1} x2={r * 0.1} y1={-r * 0.15} y2={-r * 0.15} stroke={INK} strokeWidth={6} />
      <path d={`M${-r * 0.35},${r * 0.35} Q0,${r * 0.6} ${r * 0.35},${r * 0.35}`} fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
    </g>
  );
};

/** Un gemelo: bolita rosada con ojitos, gorro de lana (frío) o lentes de sol (calor) */
const Gemelo: React.FC<{ x: number; y: number; s?: number; ojos?: Ojos; boca?: BocaN; gorro?: string; lentes?: boolean; tiembla?: number; seed?: number; mira?: [number, number]; sudor?: number; bufanda?: string }> = ({
  x, y, s = 1, ojos = 'normal', boca = 'sonrisa', gorro, lentes = false, tiembla = 0, seed = 0, mira = [0, 0], sudor = 0, bufanda }) => {
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, tiembla * 5, seed);
  const bob = Math.sin(f / 8 + seed) * 4;
  const c = '#f6a6b6';
  return (
    <g transform={`translate(${x + sx},${y + sy + bob}) scale(${s})`}>
      <ellipse cx={0} cy={84} rx={70} ry={12} fill="#000" opacity={0.2} />
      <ellipse cx={0} cy={0} rx={78} ry={84} fill={c} {...P} />
      <path d="M40,-60 Q74,-10 50,56 Q70,0 40,-60 Z" fill="#e0889a" />
      <ellipse cx={-30} cy={-44} rx={22} ry={11} fill="#fff" opacity={0.6} />
      <circle cx={-44} cy={22} r={12} fill="#f07a8a" opacity={0.6} /><circle cx={44} cy={22} r={12} fill="#f07a8a" opacity={0.6} />
      <Ojitos y={-6} sep={26} r={17} tipo={ojos} piel={c} mira={mira} />
      {lentes && (
        <g>
          <path d="M-52,-20 h40 v18 a20,16 0 0 1 -40,0 Z M12,-20 h40 v18 a20,16 0 0 1 -40,0 Z" fill={INK} />
          <line x1={-12} x2={12} y1={-16} y2={-16} stroke={INK} strokeWidth={5} />
          <path d="M-46,-14 l10,0" stroke="#fff" strokeWidth={4} strokeLinecap="round" />
        </g>
      )}
      <Boquita y={34} tipo={boca} w={16} />
      {tiembla > 0.3 && boca === 'plana' && <path d="M-16,34 h32" stroke="#fff" strokeWidth={6} />}
      {gorro && (
        <g>
          <path d="M-70,-40 Q-70,-120 0,-124 Q70,-120 70,-40 Z" fill={gorro} {...P} />
          {[-40, -15, 10, 35].map((gx) => <line key={gx} x1={gx} y1={-110} x2={gx + 4} y2={-50} stroke="#000" strokeOpacity={0.15} strokeWidth={8} />)}
          <rect x={-78} y={-56} width={156} height={30} rx={14} fill={mix(gorro, '#ffffff', 0.4)} {...P} strokeWidth={5} />
          <circle cx={0} cy={-128} r={20} fill="#fff" {...P} strokeWidth={5} />
        </g>
      )}
      {bufanda && <path d="M-66,52 Q0,80 66,52 L70,74 Q0,104 -70,74 Z M30,70 l10,60 l28,-6 l-14,-56 Z" fill={bufanda} {...P} strokeWidth={5} />}
      {sudor > 0 && <Gota x={60} y={-60 + ((f * 1.5 + seed * 7) % 30)} s={0.9} o={sudor} />}
    </g>
  );
};

/** Los dos gemelos juntos */
const Gemelos: React.FC<{ x: number; y: number; s?: number; frio?: number; calor?: number; ojos?: Ojos; boca?: BocaN; mira?: [number, number] }> = ({ x, y, s = 1, frio = 0, calor = 0, ojos, boca, mira }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <Gemelo x={-88} y={0} gorro={frio > 0.5 ? '#3f7fe0' : undefined} bufanda={frio > 0.5 ? '#ed5446' : undefined} lentes={calor > 0.5} tiembla={frio} sudor={calor > 0.5 ? 0.9 : 0}
      ojos={ojos ?? (frio > 0.5 ? 'susto' : calor > 0.5 ? 'normal' : 'feliz')} boca={boca ?? (frio > 0.5 ? 'plana' : 'sonrisa')} mira={mira} seed={0} />
    <Gemelo x={88} y={8} gorro={frio > 0.5 ? '#ed5446' : undefined} bufanda={frio > 0.5 ? '#ffd23f' : undefined} lentes={calor > 0.5} tiembla={frio} sudor={calor > 0.5 ? 0.9 : 0}
      ojos={ojos ?? (frio > 0.5 ? 'susto' : calor > 0.5 ? 'normal' : 'feliz')} boca={boca ?? (frio > 0.5 ? 'o' : 'grande')} mira={mira} seed={2} />
  </g>
);

/** Elevador con cables */
const Elevador: React.FC<{ x: number; y: number; children?: React.ReactNode }> = ({ x, y, children }) => (
  <g>
    <line x1={x - 120} x2={x - 120} y1={420} y2={y - 150} stroke={INK} strokeWidth={8} />
    <line x1={x + 120} x2={x + 120} y1={420} y2={y - 150} stroke={INK} strokeWidth={8} />
    <g transform={`translate(${x},${y})`}>
      <rect x={-230} y={-160} width={460} height={290} rx={24} fill="#5a6a9a" {...P} />
      <rect x={-210} y={-140} width={420} height={250} rx={16} fill="#2a3458" />
      <g transform="translate(0,20) scale(0.95)">{children}</g>
      <rect x={-230} y={100} width={460} height={34} rx={12} fill="#8a9ac8" {...P} />
    </g>
  </g>
);

/** Termómetro con carita y cifra */
const Termometro: React.FC<{ x: number; y: number; s?: number; nivel: number; cara?: Ojos; boca?: BocaN }> = ({ x, y, s = 1, nivel, cara = 'normal', boca = 'sonrisa' }) => {
  const h = 520;
  const col = mix('#3fa0ff', '#ff3a3a', nivel);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-50} y={-h} width={100} height={h + 20} rx={50} fill="#f4f6f8" {...P} />
      <rect x={-24} y={-h + 30 + (1 - nivel) * (h - 80)} width={48} height={(h - 50) - (1 - nivel) * (h - 80)} rx={24} fill={col} />
      {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={20} x2={44} y1={-h + 60 + i * 55} y2={-h + 60 + i * 55} stroke={INK} strokeWidth={5} />)}
      <circle cx={0} cy={60} r={90} fill={col} {...P} />
      <ellipse cx={-30} cy={30} rx={20} ry={12} fill="#fff" opacity={0.5} />
      <Ojitos y={50} sep={30} r={20} tipo={cara} piel={col} />
      <Boquita y={96} tipo={boca} w={18} />
    </g>
  );
};

/** Cremáster: músculo rojo con rayas blancas, ojitos y cejas de esfuerzo */
const Cremaster: React.FC<{ x: number; y: number; s?: number; esfuerzo?: number; ojos?: Ojos }> = ({ x, y, s = 1, esfuerzo = 0, ojos = 'normal' }) => {
  const f = useCurrentFrame();
  const sq = 1 - esfuerzo * 0.12 + Math.sin(f / 3) * 0.02 * esfuerzo;
  return (
    <g transform={`translate(${x},${y}) scale(${s * (2 - sq)},${s * sq})`}>
      <ellipse cx={0} cy={150} rx={150} ry={20} fill="#000" opacity={0.2} />
      <path d="M-120,0 Q-150,-130 0,-140 Q150,-130 120,0 Q140,120 0,130 Q-140,120 -120,0 Z" fill="#e8505b" {...P} />
      {[-70, -25, 20, 65].map((lx) => <path key={lx} d={`M${lx},-110 Q${lx + 20},0 ${lx},110`} fill="none" stroke="#fff" strokeOpacity={0.55} strokeWidth={7} strokeLinecap="round" />)}
      <path d="M-90,-60 Q-60,-110 -10,-110" fill="none" stroke="#ff8a90" strokeWidth={14} strokeLinecap="round" />
      <Ojitos y={-20} sep={40} r={26} tipo={ojos} piel="#e8505b" />
      {esfuerzo > 0.3 && [-1, 1].map((sg) => <line key={sg} x1={sg * 18} x2={sg * 66} y1={-56} y2={-66 + 8} stroke={INK} strokeWidth={9} strokeLinecap="round" transform={`rotate(${sg * 12})`} />)}
      <path d={esfuerzo > 0.3 ? 'M-30,40 h60' : 'M-24,36 Q0,56 24,36'} fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      {esfuerzo > 0.3 && <path d="M-26,40 h52" stroke="#fff" strokeWidth={5} />}
      {esfuerzo > 0.3 && <Gota x={110} y={-90 + ((f * 2) % 30)} s={0.9} />}
    </g>
  );
};

/** Aire acondicionado con carita que sopla aire frío */
const AireAcondicionado: React.FC<{ x: number; y: number; s?: number; ojos?: Ojos; sopla?: boolean }> = ({ x, y, s = 1, ojos = 'feliz', sopla = true }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-200} y={-90} width={400} height={180} rx={30} fill="#f4f6f8" {...P} />
      <rect x={-180} y={30} width={360} height={40} rx={10} fill="#c8d4e4" {...P} strokeWidth={4} />
      {[0, 1, 2, 3].map((k) => <line key={k} x1={-160} x2={160} y1={40 + k * 8} y2={40 + k * 8} stroke={INK} strokeWidth={2} opacity={0.4} />)}
      <circle cx={150} cy={-56} r={9} fill="#4ccf6a" />
      <Ojitos y={-30} sep={50} r={22} tipo={ojos} piel="#f4f6f8" />
      <Boquita y={6} tipo="sonrisa" w={16} />
      {sopla && [0, 1, 2].map((k) => {
        const p = ((f / 30 + k / 3) % 1);
        return <path key={k} d={`M${-120 + k * 120},${90 + p * 140} q20,20 0,40 q-20,20 0,40`} fill="none" stroke="#9fe0ff" strokeWidth={10} strokeLinecap="round" opacity={1 - p} />;
      })}
    </g>
  );
};

/** Hamaca colgada entre dos postes */
const Hamaca: React.FC<{ y?: number; baja?: number; children?: React.ReactNode }> = ({ y = 1100, baja = 0, children }) => {
  const f = useCurrentFrame();
  const sw = Math.sin(f / 20) * 14;
  const yy = y + baja * 160;
  return (
    <g>
      {[160, 920].map((px) => <rect key={px} x={px - 18} y={y - 300} width={36} height={800} rx={10} fill="#8a5a3a" {...P} />)}
      <path d={`M178,${y - 220} Q540,${yy + 60} 902,${y - 220}`} fill="none" stroke={INK} strokeWidth={6} />
      <g transform={`translate(${sw},0)`}>
        {children}
        <path d={`M200,${y - 200} Q540,${yy + 180} 880,${y - 200} Q540,${yy + 110} 200,${y - 200} Z`} fill="#ff9a3c" {...P} />
        {[0, 1, 2, 3].map((k) => <path key={k} d={`M${300 + k * 160},${y - 40 + (k === 1 || k === 2 ? 60 : 0) + baja * 100} l0,40`} stroke="#fff" strokeOpacity={0.5} strokeWidth={10} strokeLinecap="round" />)}
      </g>
    </g>
  );
};

/** Barbudo con gorro de lana (encima de su cabeza) */
const GorroLana: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = '#3f7fe0' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-150,-10 Q-150,-170 0,-176 Q150,-170 150,-10 Z" fill={c} {...P} />
    {[-90, -45, 0, 45, 90].map((gx) => <line key={gx} x1={gx} y1={-150} x2={gx + 6} y2={-30} stroke="#000" strokeOpacity={0.15} strokeWidth={12} />)}
    <rect x={-165} y={-40} width={330} height={60} rx={26} fill={mix(c, '#ffffff', 0.4)} {...P} />
    <circle cx={0} cy={-180} r={38} fill="#fff" {...P} />
  </g>
);

const Paisaje: React.FC<{ nieve?: boolean }> = ({ nieve = true }) => (
  <g>
    <path d="M-200,1350 Q300,1250 600,1330 Q900,1260 1300,1340 L1300,2000 L-200,2000 Z" fill={nieve ? '#eef4ff' : '#7ac05a'} {...P} />
    {[[150, 1290], [940, 1280]].map(([px, py], i) => (
      <g key={i} transform={`translate(${px},${py})`}>
        <rect x={-14} y={-20} width={28} height={70} fill="#6a4a3a" {...P} strokeWidth={4} />
        <path d="M0,-240 L90,-20 L-90,-20 Z" fill="#2f7a5a" {...P} />
        {nieve && <path d="M0,-240 L40,-140 Q0,-120 -40,-140 Z" fill="#fff" {...P} strokeWidth={4} />}
      </g>
    ))}
  </g>
);

// =============== planos ===============
const P1: React.FC = () => { // Con el frío, tus testículos suben solos, y es a propósito.
  const f = useCurrentFrame();
  const corte = f > 34;
  const sube = ip(f, [40, 100], [0, 1]);
  return (
    <Stage fondo="noche" bokeh={false}>
      {!corte ? (
        <Cam cx={540} cy={900} s={ip(f, [0, 34], [2.3, 2.0])}>
          <Paisaje />
          <g transform={`translate(${shake(f, 4)[0]},0)`}>
            <Barbudo x={540} y={1200} cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [0, 0] }} brazoI={{ e: [-120, 200], m: [100, 150], mano: 'puño' }} brazoD={{ e: [120, 200], m: [-100, 160], mano: 'puño' }} />
            <GorroLana x={540} y={880} s={1.02} />
          </g>
          <Nieve n={30} y0={0} />
        </Cam>
      ) : (
        <Cam cx={600} cy={ip(f, [34, 100], [1450, 1060])} s={ip(f, [34, 50, 129], [2.2, 1.6, 1.65])}>
          <Nieve n={30} />
          <Elevador x={540} y={lin(sube, [0, 1], [1500, 1000])}>
            <Gemelos x={0} y={-10} s={0.85} frio={1} />
          </Elevador>
          <g transform={`translate(860,${lin(sube, [0, 1], [1400, 900])})`} opacity={pop(f, 44)}>
            <path d="M0,-90 L70,0 L30,0 L30,90 L-30,90 L-30,0 L-70,0 Z" fill="#7ed957" {...P} />
          </g>
        </Cam>
      )}
    </Stage>
  );
};

const P2: React.FC = () => { // Pero lo curioso es que con calor hacen justo lo contrario: bajan.
  const f = useCurrentFrame();
  const calor = ip(f, [40, 70], [0, 1]);
  const baja = ip(f, [110, 140], [0, 1]);
  return (
    <Stage colores={[mix('#2a3a66', '#7a2432', calor), mix('#0b0e1e', '#1a0810', calor)]} bokeh={calor > 0.5}>
      <Cam cx={540} cy={ip(f, [0, 141], [1020, 1100])} s={ip(f, [0, 141], [1.3, 1.4])}>
        {calor < 0.5 && <Nieve n={24} o={1 - calor * 2} />}
        <g opacity={calor} transform={`translate(0,${(1 - calor) * -200})`}><Sol x={830} y={760} r={70} /></g>
        <Hamaca y={1050} baja={baja}>
          <Gemelos x={540} y={990 + baja * 150} s={1.15} frio={calor < 0.5 ? 1 : 0} calor={calor > 0.5 ? 1 : 0} boca={calor > 0.5 ? 'grande' : undefined} />
        </Hamaca>
        <g transform={`translate(860,${1500})`} opacity={pop(f, 112)}>
          <path d="M0,90 L70,0 L30,0 L30,-90 L-30,-90 L-30,0 L-70,0 Z" fill="#ff9a3c" {...P} />
        </g>
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // Todo es por la temperatura.
  const f = useCurrentFrame();
  const nivel = 0.5 + Math.sin(f / 8) * 0.25;
  return (
    <Stage fondo="grisMorado">
      <Cam cx={540} cy={1080} s={ip(f, [0, 60], [1.5, 1.15])}>
        <Termometro x={540} y={1250} s={1.1} nivel={nivel} cara={f > 30 ? 'feliz' : 'normal'} boca="grande" />
        <Gemelos x={540} y={1530} s={0.6} mira={[0, -1]} ojos="normal" boca="o" />
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // Para fabricar espermatozoides necesitan estar unos tres grados más fríos que tu cuerpo.
  const f = useCurrentFrame();
  const fase2 = f > 85;
  const t37 = Math.round(lin(f, [90, 130], [37, 34]));
  return (
    <Stage fondo="ciruela">
      <Cam cx={540} cy={1060} s={ip(f, [0, 85, 159], [1.0, 1.08, 1.0])}>
        {/* fábrica: banda transportadora con nadadores */}
        <rect x={60} y={1180} width={960} height={60} rx={30} fill="#5a6a9a" {...P} />
        {Array.from({ length: 8 }).map((_, i) => <circle key={i} cx={110 + i * 123} cy={1210} r={18} fill="#8a9ac8" stroke={INK} strokeWidth={4} transform={`rotate(${f * 6},${110 + i * 123},1210)`} />)}
        {[0, 1, 2, 3].map((i) => <Nadador key={i} x={((f * 4 + i * 290) % 1300) - 120} y={1110} s={0.42} gorro={GORROS[i]} seed={i} ojos="feliz" boca="grande" />)}
        <Gemelos x={540} y={850} s={0.95} ojos="feliz" />
        {/* casco de obra en los gemelos */}
        {[-70, 70].map((gx) => <path key={gx} d={`M${540 + gx - 60},${790} Q${540 + gx},${700} ${540 + gx + 60},${790} Z`} fill="#ffd23f" {...P} strokeWidth={5} />)}
        {fase2 && <Cifra x={540} y={1520} texto={`${t37}°`} s={0.9 * pop(f, 86)} />}
        {fase2 && <g transform={`translate(830,1440) scale(${pop(f, 100)})`}><path d="M0,90 L70,0 L30,0 L30,-90 L-30,-90 L-30,0 L-70,0 Z" fill="#3fa0ff" {...P} /></g>}
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // Por eso viven afuera, en el escroto, que funciona como un aire acondicionado.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche">
      <Cam cx={ip(f, [0, 138], [480, 760])} cy={ip(f, [0, 138], [1050, 1010])} s={ip(f, [0, 70, 138], [1.0, 1.3, 1.7])}>
        {/* casa = el cuerpo, calentita */}
        <path d="M80,880 L380,620 L680,880 Z" fill="#c0553f" {...P} />
        <rect x={120} y={870} width={520} height={460} fill="#f4c27a" {...P} />
        <rect x={190} y={950} width={150} height={140} rx={10} fill="#ffcf4a" {...P} />
        <circle cx={265} cy={1020} r={90} fill="#ffcf4a" opacity={0.25} />
        <rect x={420} y={1080} width={130} height={250} rx={10} fill="#8a5a3a" {...P} />
        <text x={265} y={1040} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={56} fill="#c0553f">37°</text>
        {/* aire acondicionado afuera, con los gemelos sentados encima */}
        <line x1={640} y1={1000} x2={720} y2={1000} stroke={INK} strokeWidth={10} />
        <AireAcondicionado x={850} y={1060} s={0.75} />
        <g transform={`translate(850,930) scale(${pop(f, 20)})`}>
          <Gemelos x={0} y={-20} s={0.62} ojos="feliz" boca="grande" />
        </g>
        {f > 60 && <text x={1000} y={1200} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={56} fill="#9fe0ff" stroke={INK} strokeWidth={3} opacity={pop(f, 60)}>34°</text>}
        <rect x={-300} y={1330} width={1700} height={500} fill="#1a2440" />
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // Cuando hace frío, un músculo llamado cremáster los jala hacia el cuerpo para calentarlos,
  const f = useCurrentFrame();
  const jala = ip(f, [60, 140], [0, 1]);
  const gy = lin(jala, [0, 1], [1430, 1120]);
  const my = lin(jala, [0, 1], [1150, 1450]);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 159], [1200, 1150])} s={ip(f, [0, 30, 159], [1.1, 1.05, 1.1])}>
        <Nieve n={28} />
        {/* zona calentita del cuerpo arriba */}
        {/* polea */}
        <circle cx={540} cy={800} r={56} fill="#c8ccd8" {...P} />
        <circle cx={540} cy={800} r={16} fill={INK} />
        <path d={`M360,${gy - 140} L360,800 Q360,744 420,744 L660,744 Q720,744 720,800 L720,${my - 130}`} fill="none" stroke={INK} strokeWidth={18} />
        <path d={`M360,${gy - 140} L360,800 Q360,744 420,744 L660,744 Q720,744 720,800 L720,${my - 130}`} fill="none" stroke="#c89060" strokeWidth={10} />
        <rect x={240} y={gy - 150} width={240} height={22} rx={8} fill="#8a5a3a" {...P} strokeWidth={5} />
        <line x1={260} y1={gy - 130} x2={300} y2={gy - 70} stroke={INK} strokeWidth={6} /><line x1={460} y1={gy - 130} x2={420} y2={gy - 70} stroke={INK} strokeWidth={6} />
        <Gemelos x={360} y={gy} s={0.72} frio={1} />
        <Cremaster x={740} y={my} s={0.8 * pop(f, 25)} esfuerzo={jala > 0 && jala < 1 ? 1 : 0.5} ojos={jala >= 1 ? 'feliz' : 'normal'} />
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // y la piel se arruga para no perder calor.
  const f = useCurrentFrame();
  const arruga = ip(f, [10, 60], [0, 1]);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 81], [1.25, 1.4])}>
        <Nieve n={20} o={0.7} />
        {/* bolsa de dormir que se arruga como acordeón */}
        <g transform="translate(540,1130)">
          <path d={`M-300,-60 ${Array.from({ length: 13 }).map((_, i) => `L${-300 + i * 50},${-60 + (i % 2 ? 30 * arruga : 0)}`).join(' ')} L300,200 Q0,${260 - arruga * 40} -300,200 Z`} fill="#3fb8a8" {...P} />
          {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${-250 + i * 100},-20 q${20 * arruga},${100} 0,${200}`} fill="none" stroke="#21948a" strokeWidth={10 * (0.3 + arruga)} strokeLinecap="round" />)}
        </g>
        <Gemelos x={540} y={1000} s={0.7} ojos={arruga > 0.8 ? 'feliz' : 'normal'} boca="sonrisa" />
        <circle cx={540} cy={1040} r={260} fill="#ff9a3c" opacity={0.12 * arruga} />
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // Cuando hace calor, se relajan y cuelgan para enfriarse.
  const f = useCurrentFrame();
  const baja = ip(f, [30, 80], [0, 1]);
  return (
    <Stage fondo="calor">
      <Cam cx={540} cy={1060} s={ip(f, [0, 105], [1.2, 1.32])}>
        <Sol x={840} y={760} r={70} />
        <Hamaca y={980} baja={baja}>
          <Gemelos x={540} y={920 + baja * 150} s={1.15} calor={1} boca="grande" />
        </Hamaca>
        {/* ventilador */}
        <g transform="translate(200,1560)">
          <rect x={-12} y={0} width={24} height={120} fill="#c8ccd8" {...P} strokeWidth={4} />
          <circle r={90} fill="#9fe0ff" opacity={0.3} {...P} />
          <g transform={`rotate(${f * 25})`}>{[0, 120, 240].map((a) => <ellipse key={a} rx={22} ry={70} cy={-40} fill="#6ec8ff" {...P} strokeWidth={4} transform={`rotate(${a})`} />)}</g>
          <circle r={14} fill={INK} />
        </g>
      </Cam>
    </Stage>
  );
};

const P9: React.FC = () => { // Una laptop sobre las piernas puede calentarlos casi tres grados,
  const f = useCurrentFrame();
  const n = Math.round(lin(f, [40, 100], [0, 3]));
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 114], [1000, 1080])} s={ip(f, [0, 114], [1.15, 1.35])}>
        {/* sillón */}
        <rect x={120} y={1100} width={840} height={360} rx={60} fill="#8a4a6a" {...P} />
        <rect x={60} y={1200} width={140} height={300} rx={50} fill="#9a5a7a" {...P} />
        <rect x={880} y={1200} width={140} height={300} rx={50} fill="#9a5a7a" {...P} />
        <Barbudo x={540} y={1120} s={0.9} cabeza={{ boca: f > 60 ? 'o' : 'sonrisa', cejas: f > 60 ? 'arriba' : 'normal', mira: [0, 0.8], sudor: f > 60 ? 1 : 0 }}
          brazoI={{ e: [-200, 200], m: [-60, 330], mano: 'abierta' }} brazoD={{ e: [200, 200], m: [60, 330], mano: 'abierta' }} />
        {/* piernas y laptop */}
        <rect x={340} y={1460} width={400} height={90} rx={40} fill="#3a4a7a" {...P} />
        <g transform="translate(540,1450)">
          <path d="M-170,0 L170,0 L190,30 L-190,30 Z" fill="#c8ccd8" {...P} />
          <path d="M-150,0 L-130,-210 L130,-210 L150,0 Z" fill="#9aa4b8" {...P} />
          <path d="M-128,-20 L-112,-190 L112,-190 L128,-20 Z" fill="#6ec8ff" />
          {[0, 1, 2].map((k) => { const p = ((f / 25 + k / 3) % 1); return <path key={k} d={`M${-100 + k * 100},${40 + p * 60} q15,-20 0,-40 q-15,-20 0,-40`} transform={`translate(0,${-p * 120})`} fill="none" stroke="#ff7a3a" strokeWidth={8} strokeLinecap="round" opacity={1 - p} />; })}
        </g>
      </Cam>
      {f > 40 && <Cifra x={830} y={760} texto={`+${n}°`} s={0.75} />}
    </Stage>
  );
};

const P10: React.FC = () => { // y el calor prolongado afecta al esperma.
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor">
      <Cam cx={540} cy={1060} s={ip(f, [0, 84], [1.3, 1.1])}>
        <circle cx={540} cy={1060} r={420} fill="#ff5a3a" opacity={0.12 + Math.sin(f / 5) * 0.04} />
        {[0, 1, 2].map((i) => (
          <Nadador key={i} x={300 + i * 230 + Math.sin(f / 15 + i) * 20} y={900 + i * 200} s={0.6} rot={i % 2 ? 15 : -15} gorro={GORROS[i + 1]} ojos="sueño" boca="triste" vel={0.3} sudor={1} seed={i} />
        ))}
        <Termometro x={900} y={1500} s={0.45} nivel={0.95} cara="susto" boca="o" />
      </Cam>
    </Stage>
  );
};

const P11: React.FC = () => { // Si notas dolor fuerte o un bulto, ve al médico.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={ip(f, [0, 108], [560, 520])} cy={1040} s={ip(f, [0, 108], [1.15, 1.3])}>
        <Persona r={LUPE} x={330} y={1260} s={0.9} cabeza={{ boca: 'sonrisa', cejas: f > 60 ? 'normal' : 'preocupado', mira: [1, 0] }}
          brazoD={{ e: [200, 60], m: [170, -150], mano: 'señala' }} />
        <Barbudo x={790} y={1300} s={0.85} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [-1, 0] }} />
        <g transform={`translate(560,760) scale(${pop(f, 50)})`}>
          <circle r={90} fill="#fff" {...P} />
          <path d="M-22,-60 L22,-60 L22,-22 L60,-22 L60,22 L22,22 L22,60 L-22,60 L-22,22 L-60,22 L-60,-22 L-22,-22 Z" fill="#e8453a" {...P} strokeWidth={5} />
        </g>
        <rect x={-200} y={1420} width={1480} height={600} fill="#16343a" />
      </Cam>
    </Stage>
  );
};

const P12: React.FC = () => { // Así que no es pena: es tu termostato trabajando.
  const f = useCurrentFrame();
  const guino = f > 70;
  return (
    <Stage fondo="noche">
      <Cam cx={540} cy={ip(f, [0, 152], [1080, 960])} s={ip(f, [0, 60, 152], [1.0, 1.45, 1.6])}>
        <Paisaje />
        <Nieve n={24} />
        <Barbudo x={540} y={1200} cabeza={{ boca: guino ? 'sonrisa' : 'culpable', cejas: guino ? 'picaro' : 'normal', mira: [0, 0], ojoGuino: guino && f < 130, rubor: guino ? 0 : 1 }}
          brazoD={guino ? { e: [230, 60], m: [200, -110], mano: 'puño' } : undefined} />
        <GorroLana x={540} y={880} s={1.02} />
        <g transform={`translate(830,1470) scale(${pop(f, 30) * 0.32})`}>
          <Termometro x={0} y={0} nivel={0.5} cara="feliz" boca="grande" />
        </g>
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [129, P2, 'barrido'], [270, P3, 'destello'], [330, P4, 'zoom'], [489, P5, 'barrido'], [627, P6, 'empuje'],
  [786, P7, 'iris'], [867, P8, 'destello'], [972, P9, 'barrido'], [1086, P10, 'zoom'], [1170, P11, 'fundido'], [1278, P12, 'destello'],
];
const CLAVES = ['suben', 'propósito', 'bajan', 'temperatura', 'espermatozoides', 'tres', 'escroto', 'acondicionado', 'cremáster', 'arruga', 'cuelgan', 'laptop', 'grados', 'esperma', 'médico', 'termostato'];

export const Componente: React.FC = () => <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />;
