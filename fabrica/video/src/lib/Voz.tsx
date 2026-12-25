/**
 * Piezas de «ronco-karaoke» (25-dic-2026, segunda tanda): PlieguesArriba (cuerdas vocales vistas desde arriba, en V), TopesCorte (corte frontal: dos pliegues
 * con cara que chocan con el aire de abajo), GargantaLado (perfil con laringe), Micro, PantallaKaraoke, PuertaVieja, Ratonera, NotaM y Vecino. <DefsVz /> una vez por plano.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { INK, SW, mix, rnd } from './base';
import { Ojitos, Boquita, Ojos } from './Cuerpo';
import type { BocaP } from './Piezas';
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };

export const DefsVz: React.FC = () => (
  <defs>
    <radialGradient id="vz-mu" cx="50%" cy="45%" r="65%"><stop offset="0" stopColor="#d84a6a" /><stop offset="0.7" stopColor="#ff8a94" /><stop offset="1" stopColor="#b83a5a" /></radialGradient>
    <radialGradient id="vz-tr" cx="50%" cy="55%" r="60%"><stop offset="0" stopColor="#14040e" /><stop offset="1" stopColor="#5a1430" /></radialGradient>
    <linearGradient id="vz-ca" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" stopOpacity={0.75} /><stop offset="1" stopColor="#ffffff" stopOpacity={0} /></linearGradient>
    <linearGradient id="vz-mi" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6a6a80" /><stop offset="0.4" stopColor="#3a3a4c" /><stop offset="1" stopColor="#1a1a26" /></linearGradient>
    <radialGradient id="vz-re" cx="35%" cy="30%" r="80%"><stop offset="0" stopColor="#ffffff" /><stop offset="0.5" stopColor="#b8bccc" /><stop offset="1" stopColor="#6a6e80" /></radialGradient>
    <filter id="vz-bl" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="20" /></filter>
  </defs>
);

/** Cuerdas vocales desde arriba, acostadas: anillo de cartílago azul y dos cojines (arriba y abajo) que abren en cuña hacia la derecha. A propósito NO va vertical ni en rosa
 * (se malinterpreta). abre 0-1 · hincha 0-1 (engorda y deja huecos) · rojo 0-1 · vibra 0-1 */
export const PlieguesArriba: React.FC<{ x: number; y: number; s?: number; abre?: number; hincha?: number; rojo?: number; vibra?: number; ojos?: Ojos; boca?: BocaP; cara?: boolean }> = ({ x, y, s = 1, abre = 0.5, hincha = 0, rojo = 0, vibra = 0, ojos = 'normal', boca = 'plana', cara = true }) => {
  const f = useCurrentFrame(), v = vibra * Math.sin(f * 2.6) * 10, id = 'pa' + React.useId().replace(/[^a-zA-Z0-9]/g, '');
  const col = mix('#fff6e0', '#ff6a4a', rojo), osc = mix('#e0cda8', '#b8301e', rojo), a = 8 + abre * 110 + v, b = hincha * 46;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <circle cx={14} cy={30} r={450} fill="#000" opacity={0.3} filter="url(#vz-bl)" /><circle r={440} fill="#5ab8e0" {...P} strokeWidth={14} /><circle r={400} fill="none" stroke="#c8f0ff" strokeWidth={26} strokeDasharray="150 60" strokeLinecap="round" transform="rotate(14)" />
      <defs><clipPath id={id}><circle r={352} /></clipPath></defs>
      <circle r={352} fill="#1a2a4a" {...P} strokeWidth={12} />
      <g clipPath={`url(#${id})`}>
        {[0, 1, 2].map((k) => <ellipse key={k} cx={150 - k * 14} rx={210 - k * 52} ry={150 - k * 40} fill="none" stroke="#4a7ab0" strokeWidth={14} opacity={0.7} />)}
        {[-1, 1].map((g) => (
          <g key={g} transform={`scale(1,${g})`}>
            <path d={`M-370,6 C-250,${8 + a * 0.2 + b * 0.5} -170,${a * 0.45 - b * 0.9 + 6} -60,${a * 0.6 - b * 0.35 + 6} C40,${a * 0.75 - b * 1.1 + 6} 150,${a - b * 0.6 + 8} 370,${a + 26} L370,380 L-370,380 Z`} fill={col} {...P} strokeWidth={12} />
            <path d={`M-280,60 C-120,${60 + a * 0.5} 60,${60 + a * 0.7} 290,${84 + a}`} fill="none" stroke="#fff" strokeWidth={15} strokeLinecap="round" opacity={0.8} />
            {[0, 1].map((k) => <path key={k} d={`M${-250 + k * 40},${250 + k * 46} Q0,${285 + k * 40} ${250 - k * 40},${250 + k * 46}`} fill="none" stroke={osc} strokeWidth={13} strokeLinecap="round" opacity={0.7} />)}
            {rojo > 0.2 && [-230, -120, 130, 230].map((k) => <path key={k} d={`M${k},290 q14,-46 -14,-70 q10,-30 30,-50`} fill="none" stroke="#c01a2a" strokeWidth={8} strokeLinecap="round" opacity={rojo} />)}
          </g>))}
        {cara && [-1, 1].map((g) => <g key={g} transform={`translate(0,${g * (172 + a * 0.35) - 14})`}><Ojitos sep={56} r={42} tipo={ojos} mira={[0, -g * 0.7]} piel={col} /><Boquita y={74} tipo={boca} w={36} /></g>)}
      </g>
    </g>
  );
};

/** Corte frontal: dos pliegues con capas y carita que salen de las paredes y chocan. junta 0-1 · hincha 0-1 · rojo 0-1 · aire: chorro de abajo; fuga: aire que se cuela */
export const TopesCorte: React.FC<{ junta?: number; hincha?: number; rojo?: number; aire?: boolean; fuga?: boolean; ojos?: Ojos; boca?: BocaP; gorro?: boolean; casco?: boolean; y?: number }> = ({ junta = 1, hincha = 0, rojo = 0, aire = true, fuga = false, ojos = 'normal', boca = 'plana', gorro = false, y = 1080 }) => {
  const f = useCurrentFrame(), col = mix('#ffe6dc', '#ff5a5a', rojo), dx = (1 - junta) * 110;
  return (
    <g>
      <rect x={60} y={-300} width={960} height={2700} fill="#5a1430" />{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M200,${1340 + i * 76} Q540,${1390 + i * 76} 880,${1340 + i * 76}`} fill="none" stroke="#8a2a4a" strokeWidth={20} opacity={0.7} />)}
      {aire && Array.from({ length: 12 }).map((_, i) => { const p = ((f * 2.4 + i * 9) % 60) / 60, x0 = 340 + rnd(i) * 400, yy = 1840 - p * (fuga ? 1300 : 640), k = Math.min(1, Math.max(0, (1500 - yy) / 330)), k2 = Math.max(0, (960 - yy) / 400); const xx = x0 + (540 - x0) * k + (x0 - 540) * k2; return <g key={i} opacity={fuga ? 1 : Math.min(1, (1 - p) * 3)} fill="none" strokeLinecap="round"><path d={`M${xx},${yy} q-16,-34 0,-66 q16,-34 0,-64`} stroke={INK} strokeWidth={24} /><path d={`M${xx},${yy} q-16,-34 0,-66 q16,-34 0,-64`} stroke="#a8ecff" strokeWidth={13} /></g>; })}
      {[-1, 1].map((g) => (
        <g key={g} transform={`translate(${540 + g * dx},${y}) scale(${g},1)`}>
          <path d={`M900,-1400 L300,-1400 L300,-900 Q270,-560 200,-420 Q130,-330 250,-290 Q300,-262 262,-226 Q150,${-190 - hincha * 40} 34,${-112 - hincha * 50} Q${4 - hincha * 10},-60 ${8 + hincha * 14},-10 Q${10 - hincha * 14},60 60,${124 + hincha * 40} Q230,250 290,470 L290,1200 L900,1200 Z`} fill="#e86a80" {...P} strokeWidth={14} />
          <path d={`M262,-190 Q160,${-160 - hincha * 30} 60,${-88 - hincha * 40} Q34,-50 38,-8 Q40,50 86,106 Q200,190 292,330 L340,250 Q290,20 300,-190 Z`} fill={col} stroke="#fff" strokeOpacity={0.6} strokeWidth={8} />
          <path d="M210,-120 Q420,-160 560,-60 Q600,90 430,170 Q280,170 210,70 Q150,-30 210,-120 Z" fill="#c03a50" {...P} strokeWidth={9} />{[0, 1, 2, 3].map((k) => <path key={k} d={`M${240 + k * 12},${-80 + k * 50} Q400,${-110 + k * 60} 540,${-40 + k * 40}`} fill="none" stroke="#ff9aa0" strokeWidth={10} strokeLinecap="round" />)}
          <path d="M80,-104 Q150,-156 236,-172" fill="none" stroke="#fff" strokeWidth={16} strokeLinecap="round" opacity={0.8} />
          <g transform={`translate(150,-10) scale(${g},1)`}><Ojitos sep={47} r={38} tipo={ojos} mira={[-g * 0.7, 0]} piel={col} /><Boquita y={74} tipo={boca} w={34} /></g>
          {gorro && <g transform="translate(150,-120) rotate(12)"><path d="M-92,10 Q-40,-150 80,-150 Q70,-60 92,10 Z" fill="#e8303a" {...P} strokeWidth={9} /><rect x={-108} y={-6} width={216} height={44} rx={22} fill="#fff" {...P} strokeWidth={8} /><circle cx={86} cy={-150} r={28} fill="#fff" {...P} strokeWidth={8} /></g>}
        </g>
      ))}
    </g>
  );
};

/** Perfil de cabeza y cuello en corte: boca, lengua, garganta, laringe con sus dos pliegues (en 566,1330), esófago y tráquea */
export const GargantaLado: React.FC<{ brilla?: number }> = ({ brilla = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <path d="M330,2100 L350,1520 Q300,1450 250,1430 Q170,1410 190,1320 Q150,1290 176,1236 Q140,1200 180,1160 L108,1090 Q90,1060 150,1010 Q180,940 180,840 Q200,560 540,540 Q900,540 910,860 Q910,1040 830,1180 Q800,1300 830,1560 L860,2100 Z" fill="#d8955f" {...P} strokeWidth={14} />
      <path d="M200,1010 Q330,960 470,1000 Q600,1010 640,1120 L640,1300 L560,1300 Q560,1210 520,1180 Q360,1200 200,1210 Q230,1110 200,1010 Z" fill="#7a1c34" {...P} strokeWidth={9} /><path d="M250,1200 Q260,1080 400,1070 Q530,1080 540,1220 Q540,1290 480,1300 Q330,1300 250,1200 Z" fill="#ff8a94" {...P} strokeWidth={9} /><path d="M290,1140 Q340,1096 410,1098" fill="none" stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.7} />
      <path d="M214,1040 L262,1040 L254,1080 L222,1080 Z M212,1180 L262,1180 L256,1144 L222,1144 Z" fill="#fff" {...P} strokeWidth={7} />
      <path d="M640,1240 Q690,1500 700,2100 L640,2100 Q640,1560 616,1320 Z" fill="#c85a6a" {...P} strokeWidth={9} />
      <path d="M500,1290 L620,1290 Q626,1500 620,2100 L480,2100 Q490,1500 500,1290 Z" fill="#8adcf0" {...P} strokeWidth={9} />{Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M484,${1450 + i * 62} Q550,${1476 + i * 62} 618,${1450 + i * 62}`} fill="none" stroke="#e8f8ff" strokeWidth={24} strokeLinecap="round" />)}
      <path d="M478,1270 Q440,1330 474,1420 L520,1420 L520,1270 Z" fill="#fff0c8" {...P} strokeWidth={9} /><path d="M560,1210 Q610,1230 604,1296 Q570,1290 552,1250 Z" fill="#ffb0a8" {...P} strokeWidth={7} />
      {brilla > 0 && <circle cx={560} cy={1345} r={130} fill="#fff27a" opacity={brilla * (0.55 + 0.15 * Math.sin(f / 4))} filter="url(#vz-bl)" />}
      <path d="M514,1326 Q566,1306 614,1332 Q566,1346 514,1340 Z M514,1364 Q566,1350 614,1360 Q566,1386 514,1380 Z" fill="#fff" {...P} strokeWidth={6} />
      <ellipse cx={330} cy={850} rx={34} ry={44} fill="#fff" {...P} strokeWidth={8} /><circle cx={320} cy={856} r={17} fill={INK} /><path d="M270,770 Q330,740 390,770" fill="none" stroke={INK} strokeWidth={26} strokeLinecap="round" />
      <path d="M196,1000 Q240,950 330,990 Q300,1030 200,1024 Z" fill={INK} /><path d="M540,540 Q900,540 910,860 Q910,1000 860,1110 Q780,1000 780,860 Q700,700 420,690 Q260,700 186,800 Q210,556 540,540 Z" fill="#241a1c" {...P} strokeWidth={10} />
    </g>
  );
};

export const Micro: React.FC<{ x: number; y: number; s?: number; r?: number; cara?: boolean; ojos?: Ojos; boca?: BocaP }> = ({ x, y, s = 1, r = 0, cara = false, ojos = 'feliz', boca = 'grande' }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <path d="M-34,40 L34,40 L22,250 L-22,250 Z" fill="url(#vz-mi)" {...P} strokeWidth={9} /><rect x={-10} y={90} width={20} height={36} rx={8} fill="#ff5a4a" stroke={INK} strokeWidth={4} /><circle r={72} fill="url(#vz-re)" {...P} strokeWidth={10} />{[-36, 0, 36].map((k) => <path key={k} d={`M${k},${-62 + Math.abs(k) * 0.3} Q${k * 1.3},0 ${k},${62 - Math.abs(k) * 0.3} M${-62 + Math.abs(k) * 0.3},${k} Q0,${k * 1.3} ${62 - Math.abs(k) * 0.3},${k}`} fill="none" stroke="#5a5e70" strokeWidth={5} opacity={0.6} />)}<rect x={-60} y={34} width={120} height={28} rx={12} fill="#ffd23f" {...P} strokeWidth={7} />
    {cara && <g><Ojitos y={-14} sep={30} r={23} tipo={ojos} piel="#b8bccc" /><Boquita y={24} tipo={boca} w={22} /></g>}
  </g>
);

export const NotaM: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string; rota?: boolean }> = ({ x, y, s = 1, r = 0, c = '#ffd23f', rota = false }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}><path d="M-30,40 L-30,-70 L50,-90 L50,20" fill="none" stroke={INK} strokeWidth={30} strokeLinejoin="round" /><ellipse cx={-48} cy={44} rx={36} ry={27} fill={c} {...P} strokeWidth={9} /><ellipse cx={32} cy={24} rx={36} ry={27} fill={c} {...P} strokeWidth={9} /><path d="M-30,40 L-30,-70 L50,-90 L50,20" fill="none" stroke={c} strokeWidth={14} strokeLinejoin="round" />{rota && <path d="M-80,-20 L-20,-34 L0,0 L80,-30" fill="none" stroke="#ff3a3a" strokeWidth={13} strokeLinejoin="round" />}</g>
);

/** Pantalla de karaoke sin texto: barras de letra que se llenan y pelotita que brinca */
export const PantallaKaraoke: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame(), p = (f % 40) / 40;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-300} y={-190} width={600} height={380} rx={30} fill="#22222e" {...P} strokeWidth={12} /><rect x={-270} y={-160} width={540} height={320} rx={16} fill="#5a2ab0" /><circle cx={170} cy={-70} r={54} fill="#ff8ae0" opacity={0.6} /><path d="M-270,160 L-120,-10 L10,110 L110,20 L270,160 Z" fill="#3a1a80" />
      {[0, 1].map((k) => <g key={k}><rect x={-220 + k * 50} y={20 + k * 66} width={340} height={34} rx={17} fill="#fff" {...P} strokeWidth={5} /><rect x={-220 + k * 50} y={20 + k * 66} width={k ? 0 : 340 * p} height={34} rx={17} fill="#ffd23f" /></g>)}<circle cx={-220 + 340 * p} cy={-20 - Math.abs(Math.sin(f / 4)) * 50} r={19} fill="#ff5a4a" {...P} strokeWidth={6} />
    </g>
  );
};

/** Puerta vieja que rechina, con cara. abre 0-1 */
export const PuertaVieja: React.FC<{ x: number; y: number; s?: number; abre?: number }> = ({ x, y, s = 1, abre = 0.3 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-300} y={-520} width={600} height={1040} fill="#5a3420" {...P} strokeWidth={14} /><rect x={-246} y={-466} width={492} height={986} fill="#0e0612" {...P} strokeWidth={10} />{[[-90, -160], [70, 60], [-20, 250]].map(([a, b], i) => (f + i * 20) % 50 > 8 && <g key={i}><ellipse cx={a + 120} cy={b} rx={13} ry={18} fill="#ffe23f" /><ellipse cx={a + 160} cy={b} rx={13} ry={18} fill="#ffe23f" /></g>)}
      <g transform={`translate(-246,0) skewY(${abre * 9}) scale(${1 - abre * 0.42},1)`}><rect x={0} y={-466} width={492} height={980} fill="#9a7048" {...P} strokeWidth={12} />{[98, 196, 294, 392].map((k) => <path key={k} d={`M${k},-460 L${k + 5},508`} stroke="#6a4626" strokeWidth={10} />)}{[-360, 380].map((k) => <rect key={k} x={-6} y={k - 34} width={470} height={68} rx={10} fill="#7a5232" {...P} strokeWidth={9} />)}<path d="M330,-250 l40,60 l-30,50 l50,70 M60,120 l30,50 l-26,60" fill="none" stroke={INK} strokeWidth={8} /><circle cx={440} cy={60} r={27} fill="#c8a040" {...P} strokeWidth={8} /><Ojitos x={230} y={-130} sep={76} r={56} tipo="susto" piel="#9a7048" /><path d={`M150,40 Q180,${10 + Math.sin(f) * 8} 210,40 T270,40 T330,40`} fill="none" stroke={INK} strokeWidth={15} strokeLinecap="round" /></g>
      {[-360, 380].map((k) => <g key={k} transform={`translate(-262,${k}) rotate(${Math.sin(f * 1.7) * 8})`}><rect x={-26} y={-46} width={52} height={92} rx={12} fill="#c0683a" {...P} strokeWidth={8} /><circle r={11} fill={INK} /></g>)}
    </g>
  );
};

/** Ratonera con un globo de susurro como carnada. cierra 0-1 */
export const Ratonera: React.FC<{ x: number; y: number; s?: number; cierra?: number; children?: React.ReactNode }> = ({ x, y, s = 1, cierra = 0, children }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cy={120} rx={440} ry={50} fill="#000" opacity={0.35} /><path d="M-340,0 L340,0 L420,100 L-420,100 Z" fill="#d8a05a" {...P} strokeWidth={12} /><path d="M-420,100 L420,100 L420,140 L-420,140 Z" fill="#a8703a" {...P} strokeWidth={10} />{[-200, 0, 200].map((k) => <path key={k} d={`M${k},20 l${k * 0.16},66`} stroke="#b07a40" strokeWidth={8} />)}
    {children}
    <g transform={`translate(0,40) scale(1,${1 - cierra * 1.5})`}><path d="M-250,0 L-250,-330 L250,-330 L250,0" fill="none" stroke={INK} strokeWidth={44} strokeLinejoin="round" /><path d="M-250,0 L-250,-330 L250,-330 L250,0" fill="none" stroke="#c8ccd8" strokeWidth={24} strokeLinejoin="round" /></g><circle cx={-250} cy={40} r={42} fill="#8a8ea0" {...P} strokeWidth={9} /><circle cx={250} cy={40} r={42} fill="#8a8ea0" {...P} strokeWidth={9} />
  </g>
);
