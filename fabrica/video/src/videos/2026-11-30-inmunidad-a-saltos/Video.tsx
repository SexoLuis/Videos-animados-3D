/**
 * ¿Tu sistema inmune envejece a saltos? (2026-11-30)
 * 15 planos sincronizados con narracion.mp3 (47,4 s) + 1,8 s de remate. Protagonista: Don Chema.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Gota, Video, PlanoDef } from '../../lib/base';
import { Ojitos, Boquita, Ojos } from '../../lib/Cuerpo';
import { Persona, CabezaPersona, REPARTO } from '../../lib/Reparto';
import tiempos from './tiempos.json';

export const TOTAL = 1478;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const FUENTE = { fontFamily: 'Poppins, sans-serif', fontWeight: 800 } as const;
const CHEMA = REPARTO.abuelo, LUPE = REPARTO.doctora, ROSA = REPARTO.abuela, GODIN = REPARTO.oficinista;

// ---------- personajes propios de este video ----------
/** Linfocito T: soldadito-célula redondo con casco. ayudante = azul con banderín y silbato; asesino = rojo con escudo */
const Linfocito: React.FC<{ tipo: 'ayudante' | 'asesino'; ojos?: Ojos; boca?: 'sonrisa' | 'o' | 'plana' | 'grande' | 'triste'; s?: number; paso?: number; seed?: number;
  bandera?: boolean; silbato?: boolean; estafeta?: number; saluda?: boolean; mira?: [number, number] }> = ({ tipo, ojos = 'normal', boca = 'sonrisa', s = 1, paso = 0, seed = 0, bandera = false, silbato = false, estafeta = 0, saluda = false, mira = [0, 0] }) => {
  const f = useCurrentFrame();
  const c = tipo === 'ayudante' ? '#6ab0ff' : '#ff6a6a';
  const cs = tipo === 'ayudante' ? '#4a88d8' : '#d84a4a';
  const b = Math.abs(Math.sin((f + seed * 7) / 4)) * 10 * paso;
  const pie = Math.sin((f + seed * 7) / 4) * 14 * paso;
  return (
    <g transform={`scale(${s})`}>
      <ellipse cx={0} cy={98} rx={70} ry={12} fill="#000" opacity={0.25} />
      <g transform={`translate(0,${-b})`}>
        {/* pies */}
        <ellipse cx={-32 + pie} cy={88 + b} rx={24} ry={13} fill="#3a2a2a" {...P} strokeWidth={4} />
        <ellipse cx={32 - pie} cy={88 + b} rx={24} ry={13} fill="#3a2a2a" {...P} strokeWidth={4} />
        {/* escudo atrás del brazo izquierdo */}
        {tipo === 'asesino' && (
          <g transform="translate(-86,20) rotate(-8)">
            <path d="M-38,-46 L38,-46 L38,6 Q38,44 0,60 Q-38,44 -38,6 Z" fill="#c8ccd8" {...P} />
            <path d="M-24,-32 L24,-32 L24,4 Q24,30 0,42 Q-24,30 -24,4 Z" fill="#ffd23f" stroke={INK} strokeWidth={4} />
          </g>
        )}
        {/* cuerpo */}
        <circle r={80} fill={c} {...P} />
        <path d="M30,-70 A80,80 0 0 1 30,70 A90,90 0 0 0 30,-70 Z" fill={cs} opacity={0.8} />
        {[[-40, 30], [40, 40], [-10, 55], [50, -10]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={6} fill="#fff" opacity={0.35} />)}
        <ellipse cx={-34} cy={-34} rx={16} ry={10} fill="#fff" opacity={0.45} transform="rotate(-30,-34,-34)" />
        {/* casco */}
        <path d="M-74,-34 Q-70,-108 0,-110 Q70,-108 74,-34 Z" fill="#5f7a3a" {...P} />
        <rect x={-86} y={-44} width={172} height={18} rx={9} fill="#4a6030" {...P} strokeWidth={5} />
        <path d="M-40,-90 Q-20,-100 10,-98" stroke="#8aa85a" strokeWidth={8} fill="none" strokeLinecap="round" />
        {tipo === 'ayudante' && <circle cx={0} cy={-76} r={12} fill="#ffd23f" stroke={INK} strokeWidth={4} />}
        <Ojitos y={0} sep={28} r={20} tipo={ojos} piel={c} mira={mira} />
        <Boquita y={42} tipo={silbato ? 'o' : boca} w={18} />
        {silbato && <g transform="translate(16,44)"><rect x={0} y={-8} width={34} height={16} rx={6} fill="#c0c4d0" {...P} strokeWidth={4} /><circle cx={34} cy={4} r={10} fill="#c0c4d0" {...P} strokeWidth={4} /></g>}
        {/* brazos */}
        {saluda ? (
          <path d="M70,0 Q100,-50 50,-60" stroke={INK} strokeWidth={22} fill="none" strokeLinecap="round" />
        ) : (
          <path d={`M72,10 Q100,${30 - estafeta * 30} ${110 + estafeta * 20},${50 - estafeta * 40}`} stroke={INK} strokeWidth={22} fill="none" strokeLinecap="round" />
        )}
        {saluda ? <path d="M70,0 Q100,-50 50,-60" stroke={c} strokeWidth={12} fill="none" strokeLinecap="round" /> : <path d={`M72,10 Q100,${30 - estafeta * 30} ${110 + estafeta * 20},${50 - estafeta * 40}`} stroke={c} strokeWidth={12} fill="none" strokeLinecap="round" />}
        {bandera && (
          <g transform={`translate(112,48) rotate(${Math.sin(f / 5) * 8})`}>
            <line x1={0} y1={0} x2={0} y2={-170} stroke={INK} strokeWidth={10} strokeLinecap="round" />
            <path d={`M0,-170 Q40,${-160 + Math.sin(f / 3) * 8} 80,-150 Q40,${-136 + Math.sin(f / 3 + 1) * 8} 0,-120 Z`} fill="#ffd23f" {...P} strokeWidth={5} />
          </g>
        )}
        {estafeta > 0 && (
          <g transform={`translate(${118 + estafeta * 20},${48 - estafeta * 40}) rotate(${-30 + estafeta * 20})`}>
            <rect x={-12} y={-50} width={24} height={100} rx={10} fill="#ffd23f" {...P} strokeWidth={5} />
            <rect x={-12} y={-12} width={24} height={20} fill="#ff8a3a" stroke={INK} strokeWidth={4} />
          </g>
        )}
      </g>
    </g>
  );
};

/** Virus morado con picos verdes y ojitos malvados. muere 0→1: se encoge, gira y revienta */
const Virus: React.FC<{ s?: number; muere?: number; seed?: number }> = ({ s = 1, muere = 0, seed = 0 }) => {
  const f = useCurrentFrame();
  const k = 1 - muere;
  return (
    <g transform={`scale(${s})`}>
      {muere > 0 && muere < 1 && Array.from({ length: 8 }).map((_, i) => {
        const a = (i / 8) * Math.PI * 2, r0 = 60 + muere * 80, r1 = r0 + 40;
        return <line key={i} x1={Math.cos(a) * r0} y1={Math.sin(a) * r0} x2={Math.cos(a) * r1} y2={Math.sin(a) * r1} stroke="#ffd23f" strokeWidth={10} strokeLinecap="round" opacity={1 - muere} />;
      })}
      <g transform={`rotate(${f * 1.5 + seed * 40 + muere * 200}) scale(${k})`}>
        {Array.from({ length: 10 }).map((_, i) => {
          const a = (i / 10) * 360;
          return (
            <g key={i} transform={`rotate(${a})`}>
              <line x1={0} y1={-60} x2={0} y2={-92} stroke={INK} strokeWidth={14} strokeLinecap="round" />
              <line x1={0} y1={-60} x2={0} y2={-92} stroke="#7ed957" strokeWidth={6} strokeLinecap="round" />
              <circle cx={0} cy={-96} r={13} fill="#7ed957" stroke={INK} strokeWidth={5} />
            </g>
          );
        })}
      </g>
      <g transform={`scale(${k})`}>
        <circle r={64} fill="#9a5ad0" {...P} />
        <circle cx={-22} cy={-26} r={12} fill="#c08af0" />
        <Ojitos y={-6} sep={24} r={17} tipo="enojo" piel="#9a5ad0" />
        <Boquita y={30} tipo="grande" w={20} />
      </g>
    </g>
  );
};

/** Escalera de dos escalones grandes (40 y 60). Origen = esquina inferior izquierda; 1000 px de ancho. */
const ESC = { suelo: [150, 0] as [number, number], e40: [475, -220] as [number, number], e60: [825, -440] as [number, number] };
const Escalera: React.FC<{ brillo40?: number; brillo60?: number; aparece?: [number, number]; colores?: [string, string] }> = ({ brillo40 = 0, brillo60 = 0, aparece = [1, 1], colores = ['#ffb04a', '#ff6a8a'] }) => (
  <g>
    <rect x={-60} y={0} width={1120} height={40} fill="#3a2234" {...P} />
    {[[300, 650, -220, brillo40, aparece[0], colores[0], '40'], [650, 1000, -440, brillo60, aparece[1], colores[1], '60']].map(([x0, x1, y, br, ap, col, num], i) => (
      <g key={i} transform={`translate(${((x0 as number) + (x1 as number)) / 2},0) scale(1,${ap as number}) translate(${-((x0 as number) + (x1 as number)) / 2},0)`}>
        {(br as number) > 0 && <rect x={(x0 as number) - 30} y={(y as number) - 30} width={(x1 as number) - (x0 as number) + 60} height={-(y as number) + 30} rx={30} fill={col as string} opacity={0.25 * (br as number)} />}
        <rect x={x0 as number} y={y as number} width={(x1 as number) - (x0 as number)} height={-(y as number)} fill={col as string} {...P} />
        <rect x={x0 as number} y={y as number} width={(x1 as number) - (x0 as number)} height={30} fill="#fff" opacity={0.3} />
        <rect x={(x1 as number) - 50} y={y as number} width={50} height={-(y as number)} fill="#000" opacity={0.15} />
        <text x={((x0 as number) + (x1 as number)) / 2 - 20} y={(y as number) / 2 + 60 + (i ? 0 : 0)} textAnchor="middle" fontSize={i ? 150 : 120} {...FUENTE} fill="#fff" stroke={INK} strokeWidth={8} paintOrder="stroke">{num as string}</text>
      </g>
    ))}
  </g>
);

/** Microscopio */
const Microscopio: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-150} y={260} width={300} height={60} rx={20} fill="#3a4a6a" {...P} />
    <path d="M60,260 L60,-40 Q60,-90 10,-90" fill="none" stroke={INK} strokeWidth={70 + SW * 2} strokeLinecap="round" />
    <path d="M60,260 L60,-40 Q60,-90 10,-90" fill="none" stroke="#5a6a8a" strokeWidth={70} strokeLinecap="round" />
    <rect x={-120} y={120} width={200} height={30} rx={8} fill="#c8ccd8" {...P} />
    <rect x={-36} y={110} width={70} height={12} rx={4} fill="#9ad8ff" stroke={INK} strokeWidth={4} />
    <g transform="rotate(-25,-40,-60)">
      <rect x={-80} y={-200} width={80} height={240} rx={20} fill="#e8ecf4" {...P} />
      <rect x={-70} y={-250} width={60} height={60} rx={10} fill="#3a4a6a" {...P} />
      <rect x={-60} y={40} width={40} height={50} rx={8} fill="#3a4a6a" {...P} />
    </g>
    <circle cx={60} cy={60} r={30} fill="#c8ccd8" {...P} />
    <ellipse cx={-2} cy={140} rx={60} ry={18} fill="#9ad8ff" opacity={0.4} />
  </g>
);

/** Pastel de cumpleaños con velas "40" */
const Pastel: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={0} cy={210} rx={300} ry={40} fill="#c8ccd8" {...P} />
      <rect x={-240} y={60} width={480} height={150} rx={20} fill="#f08ab0" {...P} />
      <rect x={-200} y={-50} width={400} height={120} rx={20} fill="#ffe0ec" {...P} />
      <path d="M-200,-20 Q-170,10 -140,-20 Q-110,10 -80,-20 Q-50,10 -20,-20 Q10,10 40,-20 Q70,10 100,-20 Q130,10 160,-20 Q180,0 200,-20 L200,-40 L-200,-40 Z" fill="#fff" />
      {[-160, -80, 0, 80, 160].map((cx, i) => <circle key={i} cx={cx} cy={130} r={12} fill={['#ffd23f', '#6ab0ff', '#7ed957', '#ff6a6a', '#c08af0'][i]} stroke={INK} strokeWidth={4} />)}
      {[-60, 60].map((cx, i) => (
        <g key={i} transform={`translate(${cx},-60)`}>
          <ellipse cx={0} cy={-160 + Math.sin(f / 3 + i) * 3} rx={16} ry={26} fill="#ffcf4a" stroke={INK} strokeWidth={4} />
          <ellipse cx={0} cy={-154 + Math.sin(f / 3 + i) * 3} rx={7} ry={12} fill="#fff6c0" />
          <circle cx={0} cy={-160} r={50} fill="#ffcf4a" opacity={0.15} />
          <text x={0} y={0} textAnchor="middle" fontSize={190} {...FUENTE} fill={i ? '#6ab0ff' : '#ffd23f'} stroke={INK} strokeWidth={9} paintOrder="stroke">{i ? '0' : '4'}</text>
        </g>
      ))}
    </g>
  );
};

/** Gorrito de fiesta */
const Gorrito: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r})`}>
    <path d="M-60,0 L0,-150 L60,0 Z" fill="#7ed957" {...P} />
    <path d="M-40,-50 L40,-50 M-22,-100 L22,-100" stroke="#ffd23f" strokeWidth={12} />
    <circle cx={0} cy={-156} r={18} fill="#ffd23f" {...P} strokeWidth={4} />
  </g>
);

/** Reloj de arena */
const RelojArena: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  const a = lin(f, [0, 90], [0.8, 0.5]);
  return (
    <g transform={`translate(${x},${y}) scale(${s}) rotate(${Math.sin(f / 20) * 3})`}>
      <rect x={-110} y={-200} width={220} height={30} rx={10} fill="#8a5a3a" {...P} />
      <rect x={-110} y={170} width={220} height={30} rx={10} fill="#8a5a3a" {...P} />
      <path d="M-80,-170 L80,-170 Q80,-60 10,0 Q80,60 80,170 L-80,170 Q-80,60 -10,0 Q-80,-60 -80,-170 Z" fill="#cfeaff" opacity={0.7} {...P} />
      <path d={`M${-70 * a},${-150 + (1 - a) * 120} L${70 * a},${-150 + (1 - a) * 120} L10,-10 L-10,-10 Z`} fill="#ffcf4a" />
      <line x1={0} y1={0} x2={0} y2={150} stroke="#ffcf4a" strokeWidth={5} strokeDasharray="6 8" strokeDashoffset={-f * 3} />
      <path d={`M-70,160 Q0,${160 - (1 - a) * 200} 70,160 Z`} fill="#ffcf4a" stroke={INK} strokeWidth={3} />
    </g>
  );
};

/** fondo de "interior del cuerpo": glóbulos flotando */
const Plasma: React.FC<{ n?: number }> = ({ n = 14 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const x = ((rnd(i) * 1400 + f * (0.6 + rnd(i + 2))) % 1400) - 160;
        const y = 500 + rnd(i + 4) * 1300;
        return <ellipse key={i} cx={x} cy={y} rx={46} ry={30} fill="#e0505a" opacity={0.35} stroke={INK} strokeOpacity={0.3} strokeWidth={4} transform={`rotate(${rnd(i) * 180},${x},${y})`} />;
      })}
    </g>
  );
};

// salto entre dos puntos (p 0→1) con arco
const salto = (a: [number, number], b: [number, number], p: number, alto = 140): [number, number] => [a[0] + (b[0] - a[0]) * p, a[1] + (b[1] - a[1]) * p - Math.sin(p * Math.PI) * alto];

// =============== planos ===============
const P1: React.FC = () => { // ¿Tu sistema inmune envejece poco a poco?
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche">
      <Cam cx={540} cy={1180} s={ip(f, [0, 88], [1.0, 1.12])}>
        <RelojArena x={200} y={1480} s={0.9} />
        <Persona r={CHEMA} x={600} y={1520} s={1.55} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [-0.8, 0.6] }}
          brazoI={{ e: [-200, 260], m: [-80, 200], mano: 'abierta' }} brazoD={{ e: [220, 260], m: [90, 230] }} />
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // Parece que no: lo hace a saltos.
  const f = useCurrentFrame();
  // "saltos" ≈ 5,0 s → fotograma local ~62
  const p = ip(f, [36, 58], [0, 1]);
  const [px, py] = salto(ESC.suelo, ESC.e40, p, 200);
  const s = 0.5;
  return (
    <Stage fondo="ciruela">
      <Cam cx={ip(f, [0, 83], [480, 600])} cy={1300} s={0.98}>
        <g transform={`translate(40,1580)`}>
          <Escalera brillo40={p >= 1 ? 1 : 0} />
          <Persona r={CHEMA} x={px} y={py - 430 * s} s={s} inclina={Math.sin(p * Math.PI) * -10}
            cabeza={{ boca: p > 0 && p < 1 ? 'o' : 'grande', cejas: 'arriba', mira: [1, -0.4] }}
            brazoI={{ e: [-230, p > 0 && p < 1 ? -60 : 200], m: [-180, p > 0 && p < 1 ? -200 : 380] }} brazoD={{ e: [230, p > 0 && p < 1 ? -60 : 200], m: [180, p > 0 && p < 1 ? -200 : 380] }} />
          {p >= 1 && [0, 1, 2].map((k) => <circle key={k} cx={420 + k * 60} cy={-210} r={lin(f, [58, 70], [6, 30])} fill="none" stroke="#fff" strokeWidth={5} opacity={lin(f, [58, 72], [1, 0])} />)}
        </g>
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // Un estudio reciente revisó casi
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso">
      <Cam cx={ip(f, [0, 57], [500, 600])} cy={1200} s={ip(f, [0, 57], [1.0, 1.18])}>
        <rect x={-200} y={1420} width={1500} height={500} fill="#5a3a2a" {...P} />
        <Microscopio x={760} y={1080} s={1.1} />
        <Persona r={LUPE} x={360} y={1260} s={1.0} inclina={8} cabezaDx={20} cabeza={{ boca: 'o', cejas: 'arriba', mira: [1, 0.4] }}
          brazoI={{ e: [-200, 240], m: [-60, 220] }} brazoD={{ e: [260, 160], m: [360, 120], mano: 'abierta' }} />
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // cuatro millones de células inmunes de unas dos mil personas,
  const f = useCurrentFrame();
  const n = Math.round(ip(f, [0, 90], [0, 3800000]) / 1000) * 1000;
  const cuenta = n.toLocaleString('de-DE');
  return (
    <Stage fondo="noche" bokeh={false}>
      <circle cx={540} cy={1060} r={470} fill="#1a2a3a" {...P} strokeWidth={20} />
      <circle cx={540} cy={1060} r={440} fill="#244a5a" />
      <Cam cx={540} cy={1060} s={ip(f, [0, 108], [1.0, 1.15])}>
        <defs><clipPath id="lente"><circle cx={540} cy={1060} r={440} /></clipPath></defs>
        <g clipPath="url(#lente)">
          {Array.from({ length: 34 }).map((_, i) => {
            const t0 = i * 2.6;
            const a = pop(f, t0);
            const x = 160 + rnd(i) * 760 + Math.sin((f + i * 20) / 18) * 12;
            const y = 680 + rnd(i + 11) * 760 + Math.cos((f + i * 13) / 22) * 12;
            return <g key={i} transform={`translate(${x},${y}) scale(${0.42 * a})`}><Linfocito tipo={i % 3 ? 'ayudante' : 'asesino'} ojos={i % 5 ? 'normal' : 'feliz'} seed={i} /></g>;
          })}
        </g>
      </Cam>
      <circle cx={540} cy={1060} r={470} fill="none" stroke={INK} strokeWidth={20} />
      <ellipse cx={400} cy={760} rx={120} ry={50} fill="#fff" opacity={0.1} transform="rotate(-30,400,760)" />
      <g transform={`translate(540,1640) scale(${1 + 0.04 * Math.sin(f / 3)})`}>
        <rect x={-300} y={-70} width={600} height={110} rx={30} fill="#14101c" {...P} />
        <text x={0} y={18} textAnchor="middle" fontSize={84} {...FUENTE} fill="#ffe08a">{cuenta}</text>
      </g>
    </Stage>
  );
};

const P5: React.FC = () => { // de diecinueve a noventa y siete años.
  const f = useCurrentFrame();
  const rs = [REPARTO.nino, REPARTO.deportista, GODIN, LUPE, ROSA, CHEMA];
  const edad = Math.round(ip(f, [6, 60], [19, 97]));
  return (
    <Stage fondo="grisMorado">
      <Cam cx={ip(f, [0, 73], [560, 610])} cy={1250} s={0.9}>
        <rect x={-400} y={1330} width={1900} height={40} fill="#2a1a2a" {...P} />
        {rs.map((r, i) => (
          <g key={i} transform={`translate(${110 + i * 190},${1170 - Math.abs(Math.sin((f + i * 6) / 5)) * 16 * pop(f, i * 5)}) scale(${0.62 * pop(f, i * 5)})`}>
            <CabezaPersona r={r} boca={i < 3 ? 'sonrisa' : 'grande'} cejas={i === 5 ? 'arriba' : 'normal'} mira={[0.6, 0]} />
          </g>
        ))}
        <path d="M-80,1460 L1280,1460" stroke="#ffe08a" strokeWidth={14} strokeLinecap="round" strokeDasharray="30 24" strokeDashoffset={-f * 4} />
        <path d="M1280,1430 L1330,1460 L1280,1490 Z" fill="#ffe08a" {...P} strokeWidth={4} />
        <text x={110} y={1600} textAnchor="middle" fontSize={110} {...FUENTE} fill="#fff" stroke={INK} strokeWidth={8} paintOrder="stroke">19</text>
        <g transform={`translate(${ip(f, [6, 60], [110, 1060])},1600)`}>
          <text x={0} y={0} textAnchor="middle" fontSize={110} {...FUENTE} fill="#ffe08a" stroke={INK} strokeWidth={8} paintOrder="stroke" opacity={f > 8 ? 1 : 0}>{edad}</text>
        </g>
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // Y encontró dos grandes cambios:
  const f = useCurrentFrame();
  const a = pop(f, 18, 9), b = pop(f, 38, 9);
  const sh = shake(f, f > 18 && f < 30 ? 8 : f > 38 && f < 50 ? 8 : 0);
  return (
    <Stage fondo="ciruela">
      <Cam cx={540 + sh[0]} cy={1260 + sh[1]} s={ip(f, [0, 69], [0.9, 0.98])}>
        <g transform="translate(40,1580)"><Escalera aparece={[a, b]} brillo40={a} brillo60={b} /></g>
        <Persona r={LUPE} x={190} y={1395} s={0.5} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [1, -0.5] }}
          brazoI={{ e: [-230, 200], m: [-200, 380] }} brazoD={{ e: [260, 60], m: [330, -120], mano: 'señala', rot: 30 }} />
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // uno alrededor de los cuarenta y otro después de los sesenta.
  const f = useCurrentFrame();
  // "cuarenta" ≈ 17,1 s (local ~35); "sesenta" ≈ 18,7 s (local ~83)
  const p1 = ip(f, [14, 34], [0, 1]), p2 = ip(f, [64, 84], [0, 1]);
  const pos = p2 > 0 ? salto(ESC.e40, ESC.e60, p2, 160) : salto(ESC.suelo, ESC.e40, p1, 200);
  const enAire = (p1 > 0 && p1 < 1) || (p2 > 0 && p2 < 1);
  const s = 0.5;
  const sh = shake(f, (f > 34 && f < 44) || (f > 84 && f < 94) ? 10 : 0);
  return (
    <Stage fondo="ciruela">
      <Cam cx={ip(f, [0, 40, 120], [380, 560, 800]) + sh[0]} cy={ip(f, [0, 40, 120], [1400, 1280, 1150]) + sh[1]} s={1.15}>
        <g transform="translate(40,1580)">
          <Escalera brillo40={p1 >= 1 && p2 === 0 ? 1 : 0} brillo60={p2 >= 1 ? 1 : 0} />
          <Persona r={CHEMA} x={pos[0]} y={pos[1] - 430 * s} s={s} inclina={enAire ? -10 : 0}
            cabeza={{ boca: enAire ? 'o' : 'grande', cejas: 'arriba', mira: [1, -0.4] }}
            brazoI={{ e: [-230, enAire ? -60 : 200], m: [-180, enAire ? -200 : 380] }} brazoD={{ e: [230, enAire ? -60 : 200], m: [180, enAire ? -200 : 380] }} />
        </g>
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // En el primero cambian sobre todo los linfocitos T ayudantes, los que organizan la defensa.
  const f = useCurrentFrame();
  const orden = ip(f, [80, 130], [0, 1]);
  return (
    <Stage fondo="calor">
      <Plasma />
      <Cam cx={540} cy={ip(f, [0, 164], [1100, 1180])} s={ip(f, [0, 60, 164], [1.25, 1.0, 1.05])}>
        {Array.from({ length: 8 }).map((_, i) => {
          const rx = 140 + rnd(i + 30) * 800, ry = 1320 + rnd(i + 40) * 300;
          const gx = 200 + (i % 4) * 230, gy = 1360 + Math.floor(i / 4) * 210;
          return (
            <g key={i} transform={`translate(${rx + (gx - rx) * orden},${ry + (gy - ry) * orden}) scale(0.62)`}>
              <Linfocito tipo={i % 2 ? 'asesino' : 'ayudante'} paso={orden > 0 && orden < 1 ? 1 : 0.2} seed={i} ojos={orden >= 1 ? 'feliz' : 'normal'} saluda={orden >= 1} mira={[0, -1]} />
            </g>
          );
        })}
        <g transform={`translate(540,${1000 + Math.abs(Math.sin(f / 5)) * -10}) scale(1.05)`}>
          <Linfocito tipo="ayudante" bandera silbato={f > 70 && f < 110 && Math.floor(f / 6) % 2 === 0} ojos="normal" boca="grande" mira={[0, 0.6]} />
        </g>
        {f > 70 && f < 110 && [0, 1, 2].map((k) => <path key={k} d={`M${600 + k * 24},${1020 - k * 20} q20,-10 40,0`} stroke="#fff" strokeWidth={6} fill="none" opacity={0.8} strokeLinecap="round" />)}
      </Cam>
    </Stage>
  );
};

const P9: React.FC = () => { // En el segundo, los linfocitos T asesinos, los que eliminan células infectadas.
  const f = useCurrentFrame();
  const virus = [[300, 1180, 95], [760, 1280, 115], [520, 1520, 138]];
  return (
    <Stage fondo="grisMorado">
      <Plasma n={10} />
      <Cam cx={540} cy={1300} s={ip(f, [0, 50, 162], [1.3, 1.0, 1.08])}>
        {virus.map(([x, y, t], i) => (
          <g key={i} transform={`translate(${x + Math.sin(f / 9 + i) * 20},${y})`}><Virus s={0.9} muere={lin(f, [t, t + 14], [0, 1])} seed={i} /></g>
        ))}
        {virus.map(([x, y, t], i) => {
          const llega = ip(f, [t - 40, t], [0, 1]);
          const sx = [ -150, 1250, -150][i], sy = y + 40;
          const sh = shake(f, f > t && f < t + 8 ? 6 : 0, i);
          return (
            <g key={'k' + i} transform={`translate(${sx + (x + (i === 1 ? 150 : -150) - sx) * llega + sh[0]},${sy}) scale(${i === 1 ? -0.8 : 0.8},0.8)`}>
              <Linfocito tipo="asesino" paso={llega > 0 && llega < 1 ? 1 : 0} seed={i} ojos={f > t + 10 ? 'feliz' : 'enojo'} boca={f > t + 10 ? 'sonrisa' : 'grande'} />
            </g>
          );
        })}
      </Cam>
    </Stage>
  );
};

const P10: React.FC = () => { // Y hombres y mujeres no llegan a esos saltos al mismo ritmo.
  const f = useCurrentFrame();
  const s = 0.36;
  const mini = (t1: number, t2: number): [number, number] => {
    const p1 = ip(f, [t1, t1 + 16], [0, 1]), p2 = ip(f, [t2, t2 + 16], [0, 1]);
    return p2 > 0 ? salto(ESC.e40, ESC.e60, p2, 140) : salto(ESC.suelo, ESC.e40, p1, 160);
  };
  const a = mini(10, 60), b = mini(30, 88);
  const aire = (t1: number, t2: number) => (f > t1 && f < t1 + 16) || (f > t2 && f < t2 + 16);
  return (
    <Stage fondo="noche">
      <Cam cx={540} cy={1200} s={1.0}>
        {[[a, CHEMA, 10, 60, 1180, '#6ab0ff', '#4a88d8'], [b, ROSA, 30, 88, 1800, '#c08af0', '#ff6a8a']].map(([p, r, t1, t2, oy, c1, c2], i) => {
          const pp = p as [number, number];
          const en = aire(t1 as number, t2 as number);
          return (
            <g key={i} transform={`translate(${i ? 70 : 70},${oy as number}) scale(0.94,0.75)`}>
              <Escalera colores={[c1 as string, c2 as string]} />
              <Persona r={r as typeof CHEMA} x={pp[0]} y={pp[1] - 430 * s} s={s} inclina={en ? -10 : 0}
                cabeza={{ boca: en ? 'o' : 'sonrisa', cejas: en ? 'arriba' : 'normal', mira: [1, -0.3] }}
                brazoI={{ e: [-230, en ? -60 : 200], m: [-180, en ? -200 : 380] }} brazoD={{ e: [230, en ? -60 : 200], m: [180, en ? -200 : 380] }} />
            </g>
          );
        })}
      </Cam>
    </Stage>
  );
};

const P11: React.FC = () => { // Ojo: no quiere decir que te enfermes al cumplir cuarenta.
  const f = useCurrentFrame();
  const dedo = pop(f, 2);
  return (
    <Stage fondo="ambar">
      <Cam cx={ip(f, [0, 30, 108], [330, 330, 600])} cy={ip(f, [0, 30, 108], [1050, 1050, 1200])} s={ip(f, [0, 30, 108], [1.35, 1.35, 1.0])}>
        <rect x={-300} y={1500} width={1700} height={500} fill="#6a3a2a" {...P} />
        <Persona r={LUPE} x={300} y={1300} s={0.85} cabeza={{ boca: 'plana', cejas: 'picaro', mira: [0, 0] }}
          brazoI={{ e: [-220, 220], m: [-160, 380] }} brazoD={{ e: [220, 60 - dedo * 40], m: [190, -130 * dedo + 60], mano: 'señala', rot: 0 }} />
        <Persona r={GODIN} x={800} y={1220} s={0.7} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [-0.4, 0.3] }}
          brazoI={{ e: [-230, 60], m: [-260, -100 + Math.sin(f / 4) * 20] }} brazoD={{ e: [230, 60], m: [260, -100 + Math.cos(f / 4) * 20] }} />
        <Gorrito x={800} y={970} r={10} />
        <Pastel x={800} y={1470} s={0.6} />
        {f > 50 && Array.from({ length: 14 }).map((_, i) => {
          const t = (f - 50 + i * 5) % 60;
          return <rect key={i} x={600 + rnd(i) * 420} y={900 + t * 9} width={16} height={26} rx={4} fill={['#ffd23f', '#6ab0ff', '#7ed957', '#ff6a8a'][i % 4]} transform={`rotate(${t * 9 + i * 30},${608 + rnd(i) * 420},${913 + t * 9})`} />;
        })}
      </Cam>
    </Stage>
  );
};

const P12: React.FC = () => { // Es un mapa de cuándo tu ejército cambia de turno.
  const f = useCurrentFrame();
  const camino = 'M200,1500 C320,1300 420,1420 500,1200 S760,1100 860,880';
  const dib = ip(f, [6, 70], [1600, 0]);
  const b1 = pop(f, 30), b2 = pop(f, 66);
  return (
    <Stage fondo="verdoso">
      <Cam cx={540} cy={1200} s={ip(f, [0, 96], [1.12, 0.98])} r={ip(f, [0, 96], [-3, 0])}>
        <path d="M110,680 Q300,650 540,690 Q780,650 980,680 L960,1720 Q760,1690 540,1720 Q300,1690 100,1720 Z" fill="#f2dca8" {...P} />
        <path d="M380,680 L360,1710 M700,670 L720,1700" stroke="#d8bf88" strokeWidth={6} />
        <path d="M150,900 q60,-60 140,-10 q40,40 100,0" fill="none" stroke="#7aa8c8" strokeWidth={14} strokeLinecap="round" />
        {[[260, 1150], [720, 1450], [820, 1250]].map(([x, y], i) => <path key={i} d={`M${x - 50},${y + 30} L${x},${y - 50} L${x + 50},${y + 30} Z`} fill="#9a8a6a" {...P} strokeWidth={4} />)}
        <path d={camino} fill="none" stroke="#c0503a" strokeWidth={12} strokeDasharray="28 20" strokeLinecap="round" />
        <path d={camino} fill="none" stroke="#f2dca8" strokeWidth={20} pathLength={1600} strokeDasharray={`0 ${1600 - dib} ${dib + 1} 1`} />
        {[[500, 1200, b1, '40', '#ffb04a'], [860, 880, b2, '60', '#ff6a8a']].map(([x, y, b, n, c], i) => (
          <g key={i} transform={`translate(${x},${y}) scale(${b})`}>
            <line x1={0} y1={0} x2={0} y2={-160} stroke={INK} strokeWidth={10} strokeLinecap="round" />
            <path d={`M0,-160 Q60,${-150 + Math.sin(f / 4 + i) * 10} 120,-140 Q60,${-124 + Math.sin(f / 4 + i + 1) * 10} 0,-100 Z`} fill={c as string} {...P} strokeWidth={5} />
            <text x={50} y={-114} textAnchor="middle" fontSize={44} {...FUENTE} fill="#fff" stroke={INK} strokeWidth={5} paintOrder="stroke">{n as string}</text>
            <ellipse cx={0} cy={4} rx={30} ry={10} fill="#000" opacity={0.25} />
          </g>
        ))}
        <g transform={`translate(${ip(f, [10, 90], [200, 640])},${ip(f, [10, 50, 90], [1480, 1250, 1120])}) scale(0.5)`}>
          <Linfocito tipo="ayudante" paso={1} ojos="normal" mira={[1, -0.5]} />
        </g>
      </Cam>
    </Stage>
  );
};

const P13: React.FC = () => { // Así que, si a los cuarenta sientes que algo cambió...
  const f = useCurrentFrame();
  const nube = pop(f, 30);
  return (
    <Stage fondo="noche">
      <Cam cx={ip(f, [0, 104], [480, 560])} cy={1200} s={ip(f, [0, 104], [1.15, 1.0])}>
        <Persona r={CHEMA} x={380} y={1500} s={1.25} inclina={-6} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [1, -0.6] }}
          brazoI={{ e: [-200, 240], m: [-60, 180] }} brazoD={{ e: [220, 180], m: [90, 60], mano: 'puño' }} />
        <g transform={`translate(830,${940 + Math.sin(f / 10) * 8}) scale(${nube})`}>
          {[[0, 0, 170], [-110, 40, 100], [110, 40, 100], [0, 90, 120]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#f4f6f8" {...P} />)}
          {[[-110, 40, 94], [110, 40, 94], [0, 90, 114]].map(([x, y, r], i) => <circle key={'i' + i} cx={x} cy={y} r={r} fill="#f4f6f8" />)}
          <circle cx={-170} cy={250} r={34} fill="#f4f6f8" {...P} />
          <circle cx={-230} cy={320} r={20} fill="#f4f6f8" {...P} />
          <Pastel x={0} y={0} s={0.42} />
        </g>
      </Cam>
    </Stage>
  );
};

const P14: React.FC = () => { // tranquilo: son tus soldados haciendo relevo.
  const f = useCurrentFrame();
  const pasa = ip(f, [16, 40], [0, 1]);
  return (
    <Stage fondo="calor">
      <Plasma n={8} />
      <Cam cx={540} cy={1250} s={ip(f, [0, 63], [1.05, 1.2])}>
        {/* cuartel */}
        <rect x={60} y={900} width={960} height={500} fill="#6a5a3a" {...P} />
        <path d="M20,920 L540,700 L1060,920 Z" fill="#8a4a3a" {...P} />
        <rect x={430} y={1080} width={220} height={320} rx={20} fill="#3a2a1e" {...P} />
        <rect x={-200} y={1400} width={1500} height={500} fill="#4a3424" {...P} />
        <g transform={`translate(300,1300) rotate(${Math.sin(f / 8) * 3})`}>
          <Linfocito tipo="ayudante" ojos={pasa >= 1 ? 'feliz' : 'sueño'} boca={pasa >= 1 ? 'sonrisa' : 'plana'} estafeta={1 - pasa} mira={[1, 0]} />
        </g>
        {pasa > 0 && pasa < 1 && <g transform={`translate(${430 + pasa * 120},${1340 - Math.sin(pasa * Math.PI) * 80}) rotate(${pasa * 180})`}><rect x={-12} y={-50} width={24} height={100} rx={10} fill="#ffd23f" {...P} strokeWidth={5} /></g>}
        <g transform="translate(800,1300) scale(-1,1)">
          <Linfocito tipo="ayudante" ojos={pasa > 0.8 ? 'normal' : 'feliz'} boca="grande" estafeta={pasa >= 1 ? 1 : 0} saluda={pasa < 1} mira={[-1, 0]} />
        </g>
        <Zzz2 x={330} y={1150} o={1 - pasa} />
      </Cam>
    </Stage>
  );
};
const Zzz2: React.FC<{ x: number; y: number; o: number }> = ({ x, y, o }) => {
  const f = useCurrentFrame();
  return <g opacity={o}>{[0, 1].map((k) => { const p = ((f + k * 25) % 50) / 50; return <path key={k} transform={`translate(${x + p * 60},${y - p * 90})`} d="M0,0 h26 l-26,26 h26" fill="none" stroke="#fff" strokeWidth={7} opacity={1 - p} strokeLinejoin="round" />; })}</g>;
};

const P15: React.FC = () => { // remate: Don Chema guiña a cámara
  const f = useCurrentFrame();
  const guino = f > 14;
  return (
    <Stage fondo="ciruela">
      <Cam cx={540} cy={1180} s={ip(f, [0, 30], [0.95, 1.12])}>
        <Persona r={CHEMA} x={540} y={1500} s={1.4} cabeza={{ boca: 'grande', cejas: guino ? 'picaro' : 'arriba', ojoGuino: guino, mira: [0, 0] }}
          brazoI={{ e: [-220, 240], m: [-130, 300] }} brazoD={{ e: [230, 100], m: [300, -40], mano: 'puño' }} />
        {[-1, 1].map((k) => (
          <g key={k} transform={`translate(${540 + k * 360},${1560 - pop(f, 6 + (k + 1) * 4) * 80}) scale(${k * 0.72},0.72)`}>
            <Linfocito tipo={k > 0 ? 'asesino' : 'ayudante'} saluda ojos="feliz" />
          </g>
        ))}
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [88, P2, 'destello'], [171, P3, 'barrido'], [227, P4, 'zoom'], [336, P5, 'barrido'], [409, P6, 'iris'], [478, P7, 'empuje'],
  [598, P8, 'zoom'], [762, P9, 'barrido'], [924, P10, 'fundido'], [1034, P11, 'destello'], [1142, P12, 'iris'], [1238, P13, 'barrido'],
  [1342, P14, 'zoom'], [1405, P15, 'destello'],
];
const CLAVES = ['inmune', 'saltos', 'millones', 'diecinueve', 'cambios', 'cuarenta', 'sesenta', 'ayudantes', 'asesinos', 'ritmo', 'enfermes', 'mapa', 'turno', 'relevo'];

export const Componente: React.FC = () => <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />;
