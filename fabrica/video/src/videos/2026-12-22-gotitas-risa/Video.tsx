/**
 * ¿Por qué se te salen gotitas de pipí cuando te ríes? (2026-12-22, segunda tanda).
 * Protagonista: Sofi. Con el barbudo, Don Chema, Leo, Vale, Mariana, Ana, Doña Chela y la Dra. Lupe.
 * Ciencia: incontinencia de esfuerzo; suelo pélvico = hamaca, vejiga = globo (ver fuentes.md). Nada explícito.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, rnd, mix, INK, SW, Video, PlanoDef, Gota } from '../../lib/base';
import { Persona, REPARTO, Realce, Rasgos, pose, susto, rebote, salto } from '../../lib/Reparto';
import { Barbudo } from '../../lib/Barbudo';
import { Consultorio, Posada, Playa, Sala, Sillon, CalleNavidad } from '../../lib/Invierno';
import { Bano, Parque, Lab3D } from '../../lib/Escenas2';
import { Gimnasio, Mancuerna, Oficina, Cocina } from '../../lib/Lugares';
import { Gas, Cifra, BurbujaSueno } from '../../lib/Utileria';
import { Ojitos, Boquita, Ojos } from '../../lib/Cuerpo';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { Tache, Palomita } from '../../lib/Cancer';
import { LaminaDoc, camViaje } from '../../lib/Anatomia';
import { Tubo, Piernas, Flama, Gotita, BebeEnvuelto, Flechota, HojaCal, Tarj, Pers, BocaP } from '../../lib/Piezas';
import tiempos from './tiempos.json';

export const TOTAL = 2272;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const L = (t: number) => t;
const SOFI: Rasgos = { ...REPARTO.pareja, ropa: 'navideno', color: '#e8453a', colorS: '#c02a30', color2: '#fff4e0', manga: 'larga' };
const JEANS = '#3f5aa8';
const PIPI = '#ffd84a';

// =============== interior: vejiga (globo) + suelo pélvico (hamaca) ===============
const curva = (hy: number, x: number) => { const t = (x - 150) / 780, c = 2 * hy - 1080; return (1 - t) ** 2 * 1080 + 2 * t * (1 - t) * c + t * t * 1080; };
/** press 0-1 empuje de la barriga · firme 0-1 hamaca · abre 0-1 puerta · gotas 0-1 fuga */
const Pelvis: React.FC<{ press?: number; firme?: number; abre?: number; gotas?: boolean; ojosV?: Ojos; bocaV?: BocaP; ojosH?: Ojos; bocaH?: BocaP; cinta?: boolean; prostata?: number; brilla?: number; nivel?: number }> =
  ({ press = 0, firme = 0.6, abre = 0, gotas = false, ojosV = 'normal', bocaV = 'sonrisa', ojosH = 'normal', bocaH = 'plana', cinta = false, prostata = 0, brilla = 0, nivel = 0.7 }) => {
    const f = useCurrentFrame();
    const hy = 1200 + (1 - firme) * 90 + press * (1.25 - firme) * 60;
    const rx = 205 + press * 45, ry = 190 - press * 48, cy = hy - 46 - ry - prostata * 90;
    const ham = `M150,1080 Q540,${2 * hy - 1080} 930,1080`;
    const by = 640 + press * 150 + Math.sin(f / 14) * 6;
    const onda = (k: number) => cy + ry - 2 * ry * nivel + Math.sin(f / 7 + k) * 9;
    const cm = mix('#c8506a', '#e8303f', firme);
    return (
      <g>
        <defs>
          <radialGradient id="gr-tej" cx="50%" cy="45%" r="72%"><stop offset="0" stopColor="#ffa8a0" /><stop offset="1" stopColor="#8a2a52" /></radialGradient>
          <radialGradient id="gr-vej" cx="38%" cy="28%" r="80%"><stop offset="0" stopColor="#ffe4ea" /><stop offset="0.6" stopColor="#ff9ab4" /><stop offset="1" stopColor="#c04a78" /></radialGradient>
          <linearGradient id="gr-ori" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff09a" /><stop offset="1" stopColor="#f0b020" /></linearGradient>
          <linearGradient id="gr-hue" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fffaf0" /><stop offset="1" stopColor="#d8bc88" /></linearGradient>
          <radialGradient id="gr-bar" cx="50%" cy="70%" r="70%"><stop offset="0" stopColor="#ffb088" /><stop offset="1" stopColor="#c0503a" /></radialGradient>
          <filter id="gr-bl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="20" /></filter>
          <clipPath id="gr-cv"><ellipse cx={540} cy={cy} rx={rx - 26} ry={ry - 26} /></clipPath>
        </defs>
        <rect x={-900} y={-700} width={2880} height={3400} fill="url(#gr-tej)" />
        {Array.from({ length: 46 }).map((_, i) => <ellipse key={i} cx={-200 + rnd(i) * 1500} cy={420 + rnd(i + 11) * 1500} rx={24 + rnd(i + 2) * 22} ry={16 + rnd(i + 5) * 12} fill="#ffd0c8" opacity={0.26} transform={`rotate(${rnd(i) * 90},${-200 + rnd(i) * 1500},${420 + rnd(i + 11) * 1500})`} />)}
        <path d="M-300,1420 Q160,1340 300,1560 T700,1720 T1400,1500" stroke="#c02a4a" strokeWidth={16} fill="none" opacity={0.5} /><path d="M-300,1560 Q200,1480 420,1680 T1400,1640" stroke="#4a5ac0" strokeWidth={14} fill="none" opacity={0.4} />
        {/* huesos de la cadera */}
        {[0, 1].map((k) => (
          <g key={k} transform={k ? 'translate(1080,0) scale(-1,1)' : undefined}>
            <path d="M40,640 Q-120,700 -110,900 Q-90,1080 40,1150 Q130,1260 250,1190 Q250,1110 170,1060 Q130,960 190,860 Q220,700 40,640 Z" fill="url(#gr-hue)" {...P} strokeWidth={8} />
            {Array.from({ length: 12 }).map((_, i) => <ellipse key={i} cx={-40 + rnd(i + 3) * 160} cy={740 + i * 30} rx={12 + rnd(i) * 8} ry={8} fill="#c8a870" opacity={0.55} />)}
            <path d="M20,680 Q-70,740 -70,880" stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.8} />
          </g>
        ))}
        {/* barriga que empuja */}
        <path d={`M-300,-700 L1380,-700 L1380,560 Q960,${by - 60} 760,${by - 10} Q540,${by + 60} 320,${by - 10} Q120,${by - 60} -300,560 Z`} fill="url(#gr-bar)" {...P} strokeWidth={8} />
        {[0, 1, 2].map((k) => <path key={k} d={`M${120 + k * 20},${by - 130 - k * 70} Q540,${by - 20 - k * 70} ${960 - k * 20},${by - 130 - k * 70}`} stroke="#8a2a2a" strokeWidth={9} fill="none" opacity={0.4} strokeLinecap="round" />)}
        {/* uretra */}
        <Tubo d={`M540,${cy + ry - 10} L540,${hy + 20}`} w={70} c="#ff9ab0" /><path d={`M508,${hy + 30} L572,${hy + 30} Q584,${hy + 100} 640,${hy + 128} L440,${hy + 128} Q496,${hy + 100} 508,${hy + 30} Z`} fill="#ff9ab0" {...P} strokeWidth={8} />
        <path d={`M${536 - abre * 16},${cy + ry - 24} L${536 - abre * 16},${hy + 60} L${510 - abre * 20},${hy + 124} L${570 + abre * 20},${hy + 124} L${544 + abre * 16},${hy + 60} L${544 + abre * 16},${cy + ry - 24} Z`} fill={abre > 0.15 ? PIPI : '#a83a68'} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        {/* próstata */}
        {prostata > 0 && <g transform={`translate(540,${hy - 74}) scale(${prostata})`}><path d="M-120,-10 Q-120,-76 -30,-66 Q0,-54 30,-66 Q120,-76 120,-10 Q110,64 0,66 Q-110,64 -120,-10 Z" fill="#c88ae0" {...P} /><path d="M0,-52 L0,62" stroke="#7a4a98" strokeWidth={8} /><Ojitos y={-8} sep={52} r={18} tipo="sueño" piel="#c88ae0" /><ellipse cx={-70} cy={-40} rx={24} ry={10} fill="#fff" opacity={0.6} /></g>}
        {/* vejiga */}
        <ellipse cx={554} cy={cy + 20} rx={rx} ry={ry} fill="#000" opacity={0.25} filter="url(#gr-bl)" />
        <ellipse cx={540} cy={cy} rx={rx} ry={ry} fill="url(#gr-vej)" {...P} strokeWidth={9} />
        <ellipse cx={540} cy={cy} rx={rx - 26} ry={ry - 26} fill="#ffc8d4" stroke="#a83a68" strokeWidth={5} />
        <g clipPath="url(#gr-cv)">
          <path d={`M${540 - rx},${onda(0)} Q${540 - rx / 2},${onda(2) - 16} 540,${onda(3)} T${540 + rx},${onda(1)} L${540 + rx},${cy + ry} L${540 - rx},${cy + ry} Z`} fill="url(#gr-ori)" stroke="#c08010" strokeWidth={4} />
          {Array.from({ length: 7 }).map((_, i) => <circle key={i} cx={540 - rx * 0.7 + i * rx * 0.24} cy={cy + ry - ((f * 1.6 + i * 47) % (ry * 1.2))} r={6 + (i % 3) * 4} fill="#fff" opacity={0.5} />)}
        </g>
        {Array.from({ length: 16 }).map((_, i) => { const a = (i / 16) * Math.PI * 2; return <path key={i} d={`M${540 + Math.cos(a) * (rx - 8)},${cy + Math.sin(a) * (ry - 8)} L${540 + Math.cos(a + 0.12) * (rx - 20)},${cy + Math.sin(a + 0.12) * (ry - 20)}`} stroke="#a83a68" strokeWidth={5} strokeLinecap="round" />; })}
        <ellipse cx={540 - rx * 0.5} cy={cy - ry * 0.56} rx={52} ry={20} fill="#fff" opacity={0.85} transform={`rotate(-32,${540 - rx * 0.5},${cy - ry * 0.56})`} />
        <Ojitos x={540} y={cy - 4} sep={58} r={36} tipo={ojosV} piel="#ffc070" /><Boquita x={540} y={cy + 66} tipo={bocaV} w={34} />
        {/* hamaca de músculo */}
        {brilla > 0 && <path d={ham} fill="none" stroke="#fff27a" strokeWidth={170} strokeLinecap="round" opacity={brilla * (0.45 + 0.15 * Math.sin(f / 4))} filter="url(#gr-bl)" />}
        <path d={ham} transform="translate(8,22)" fill="none" stroke="#000" strokeWidth={104} strokeLinecap="round" opacity={0.22} filter="url(#gr-bl)" />
        <path d={ham} fill="none" stroke={INK} strokeWidth={118} strokeLinecap="round" /><path d={ham} fill="none" stroke={cm} strokeWidth={102} strokeLinecap="round" />
        {[-36, -18, 0, 18, 36].map((dy, i) => <path key={dy} d={ham} transform={`translate(0,${dy})`} fill="none" stroke={i % 2 ? mix(cm, '#fff', 0.38) : mix(cm, '#000', 0.24)} strokeWidth={6} strokeDasharray={`${60 + i * 9} 14`} strokeDashoffset={i * 20} />)}
        <path d={ham} transform="translate(0,-42)" fill="none" stroke="#fff" strokeWidth={8} opacity={0.5} />
        {/* puerta (esfínter) */}
        <rect x={540 - (6 + abre * 24)} y={hy - 58} width={12 + abre * 48} height={122} fill={abre > 0.2 ? PIPI : INK} />
        {[-1, 1].map((sg) => <g key={sg} transform={`translate(${540 + sg * (40 + abre * 34)},${hy + 2})`}><rect x={-36} y={-68} width={72} height={136} rx={10} fill="#ffb03a" {...P} strokeWidth={7} /><rect x={-22} y={-54} width={44} height={44} rx={6} fill="#ffd27a" stroke={INK} strokeWidth={4} /><rect x={-22} y={8} width={44} height={44} rx={6} fill="#ffd27a" stroke={INK} strokeWidth={4} /><circle cx={-sg * 24} cy={-1} r={8} fill="#fff" stroke={INK} strokeWidth={4} /></g>)}
        {/* caritas de la hamaca */}
        {[300, 780].map((x) => <g key={x} transform={`translate(${x},${curva(hy, x)})`}>
          {cinta && <g><path d="M-66,-38 Q0,-62 66,-38" stroke={INK} strokeWidth={28} fill="none" /><path d="M-66,-38 Q0,-62 66,-38" stroke="#6ec8ff" strokeWidth={18} fill="none" /></g>}
          <Ojitos y={-6} sep={30} r={20} tipo={ojosH} piel={cm} /><Boquita y={28} tipo={bocaH} w={18} /></g>)}
        {gotas && [0, 1, 2].map((k) => { const p = ((f + k * 11) % 33) / 33; return <Gotita key={k} x={540 + (k - 1) * 46 * p} y={hy + 190 + p * p * 440} s={0.42 + p * 0.2} ojos="susto" boca="o" />; })}
      </g>
    );
  };

// =============== personajes ===============
const RIE = { boca: 'grande', cejas: 'arriba', dormido: true } as any;
const Carcajada: React.FC<{ r?: Rasgos; x: number; y: number; s: number; piernas?: number }> = ({ r = SOFI, x, y, s }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <Persona r={r} x={x} y={y} s={s} mov={rebote(f, 2.4, 0.8)} inclina={Math.sin(f / 2.2) * 7} cabeza={RIE} brazoI={{ e: [-250, 210], m: [-40, 260], mano: 'abierta' }} brazoD={{ e: [250, 210], m: [50, 290], mano: 'abierta' }} />
      {[-1, 1].map((sg) => { const p = (f % 16) / 16; return <Gota key={sg} x={x + sg * s * (120 + p * 120)} y={y - s * (230 - p * 40) + p * p * 70} s={s * 1.1} o={1 - p * 0.6} />; })}
    </g>
  );
};
const Chiste: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => {
  const f = useCurrentFrame();
  return <Barbudo x={x} y={y + Math.sin(f / 4) * 8} s={s} inclina={Math.sin(f / 5) * 6} cabeza={{ boca: 'sonrisa', cejas: 'picaro', mira: [0.8, 0] }} brazoI={{ e: [-250, 150], m: [-270 + Math.sin(f / 3) * 40, -60], mano: 'abierta' }} brazoD={{ e: [250, 150], m: [260 + Math.sin(f / 3) * 40, -40], mano: 'señala' }} />;
};

// =============== planos ===============
const P1: React.FC = () => { // ¿Por qué se te salen gotitas de pipí cuando te ríes?
  const f = useCurrentFrame();
  if (f < 46) {
    const c = camViaje(f, [[0, 560, 960, 1.1], [24, 580, 960, 1.18], [46, 620, 1300, 8]]);
    return <Stage bokeh={false}><Cam {...c}><Posada><Chiste x={230} y={1160} s={0.75} /><Carcajada x={680} y={1080} s={1} /></Posada></Cam><rect width={1080} height={1920} fill="#ffb0a8" opacity={lin(f, [38, 46], [0, 1])} /></Stage>;
  }
  const g = f - 46;
  return (
    <Stage bokeh={false}>
      <Cam cx={540} cy={ip(g, [0, 24], [980, 1090])} s={ip(g, [0, 24], [2.2, 1.05])}><Pelvis press={0.6 + 0.4 * Math.abs(Math.sin(g / 5))} firme={0.05} abre={ip(g, [6, 16], [0, 1])} gotas={g > 10} ojosV="susto" bocaV="o" ojosH="susto" bocaH="triste" /></Cam>
      <Impacto x={540} y={1150} t={g / 14} r={380} c="#fff6a0" /><rect width={1080} height={1920} fill="#ffb0a8" opacity={lin(g, [0, 6], [1, 0])} />
    </Stage>
  );
};
const P2: React.FC = () => { // Casi nunca es la vejiga:
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1010} s={ip(f, [0, 50], [1.5, 1.3])}><Pelvis firme={0.4} ojosV={f > 22 ? 'feliz' : 'susto'} bocaV={f > 22 ? 'sonrisa' : 'o'} /></Cam><Callout x={650} y={900} tx={720} ty={1500} t="Vejiga" s={1.4} o={lin(f, [4, 12], [0, 1])} /><Tache x={250} y={760} s={1.2 * pop(f, 14)} /></Stage>;
};
const P3: React.FC = () => { // es el piso que la sostiene.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={ip(f, [0, 24], [980, 1180])} s={ip(f, [0, 30], [1.2, 1.55])}><Pelvis firme={0.3 + Math.sin(f / 8) * 0.1} brilla={lin(f, [8, 20], [0, 1])} ojosV="normal" ojosH="susto" bocaH="o" /></Cam>{[250, 830].map((x) => <Flechota key={x} x={x} y={1500} r={180} s={pop(f, 12)} />)}</Stage>;
};
const P4: React.FC = () => { // Te cuentan un chiste buenísimo,
  const f = useCurrentFrame();
  return (
    <Stage bokeh={false}><Cam cx={540} cy={1000} s={ip(f, [0, 60], [1, 1.1])}><Sala><Sillon y={1130} />
      <Chiste x={300} y={1120} s={0.8} /><Persona r={SOFI} x={790} y={1140} s={0.78} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-1, 0] }} mov={rebote(f, 1.2, 0.3)} {...pose('piensa', f)} />
      <BurbujaSueno x={560} y={650} s={0.95 * pop(f, 6)} desdeX={380} desdeY={840}><g transform={`rotate(${Math.sin(f / 5) * 10})`}><path d="M-90,-40 Q-60,70 70,60 Q90,40 60,30 Q-20,20 -50,-60 Q-80,-80 -90,-40 Z" fill="#ffd23f" {...P} /><path d="M-70,-20 Q-40,46 60,46" stroke="#c89a10" strokeWidth={6} fill="none" /><Ojitos x={-10} y={-6} sep={18} r={13} tipo="feliz" piel="#ffd23f" /></g></BurbujaSueno>
    </Sala></Cam></Stage>
  );
};
const P5: React.FC = () => { // sueltas la carcajada…
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1000} s={ip(f, [0, 46], [1.15, 1.4])} r={Math.sin(f / 3) * 1.6}><Sala><Sillon y={1180} c="#3f6fae" /><Carcajada x={540} y={1210} s={1.2} /></Sala></Cam></Stage>;
};
const P6: React.FC = () => { // y ups.
  const f = useCurrentFrame();
  return <Stage colores={['#7a2a6a', '#1a0818']}><Impacto x={540} y={1000} t={(f % 40) / 40} r={600} c="#ffd0f0" /><Cam cx={540} cy={1010} s={ip(f, [0, 8], [1.2, 1.55])}><Persona r={SOFI} x={540} y={1190} s={1.12} mov={susto(f, 2)} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [0, 1], rubor: 1, sudor: 1, parpadea: false }} brazoI={{ e: [-250, 210], m: [-110, 330], mano: 'puño' }} brazoD={{ e: [250, 210], m: [110, 330], mano: 'puño' }} /></Cam><Gotita x={880} y={ip(f, [4, 26], [560, 1400], L)} s={0.9} ojos="susto" boca="o" /></Stage>;
};
const P7: React.FC = () => { // Cruzas las piernas
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={ip(f, [0, 28], [1050, 1090])} s={ip(f, [0, 28], [0.98, 1.08])}><Cocina barraY={1290} /><rect x={-400} y={1500} width={1880} height={900} fill="#4a3a5a" {...P} /><Piernas x={540} y={1250} s={0.95} c={JEANS} cruza={ip(f, [3, 14], [0, 1])} largo={380} /><Persona r={SOFI} x={540 + Math.sin(f / 1.6) * 5} y={920} s={0.85} cabeza={{ boca: 'dientes', cejas: 'preocupado', sudor: 1 }} brazoI={{ e: [-250, 210], m: [-120, 370], mano: 'puño' }} brazoD={{ e: [250, 210], m: [120, 370], mano: 'puño' }} /></Cam></Stage>;
};
const P8: React.FC = () => { // y finges que no pasó nada.
  const f = useCurrentFrame();
  return (
    <Stage bokeh={false}><Cam cx={ip(f, [0, 60], [540, 600])} cy={1000} s={ip(f, [0, 60], [1.02, 1.14])}><Posada>
      <Barbudo x={220} y={1170} s={0.78} cabeza={{ boca: 'plana', cejas: 'picaro', mira: [1, 0] }} brazoD={{ e: [220, 240], m: [80, -20], mano: 'puño' }} />
      <Persona r={SOFI} x={720} y={1130} s={0.92} inclina={Math.sin(f / 9) * 5} cabeza={{ boca: 'o', cejas: 'arriba', mira: [1, -1], rubor: 1 }} brazoI={{ e: [-250, 200], m: [-60, 330], mano: 'puño' }} brazoD={{ e: [250, 200], m: [60, 330], mano: 'puño' }} />
      {[0, 1, 2].map((k) => { const p = ((f + k * 16) % 48) / 48; return <g key={k} opacity={1 - p} transform={`translate(${830 + p * 150},${960 - p * 260}) rotate(${Math.sin(f / 5 + k) * 16})`}><ellipse rx={24} ry={18} fill="#fff" {...P} strokeWidth={5} /><path d="M22,0 L22,-84 L56,-70" stroke={INK} strokeWidth={16} fill="none" /><path d="M22,0 L22,-84 L56,-70" stroke="#fff" strokeWidth={7} fill="none" /></g>; })}
    </Posada></Cam></Stage>
  );
};
const P9: React.FC = () => { // Imagina tu vejiga como un globo con agua.
  const f = useCurrentFrame();
  const b = Math.sin(f / 4) * 10;
  const a = pop(f, 0), v = pop(f, 30);
  return (
    <LaminaDoc tono="petroleo">
      <defs><radialGradient id="gr-glo" cx="35%" cy="28%" r="80%"><stop offset="0" stopColor="#c8f4ff" /><stop offset="0.5" stopColor="#4ab8f0" /><stop offset="1" stopColor="#1a5ab0" /></radialGradient>
        <radialGradient id="gr-v2" cx="35%" cy="28%" r="80%"><stop offset="0" stopColor="#ffe4ea" /><stop offset="0.6" stopColor="#ff9ab4" /><stop offset="1" stopColor="#c04a78" /></radialGradient></defs>
      <g transform={`translate(300,860) scale(${a}) rotate(${b * 0.6})`}><path d={`M0,-190 C${190 + b},-170 ${240 - b},120 0,230 C${-240 + b},120 ${-190 - b},-170 0,-190 Z`} fill="url(#gr-glo)" {...P} strokeWidth={9} /><path d="M-30,-196 L30,-196 L18,-232 L-18,-232 Z" fill="#2a7ad0" {...P} /><path d={`M-176,${10 + b} Q-80,${-20 - b} 0,${10 + b} T176,${6 - b} L150,120 Q80,200 0,216 Q-80,200 -150,120 Z`} fill="#2a8ae0" opacity={0.55} /><ellipse cx={-80} cy={-90} rx={26} ry={50} fill="#fff" opacity={0.8} transform="rotate(24,-80,-90)" /><Ojitos y={0} sep={50} r={32} tipo="feliz" piel="#4ab8f0" /><Boquita y={66} tipo="grande" w={30} /></g>
      <g transform={`translate(790,1240) scale(${v})`}>
        <Tubo d="M0,190 L0,245" w={56} c="#ff9ab0" /><Tubo d="M-150,-120 Q-220,-230 -190,-330" w={26} c="#ffb0c0" /><Tubo d="M150,-120 Q220,-230 190,-330" w={26} c="#ffb0c0" />
        <path d={`M0,-190 C${170 + b},-190 ${220 - b},40 0,220 C${-220 + b},40 ${-170 - b},-190 0,-190 Z`} fill="url(#gr-v2)" {...P} strokeWidth={9} /><path d={`M-150,${10 - b} Q-70,${-20 + b} 0,${10 - b} T150,${6 + b} Q110,130 0,196 Q-110,130 -150,20 Z`} fill={PIPI} stroke="#c08010" strokeWidth={4} /><ellipse cx={-70} cy={-120} rx={50} ry={20} fill="#fff" opacity={0.8} transform="rotate(-28,-70,-120)" /><Ojitos y={-40} sep={48} r={30} tipo="normal" piel="#ff9ab4" /><Boquita y={26} tipo="sonrisa" w={28} /></g>
      <Callout x={420} y={980} tx={560} ty={700} t="Globo" s={1.4} o={a} /><Callout x={680} y={1240} tx={480} ty={1480} t="Vejiga" s={1.4} o={v} />
    </LaminaDoc>
  );
};
const P10: React.FC = () => { // Abajo la sostiene una hamaca de músculos:
  const f = useCurrentFrame();
  const sw = Math.sin(f / 9) * 5;
  return (
    <Stage bokeh={false}><Cam cx={540} cy={1010} s={ip(f, [0, 80], [1, 1.14])}><Playa>
      {[60, 1020].map((x, i) => <g key={x}><Tubo d={`M${x + (i ? 30 : -30)},1560 Q${x + (i ? -20 : 20)},1100 ${x},720`} w={64} c="#a8703a" />{[-80, -40, 0, 40, 80].map((r) => <path key={r} d="M0,0 Q-50,-130 0,-270 Q50,-130 0,0 Z" transform={`translate(${x},710) rotate(${r + sw})`} fill="#3aa85a" {...P} />)}</g>)}
      <g transform={`rotate(${sw * 0.5},540,800)`}>
        <Tubo d="M60,960 L220,1110 M1020,960 L860,1110" w={14} c="#f4e0b0" borde={10} />
        <g transform={`translate(540,${960 + Math.sin(f / 5) * 8})`}><path d="M0,-200 C200,-190 250,110 0,220 C-250,110 -200,-190 0,-200 Z" fill="#ff9ab4" {...P} strokeWidth={9} /><path d="M-172,20 Q-80,-10 0,20 T172,16 Q120,140 0,200 Q-120,140 -172,20 Z" fill={PIPI} /><ellipse cx={-80} cy={-120} rx={50} ry={20} fill="#fff" opacity={0.8} transform="rotate(-28,-80,-120)" /><Ojitos y={-30} sep={52} r={34} tipo="feliz" piel="#ff9ab4" /><Boquita y={36} tipo="sonrisa" w={32} /></g>
        <Tubo d="M200,1100 Q540,1360 880,1100" w={110} c="#e8404f" />{[-32, -10, 12, 34].map((dy) => <path key={dy} d="M200,1100 Q540,1360 880,1100" transform={`translate(0,${dy})`} fill="none" stroke={dy > 0 ? '#a01a30' : '#ff9aa0'} strokeWidth={6} strokeDasharray="70 14" />)}
        <Ojitos x={540} y={1214} sep={42} r={28} tipo="normal" piel="#e8404f" /><Boquita x={540} y={1256} tipo="sonrisa" w={26} />
      </g>
    </Playa></Cam></Stage>
  );
};
const P11: React.FC = () => { // el suelo pélvico.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1050} s={ip(f, [0, 50], [1.6, 1.0])}><Pelvis firme={0.8} brilla={lin(f, [4, 14], [0, 1])} ojosH="feliz" bocaH="sonrisa" /></Cam>
    <Callout x={330} y={1120} tx={420} ty={1560} t="Suelo pélvico" s={1.4} o={lin(f, [8, 16], [0, 1])} /><Callout x={930} y={860} tx={820} ty={640} t="Cadera" s={1.2} o={lin(f, [16, 24], [0, 1])} /></Stage>;
};
const P12: React.FC = () => { // Esa hamaca también ayuda a cerrar la salida.
  const f = useCurrentFrame();
  const k = f < 34 ? ip(f, [0, 20], [0.6, 1], L) : 0;
  return <Stage bokeh={false}><Cam cx={540} cy={1130} s={ip(f, [0, 70], [1.4, 1.62])}><Pelvis firme={0.9} abre={ip(f, [22, 34], [k, 0])} brilla={lin(f, [30, 40], [0, 0.8])} ojosV="normal" ojosH={f > 30 ? 'enojo' : 'normal'} bocaH={f > 30 ? 'sonrisa' : 'o'} /></Cam>
    <Callout x={610} y={1060} tx={690} ty={1470} t="Esfínter" s={1.4} o={lin(f, [14, 22], [0, 1])} /><Callout x={530} y={1210} tx={400} ty={1560} t="Uretra" s={1.4} o={lin(f, [22, 30], [0, 1])} />{f > 33 && <Impacto x={540} y={1060} t={(f - 33) / 16} r={260} c="#fff6a0" />}</Stage>;
};
const P13: React.FC = () => { // Cuando ríes,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1000} s={1.25} r={Math.sin(f / 2) * 1.5}><Sala><Barbudo x={540} y={1180 + Math.abs(Math.sin(f / 2.2)) * -22} s={1.1} inclina={Math.sin(f / 2.4) * 8} cabeza={{ boca: 'abierta', cejas: 'arriba', dormido: true }} brazoI={{ e: [-250, 210], m: [-40, 270], mano: 'abierta' }} brazoD={{ e: [250, 210], m: [50, 300], mano: 'abierta' }} /></Sala></Cam></Stage>;
};
const Lineas: React.FC<{ x: number; y: number; c?: string; n?: number }> = ({ x, y, c = '#fff', n = 7 }) => { const f = useCurrentFrame(); const p = (f % 12) / 12; return <g opacity={1 - p * 0.7}>{Array.from({ length: n }).map((_, i) => { const a = -0.7 + (i / (n - 1)) * 1.4; const r0 = 40 + p * 190; return <path key={i} d={`M${x + Math.cos(a) * r0},${y + Math.sin(a) * r0} l${Math.cos(a) * 80},${Math.sin(a) * 80}`} stroke={INK} strokeWidth={22} strokeLinecap="round" />; })}{Array.from({ length: n }).map((_, i) => { const a = -0.7 + (i / (n - 1)) * 1.4; const r0 = 40 + p * 190; return <path key={i} d={`M${x + Math.cos(a) * r0},${y + Math.sin(a) * r0} l${Math.cos(a) * 80},${Math.sin(a) * 80}`} stroke={c} strokeWidth={11} strokeLinecap="round" />; })}</g>; };
const P14: React.FC = () => { // toses,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={560} cy={1000} s={1.2}><CalleNavidad><Pers r={REPARTO.abuelo} x={430} y={1160} s={1.05} inclina={8 + Math.sin(f / 1.8) * 6} mov={rebote(f, 3, 0.5)} cabeza={{ boca: 'abierta', cejas: 'preocupado', dormido: true }} brazoD={{ e: [250, 210], m: [90, 20], mano: 'puño' }} /><Lineas x={600} y={960} /></CalleNavidad></Cam></Stage>;
};
const P15: React.FC = () => { // estornudas
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={560} cy={1000} s={1.2}><Oficina silla={false}><Persona r={REPARTO.leo} x={420} y={1120} s={1.05} inclina={f < 8 ? -14 : 16} mov={susto(f, 8)} cabeza={{ boca: f < 8 ? 'o' : 'abierta', cejas: 'preocupado', dormido: true }} />{f > 7 && <g><Lineas x={600} y={940} c="#9af0ff" n={9} />{[0, 1, 2, 3, 4].map((k) => <Gota key={k} x={640 + (f - 8) * (18 + k * 6)} y={860 + k * 50} s={0.9} />)}</g>}</Oficina></Cam></Stage>;
};
const P16: React.FC = () => { // o saltas,
  const f = useCurrentFrame();
  const m = salto(f, 6, 120, 20);
  return <Stage bokeh={false}><Cam cx={540} cy={1040} s={1.25}><Gimnasio piso={1560}><g transform={`translate(0,${m.dy * 0.9})`}><Piernas x={540} y={1290} s={0.62} c="#2a3a6a" largo={360} /></g><Persona r={REPARTO.deportista} x={540} y={1060} s={0.72} mov={m} cabeza={{ boca: 'grande', cejas: 'arriba' }} {...pose('celebra', f)} /></Gimnasio></Cam></Stage>;
};
const P17: React.FC = () => { // tu barriga aprieta el globo de golpe.
  const f = useCurrentFrame();
  const pr = f < 26 ? ip(f, [0, 18], [0, 0.25]) : 0.72 + 0.28 * Math.sin((f - 26) / 4);
  return <Stage bokeh={false}><Cam cx={540} cy={ip(f, [0, 30], [900, 1020])} s={ip(f, [0, 26, 32], [1.0, 1.08, 1.2])}><Pelvis press={pr} firme={0.6} ojosV={f > 24 ? 'susto' : 'normal'} bocaV={f > 24 ? 'o' : 'plana'} ojosH={f > 24 ? 'susto' : 'normal'} /></Cam>
    {[220, 860].map((x) => <Flechota key={x} x={x} y={700} s={1.1 * pop(f, 6)} c="#ff8a3a" />)}{f > 25 && <Impacto x={540} y={800} t={(f - 25) / 16} r={420} c="#fff6a0" />}<Callout x={330} y={1000} tx={390} ty={1540} t="Más presión" s={1.4} o={lin(f, [28, 36], [0, 1])} /></Stage>;
};
const P18: React.FC = () => { // Si la hamaca está firme, aguanta.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1080} s={ip(f, [0, 64], [1.05, 1.2])}><Pelvis press={0.5 + 0.4 * Math.sin(f / 5)} firme={1} cinta brilla={0.8} ojosV="feliz" bocaV="grande" ojosH="enojo" bocaH="sonrisa" /></Cam>{[200, 880].map((x) => <Flechota key={x} x={x} y={720} s={0.9} c="#ff8a3a" />)}<Palomita x={840} y={1480} s={1.3 * pop(f, 44)} /></Stage>;
};
const P19: React.FC = () => { // Si está floja, la puerta cede…
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={ip(f, [0, 40], [1080, 1200])} s={ip(f, [0, 32, 44], [1.05, 1.15, 1.7])}><Pelvis press={lin(f, [26, 42], [0.1, 1])} firme={ip(f, [0, 20], [0.7, 0])} abre={ip(f, [38, 54], [0, 1])} ojosV={f > 30 ? 'susto' : 'normal'} bocaV="o" ojosH={f > 34 ? 'susto' : 'sueño'} bocaH={f > 34 ? 'o' : 'bostezo'} /></Cam></Stage>;
};
const P20: React.FC = () => { // y se escapan unas gotas.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={ip(f, [0, 50], [1300, 1420])} s={1.35}><Pelvis press={0.8} firme={0} abre={1} gotas ojosV="susto" bocaV="o" ojosH="susto" bocaH="triste" /></Cam></Stage>;
};
const P21: React.FC = () => { // Se afloja con el embarazo,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1010} s={ip(f, [0, 48], [1.02, 1.16])}><Parque><Pers r={{ ...REPARTO.mariana, ropa: 'vestido', color: '#ff8ab0', colorS: '#d8608a', color2: '#ffd23f', manga: 'ninguna' }} x={540} y={1130} s={1} panza={0.95} mov={rebote(f, 0.8, 0.3)} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0, 0.7] }} brazoI={{ e: [-270, 190], m: [-110, 300], mano: 'abierta' }} brazoD={{ e: [270, 190], m: [110, 250], mano: 'abierta' }} /></Parque></Cam></Stage>;
};
const P22: React.FC = () => { // el parto,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1010} s={1.12}><Consultorio><Pers r={{ ...REPARTO.ana, ropa: 'albornoz', color: '#9ad0e8', colorS: '#78b0c8' }} x={540} y={1130} s={1} cabeza={{ boca: 'sonrisa', cejas: 'cansado', mira: [0, 1], parpado: 0.25 }} brazoI={{ e: [-250, 220], m: [-90, 280], mano: 'abierta' }} brazoD={{ e: [250, 230], m: [100, 330], mano: 'abierta' }} brazosDelante={false} /><BebeEnvuelto x={550} y={1330} s={0.9} /></Consultorio></Cam></Stage>;
};
const P23: React.FC = () => { // la menopausia
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1000} s={1.12}><Cocina><Persona r={REPARTO.chela} x={520} y={1120} s={1} cabeza={{ boca: 'abierta', cejas: 'preocupado', sudor: 1, rubor: 1 }} brazoD={{ e: [270, 160], m: [250, -60], mano: 'puño' }} /><g transform={`translate(780,1000) rotate(${Math.sin(f / 1.8) * 24})`}><path d="M0,60 L-120,-90 Q0,-190 120,-90 Z" fill="#ff5aa0" {...P} />{[-70, -30, 10, 50].map((x) => <path key={x} d={`M0,60 L${x + 10},-130`} stroke={INK} strokeWidth={4} />)}</g><Flama x={190} y={1230} s={0.9} /><Flama x={920} y={1290} s={0.7} /></Cocina></Cam></Stage>;
};
const P24: React.FC = () => { // o una tos de años.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1000} s={1.08}><Sala><Pers r={{ ...REPARTO.abuelo, color: '#6a8a5a', colorS: '#4e6a40' }} x={400} y={1160} s={0.98} inclina={7 + Math.sin(f / 1.8) * 6} mov={rebote(f, 3, 0.5)} cabeza={{ boca: 'abierta', cejas: 'preocupado', dormido: true }} brazoD={{ e: [250, 210], m: [90, 20], mano: 'puño' }} /><Lineas x={570} y={970} />{[0, 1, 2, 3, 4].map((k) => { const p = ((f + k * 11) % 55) / 55; return <HojaCal key={k} x={830 + Math.sin(p * 5 + k) * 110} y={560 + p * 900} s={0.62} r={p * 200 * (k % 2 ? 1 : -1)} c={['#e8453a', '#3f7fe0', '#4cba6a'][k % 3]} />; })}</Sala></Cam></Stage>;
};
const P25: React.FC = () => { // Y a los hombres también les pasa,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1000} s={ip(f, [0, 50], [1, 1.12])}><Oficina silla={false}>
    <Persona r={REPARTO.tono} x={860} y={1130} s={0.74} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [-1, 0] }} {...pose('encoge', f)} /><Persona r={REPARTO.beto} x={220} y={1130} s={0.74} cabeza={{ boca: 'culpable', cejas: 'arriba', mira: [1, 0], rubor: 1 }} />
    <Barbudo x={540} y={1130} s={0.9} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [0, 1], sudor: 1 }} brazoD={{ e: [260, 130], m: [240, -40 + Math.sin(f / 4) * 14], mano: 'abierta' }} /></Oficina></Cam></Stage>;
};
const P26: React.FC = () => { // sobre todo después de una cirugía de próstata.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1060} s={ip(f, [0, 80], [1.05, 1.35])}><Pelvis firme={0.55} prostata={ip(f, [0, 10], [0.2, 1])} ojosV="normal" bocaV="plana" ojosH="normal" />
    <g transform={`translate(676,1090) rotate(-24) scale(${pop(f, 30)})`}><rect x={-70} y={-24} width={140} height={48} rx={24} fill="#ffe0b8" {...P} strokeWidth={5} /><rect x={-24} y={-24} width={48} height={48} fill="#fff4e0" stroke={INK} strokeWidth={3} />{[-46, 46].map((x) => <circle key={x} cx={x} r={5} fill="#c89a60" />)}</g></Cam>
    <Callout x={450} y={1190} tx={390} ty={1540} t="Próstata" s={1.5} o={lin(f, [12, 20], [0, 1])} /><Callout x={650} y={850} tx={730} ty={600} t="Vejiga" s={1.3} o={lin(f, [20, 28], [0, 1])} /></Stage>;
};
const P27: React.FC = () => { // La buena noticia: se entrena.
  const f = useCurrentFrame();
  const u = Math.sin(f / 6), y = 940 - u * 70;
  return <Stage bokeh={false}><Cam cx={540} cy={1020} s={ip(f, [0, 34, 44], [1, 1.05, 1.2])}><Gimnasio>
    {[150, 930].map((x) => <Tubo key={x} d={`M${x},1500 L${x},960`} w={40} c="#8a98ac" />)}
    <Tubo d={`M160,1080 Q540,${1420 - u * 90} 920,1080`} w={130} c="#e8303f" />{[-40, -14, 12, 38].map((dy) => <path key={dy} d={`M160,1080 Q540,${1420 - u * 90} 920,1080`} transform={`translate(0,${dy})`} fill="none" stroke={dy > 0 ? '#a01a30' : '#ff9aa0'} strokeWidth={7} strokeDasharray="70 14" />)}
    <g transform={`translate(540,${1250 - u * 45})`}><path d="M-104,-46 Q0,-84 104,-46" stroke={INK} strokeWidth={38} fill="none" /><path d="M-104,-46 Q0,-84 104,-46" stroke="#6ec8ff" strokeWidth={26} fill="none" /><Ojitos y={-2} sep={48} r={32} tipo={u > 0 ? 'enojo' : 'feliz'} piel="#e8303f" /><Boquita y={48} tipo="grande" w={28} /></g>
    {[-1, 1].map((sg) => <Tubo key={sg} d={`M${540 + sg * 190},${1200 - u * 30} Q${540 + sg * 250},1080 ${540 + sg * 180},${y + 20}`} w={34} c="#ff6a78" />)}<Mancuerna x={540} y={y} s={1.9} c="#ffd23f" />
    <Gota x={330} y={1120 + (f % 20) * 5} /><Gota x={760} y={1110 + ((f + 9) % 20) * 5} /></Gimnasio></Cam></Stage>;
};
const P28: React.FC = () => { // Aprieta como si aguantaras un gas,
  const f = useCurrentFrame();
  return (
    <Stage colores={['#6a7a98', '#1a2030']} bokeh={false}><Cam cx={ip(f, [0, 60], [540, 500])} cy={1010} s={ip(f, [0, 60], [1.02, 1.2])}>
      <rect x={-300} y={300} width={1680} height={1300} fill="#a8b4c8" {...P} />{[-40, 250, 540, 830, 1120].map((x) => <rect key={x} x={x - 130} y={360} width={260} height={860} rx={14} fill="#c0cadb" {...P} strokeWidth={5} />)}<rect x={-300} y={1230} width={1680} height={36} rx={10} fill="#d8a84a" {...P} /><rect x={-300} y={1580} width={1680} height={700} fill="#4a3a5a" {...P} /><rect x={440} y={470} width={200} height={90} rx={16} fill="#1a1a24" {...P} /><path d={`M540,${492 + (f % 16)} l34,26 l-68,0 z`} fill="#ff5a3a" />
      <Persona r={REPARTO.kevin} x={860} y={1160} s={0.8} cabeza={{ boca: 'plana', cejas: 'picaro', mira: [-1, 0] }} />
      <Barbudo x={390 + Math.sin(f * 1.7) * 4} y={1140} s={1} cabeza={{ boca: 'dientes', cejas: 'preocupado', sudor: 1, rubor: 1, mira: [1, 0] }} brazoI={{ e: [-250, 210], m: [-130, 350], mano: 'puño' }} brazoD={{ e: [250, 210], m: [130, 350], mano: 'puño' }} />
      <g transform={`translate(${130 + Math.sin(f) * 5},1500)`}><Gas x={0} y={0} s={0.85} /></g></Cam></Stage>
  );
};
const P29: React.FC = () => { // sostén, suelta y repite,
  const f = useCurrentFrame();
  const paso = f < 28 ? 0 : f < 48 ? 1 : 2;
  const fi = paso === 0 ? ip(f, [0, 8], [0.3, 1]) : paso === 1 ? ip(f, [28, 38], [1, 0.2]) : 0.6 + 0.4 * Math.sin((f - 48) / 3);
  return <Stage bokeh={false}><Cam cx={540} cy={1080} s={1.12}><Pelvis firme={fi} cinta brilla={fi > 0.7 ? 0.9 : 0} ojosV="feliz" ojosH={fi > 0.7 ? 'enojo' : 'cerrados'} bocaH={fi > 0.7 ? 'plana' : 'o'} /></Cam>
    {['1', '2', '3'].map((n, i) => <g key={n} transform={`translate(${300 + i * 240},1580) scale(${paso === i ? 1.25 : 0.9})`}><circle r={74} fill={paso === i ? '#a6ff3c' : '#fff7ea'} {...P} strokeWidth={8} /><text y={32} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={92} fill={INK}>{n}</text></g>)}
    {[190, 890].map((x) => <Flechota key={x} x={x} y={1330} r={fi > 0.6 ? 180 : 0} s={0.9} c={fi > 0.6 ? '#a6ff3c' : '#ffd23f'} />)}</Stage>;
};
const P30: React.FC = () => { // todos los días.
  const f = useCurrentFrame();
  return <Stage fondo="verdoso"><Cam cx={540} cy={1040} s={ip(f, [0, 36], [1, 1.08])}><rect x={90} y={520} width={900} height={1060} rx={40} fill="#c87a3a" {...P} strokeWidth={9} /><rect x={120} y={550} width={840} height={1000} rx={26} fill="#f4e0b8" {...P} />
    {Array.from({ length: 12 }).map((_, i) => <HojaCal key={i} x={240 + (i % 4) * 200} y={740 + Math.floor(i / 4) * 300} s={0.72} r={(rnd(i) - 0.5) * 8} c={['#e8453a', '#3f7fe0', '#4cba6a'][Math.floor(i / 4)]}><Palomita x={0} y={0} s={0.8 * pop(f, i * 2)} /></HojaCal>)}</Cam></Stage>;
};
/** 100 personitas; n en verde */
const Cien: React.FC<{ x: number; y: number; n: number; t: number; w?: number }> = ({ x, y, n, t, w = 62 }) => (
  <g>{Array.from({ length: 100 }).map((_, i) => { const on = i < n && t * 100 > i; const cx = x + (i % 10) * w, cy = y + Math.floor(i / 10) * w; return <g key={i} transform={`translate(${cx},${cy}) scale(${on ? 1.06 : 0.92})`}><circle r={25} fill={on ? '#a6ff3c' : '#8a7a9a'} stroke={INK} strokeWidth={5} /><circle cx={-8} cy={-3} r={3.6} fill={INK} /><circle cx={8} cy={-3} r={3.6} fill={INK} /><path d={on ? 'M-9,7 q9,10 18,0' : 'M-8,11 q8,-7 16,0'} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" /></g>; })}</g>
);
const P31: React.FC = () => { // En los estudios,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1000} s={ip(f, [0, 34], [1.02, 1.12])}><Lab3D><Pers r={REPARTO.doctora} x={540} y={1120} s={1} cabeza={{ boca: 'sonrisa', cejas: 'arriba' }} brazoI={{ e: [-250, 200], m: [-90, 250], mano: 'abierta' }} brazoD={{ e: [270, 130], m: [270, -90], mano: 'señala' }} /><g transform="translate(430,1390) rotate(-8)"><rect x={-110} y={-140} width={220} height={290} rx={16} fill="#c87a3a" {...P} /><rect x={-92} y={-112} width={184} height={246} fill="#fff" {...P} strokeWidth={4} />{[0, 1, 2, 3].map((k) => <rect key={k} x={-70} y={-80 + k * 50} width={140 - k * 22} height={18} rx={9} fill={k % 2 ? '#ff8ab0' : '#6ec8ff'} />)}</g></Lab3D></Cam></Stage>;
};
const P32: React.FC = () => { // más de la mitad de las mujeres que entrenaron dijeron que se curaron.
  const f = useCurrentFrame();
  return <LaminaDoc tono="noche"><g transform="translate(540,1000) scale(1.12) translate(-540,-1000)"><Mancuerna x={250} y={620} s={1.1} c="#ffd23f" /><Cifra x={640} y={690} texto="56 %" s={0.95 * pop(f, 14)} /><rect x={215} y={770} width={650} height={660} rx={40} fill="#fff" fillOpacity={0.12} stroke="#fff" strokeOpacity={0.4} strokeWidth={4} /><Cien x={261} y={821} n={56} t={lin(f, [4, 50], [0, 0.6])} /></g><Callout x={420} y={1500} tx={440} ty={1580} t="Con ejercicio" s={1.4} /></LaminaDoc>;
};
const P33: React.FC = () => { // Sin entrenar, solo seis de cada cien.
  const f = useCurrentFrame();
  return <LaminaDoc tono="vino"><g transform="translate(540,1000) scale(1.12) translate(-540,-1000)"><g opacity={0.95}><Mancuerna x={250} y={620} s={1.1} c="#8a8a98" /><Tache x={250} y={620} s={0.8 * pop(f, 6)} /></g><Cifra x={640} y={690} texto="6 %" s={0.95 * pop(f, 34)} /><rect x={215} y={770} width={650} height={660} rx={40} fill="#fff" fillOpacity={0.12} stroke="#fff" strokeOpacity={0.4} strokeWidth={4} /><Cien x={261} y={821} n={6} t={lin(f, [26, 46], [0, 0.07])} /></g><Callout x={420} y={1500} tx={440} ty={1580} t="Sin ejercicio" s={1.4} /></LaminaDoc>;
};
const P34: React.FC = () => { // Dale unos tres meses.
  const f = useCurrentFrame();
  return <Stage fondo="ambar"><Cam cx={540} cy={1020} s={ip(f, [0, 46], [1, 1.07])}>{[0, 1, 2].map((k) => { const s = pop(f, k * 8); const fi = k / 2; const d = `M-100,0 Q0,${120 - fi * 100} 100,0`; return <g key={k} transform={`translate(540,${680 + k * 360}) scale(${s})`}><rect x={-400} y={-150} width={800} height={310} rx={50} fill={['#ffc0a0', '#ffe08a', '#c8f0a0'][k]} {...P} strokeWidth={8} /><HojaCal x={-250} y={0} s={0.9} c={['#e8453a', '#ff9a3c', '#4cba6a'][k]}><text y={34} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={120} fill={INK}>{k + 1}</text></HojaCal><g transform="translate(130,-10) scale(1.5)"><Tubo d={d} w={46} c={mix('#c8708a', '#e8303f', fi)} /><Ojitos y={48 - fi * 44} sep={20} r={13} tipo={k === 2 ? 'feliz' : k ? 'normal' : 'sueño'} piel="#e8303f" /></g></g>; })}</Cam></Stage>;
};
const P35: React.FC = () => { // Si no mejora, si arde o ves sangre,
  const f = useCurrentFrame();
  return <LaminaDoc tono="vino">
    <Tarj x={300} y={740} s={1.05 * pop(f, 0)}><Tubo d="M-110,-20 Q0,130 110,-20" w={50} c="#c8708a" /><Ojitos y={36} sep={28} r={18} tipo="sueño" piel="#c8708a" /><Tache x={120} y={110} s={0.55} /></Tarj>
    <Tarj x={780} y={1040} s={1.05 * pop(f, 28)} c="#ffe8c0"><Flama x={0} y={30} s={1.05} /></Tarj>
    <Tarj x={300} y={1370} s={1.05 * pop(f, 50)} c="#ffe0e4"><Gotita x={0} y={10} s={1.3} c="#e8303a" ojos="susto" boca="o" /></Tarj></LaminaDoc>;
};
const P36: React.FC = () => { // ve al médico.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1000} s={1.06}><Consultorio><Pers r={REPARTO.doctora} x={760} y={1120} s={0.85} cabeza={{ boca: 'sonrisa', mira: [-1, 0] }} {...pose('pulgar', f)} /><Pers r={{ ...SOFI, ropa: 'playera', color: '#8a7ae0', colorS: '#6a5ac0', manga: 'corta' }} x={300} y={1140} s={0.82} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, 0] }} /></Consultorio></Cam></Stage>;
};
const P37: React.FC = () => { // Es muy común,
  const f = useCurrentFrame();
  const g: [Rasgos, number, number][] = [[REPARTO.ana, 180, 980], [REPARTO.chela, 540, 950], [REPARTO.deportista, 900, 980], [REPARTO.mariana, 340, 1240], [REPARTO.abuela, 740, 1240]];
  return <Stage bokeh={false}><Cam cx={540} cy={1020} s={1.02}><Posada>{g.map(([r, x, y], i) => <Persona key={i} r={r} x={x} y={y} s={0.62} mov={salto(f, 4 + i * 3, 60, 14)} cabeza={{ boca: 'grande', cejas: 'arriba' }} brazoD={{ e: [270, -40], m: [230, -300], mano: 'abierta' }} />)}</Posada></Cam></Stage>;
};
const P38: React.FC = () => { // pero no tienes que aguantarte.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1000} s={ip(f, [0, 56], [1.2, 1.02])}><Parque><Pers r={{ ...SOFI, ropa: 'vestido', color: '#ffb03a', colorS: '#e08a1a', color2: '#e8453a', manga: 'ninguna' }} x={540} y={1130} s={1} mov={salto(f, 12, 150)} cabeza={{ boca: 'grande', cejas: 'arriba' }} {...pose('celebra', f)} /></Parque></Cam></Stage>;
};
const Fila: React.FC<{ boca: any; cejas: any; mira?: [number, number]; guino?: boolean }> = ({ boca, cejas, mira = [0, 0], guino = false }) => {
  const f = useCurrentFrame();
  return (
    <g><rect x={-300} y={-200} width={1680} height={1800} fill="#5a8a9a" />{Array.from({ length: 17 }).map((_, i) => <rect key={i} x={-300 + i * 100} y={1000} width={92} height={560} fill="#8ac0cc" stroke="#3a6a7a" strokeWidth={4} />)}<rect x={-300} y={1560} width={1680} height={900} fill="#3a4a6a" {...P} />
      <rect x={620} y={500} width={420} height={1070} rx={18} fill="#e8a04a" {...P} strokeWidth={10} /><rect x={670} y={560} width={320} height={420} rx={14} fill="#d8883a" {...P} /><rect x={670} y={1040} width={320} height={460} rx={14} fill="#d8883a" {...P} /><circle cx={670} cy={1010} r={24} fill="#ffd23f" {...P} />
      <circle cx={830} cy={740} r={104} fill="#fff" {...P} /><path d="M790,680 L870,680 L870,744 L846,810 L810,810 L790,744 Z M776,744 L886,744" fill="#6ec8ff" {...P} />
      <Piernas x={390} y={1270} s={0.85} c={JEANS} cruza={0.85 + 0.15 * Math.sin(f / 3)} largo={360} /><Persona r={SOFI} x={390 + Math.sin(f / 1.8) * 7} y={980} s={0.8} mov={rebote(f, 2, 0.4)} cabeza={{ boca, cejas, mira, sudor: 1, ojoGuino: guino }} brazoI={{ e: [-250, 210], m: [-110, 370], mano: 'puño' }} brazoD={{ e: [250, 210], m: [110, 370], mano: 'puño' }} /></g>
  );
};
const P39: React.FC = () => { // Bueno… eso sí:
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1050} s={ip(f, [0, 48], [0.98, 1.06])}><Fila boca="dientes" cejas="preocupado" mira={[1, 0]} /></Cam></Stage>;
};
const P40: React.FC = () => { // aguántate tantito.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={ip(f, [0, 16], [540, 410])} cy={ip(f, [0, 16], [1050, 960])} s={ip(f, [0, 16, 95], [1.06, 1.6, 1.7])}><Fila boca="grande" cejas="picaro" guino={f > 34 && f < 66} /></Cam><Gotita x={860} y={ip(f, [40, 60], [2100, 1420])} s={1.2} ojos="feliz" boca="grande" /></Stage>;
};

const PLANOS: PlanoDef[] = [
  [0, P1], [92, P2, 'zoom'], [149, P3, 'empuje'], [204, P4, 'barrido'], [267, P5, 'zoom'], [331, P6, 'destello'], [360, P7, 'empuje'], [389, P8, 'barrido'], [449, P9, 'iris'], [531, P10, 'barrido'],
  [612, P11, 'zoom'], [662, P12, 'zoom'], [744, P13, 'destello'], [774, P14, 'barrido'], [795, P15, 'barrido'], [814, P16, 'empuje'], [843, P17, 'zoom'], [915, P18, 'fundido'], [984, P19, 'barrido'], [1057, P20, 'empuje'],
  [1119, P21, 'iris'], [1167, P22, 'barrido'], [1190, P23, 'barrido'], [1215, P24, 'empuje'], [1263, P25, 'fundido'], [1316, P26, 'zoom'], [1405, P27, 'destello'], [1474, P28, 'barrido'], [1538, P29, 'zoom'], [1618, P30, 'empuje'],
  [1654, P31, 'barrido'], [1688, P32, 'zoom'], [1796, P33, 'barrido'], [1878, P34, 'empuje'], [1925, P35, 'fundido'], [2002, P36, 'barrido'], [2033, P37, 'iris'], [2067, P38, 'barrido'], [2127, P39, 'empuje'], [2176, P40, 'zoom'],
];
const CLAVES = ['pipí', 'piso', 'carcajada…', 'ups.', 'globo', 'hamaca', 'pélvico.', 'salida.', 'golpe.', 'firme,', 'floja,', 'gotas.', 'embarazo,', 'parto,', 'hombres', 'próstata.', 'entrena.', 'gas,', 'días.', 'mitad', 'curaron.', 'seis', 'meses.', 'sangre,', 'médico.', 'común,', 'tantito.'];

export const Componente: React.FC = () => (
  <Realce><Caricatura><Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} /></Caricatura></Realce>
);
