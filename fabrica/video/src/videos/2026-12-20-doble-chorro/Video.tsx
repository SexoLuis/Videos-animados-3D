/**
 * ¿Por qué a veces te sale doble chorro al orinar? (2026-12-20, tarea diaria).
 * Protagonista: Memo (en el baño por la mañana). Secundarios: Dr. Ramiro (urólogo) y Don Beto (próstata, en el consultorio).
 * Ciencia: la salida de la uretra (meato) es una ranura; residuo seco (semen o moco) pega los bordes y divide el chorro
 * (Cleveland Clinic: adherencia temporal = causa más común). Se arregla solo; si es diario, débil, arde o hay sangre:
 * urólogo (próstata crecida, estrechez uretral). Nada explícito: el meato se muestra como lámina esquemática.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, rnd, INK, SW, Video, PlanoDef, Zzz } from '../../lib/base';
import { Persona, CabezaPersona, REPARTO, Realce, Rasgos, pose, susto, rebote, salto } from '../../lib/Reparto';
import { Consultorio } from '../../lib/Invierno';
import { Bano, Parque } from '../../lib/Escenas2';
import { Recamara, Reloj } from '../../lib/Escenarios';
import { CalendarioPared } from '../../lib/Lugares';
import { Cifra, Corazones, BurbujaSueno, Cobija } from '../../lib/Utileria';
import { Ojitos, Boquita } from '../../lib/Cuerpo';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { Palomita } from '../../lib/Cancer';
import { LaminaDoc, Escala } from '../../lib/Anatomia';
import tiempos from './tiempos.json';

export const TOTAL = 1868;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const MEMO: Rasgos = { ...REPARTO.memo, lentes: false };
const MEMO_PIJ: Rasgos = { ...MEMO, ropa: 'playera', color: '#6ec8ff', colorS: '#4aa4e0' };
const RAM: Rasgos = REPARTO.ramiro;
const BETO: Rasgos = REPARTO.beto;
const ORINA = '#ffe36a';

// =============== utilería ===============
/** Chorro: path con contorno; t = cuánto se ha dibujado (0-1) */
const Chorro: React.FC<{ d: string; w?: number; t?: number; o?: number }> = ({ d, w = 22, t = 1, o = 1 }) => {
  const f = useCurrentFrame();
  const da = t < 1 ? { pathLength: 1, strokeDasharray: `${t} 2` } : {};
  return (
    <g opacity={o}>
      <path d={d} fill="none" stroke={INK} strokeWidth={w + 10} strokeLinecap="round" {...da} />
      <path d={d} fill="none" stroke={ORINA} strokeWidth={w} strokeLinecap="round" {...da} />
      {t >= 1 && <path d={d} fill="none" stroke="#fff" strokeWidth={w * 0.3} strokeLinecap="round" strokeDasharray="26 46" strokeDashoffset={-f * 12} opacity={0.75} />}
    </g>
  );
};

/** Salpicaduras alrededor de un punto */
const Salpica: React.FC<{ x: number; y: number; s?: number; n?: number; c?: string }> = ({ x, y, s = 1, n = 7, c = ORINA }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const p = ((f / 9 + i / n) % 1);
        const a = -Math.PI * (0.15 + 0.7 * rnd(i * 3));
        const r = 30 + p * 110 * s;
        return <circle key={i} cx={x + Math.cos(a) * r} cy={y + Math.sin(a) * r + p * p * 60} r={(10 - p * 6) * s} fill={c} stroke={INK} strokeWidth={3} opacity={1 - p} />;
      })}
    </g>
  );
};

/** Inodoro grande con diana opcional en el agua */
const Inodoro: React.FC<{ x: number; y: number; s?: number; diana?: number; cara?: boolean; ojos?: 'normal' | 'susto' | 'feliz' }> = ({ x, y, s = 1, diana = 0, cara = false, ojos = 'normal' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={168} rx={120} ry={18} fill="#000" opacity={0.3} />
    <rect x={-100} y={-250} width={200} height={170} rx={22} fill="#f4f6f8" {...P} />
    <rect x={-84} y={-236} width={30} height={140} rx={12} fill="#fff" opacity={0.7} />
    <rect x={-44} y={-272} width={88} height={26} rx={8} fill="#c8ccd8" {...P} strokeWidth={4} />
    <rect x={60} y={-220} width={50} height={16} rx={6} fill="#c8ccd8" {...P} strokeWidth={4} />
    <path d="M-140,-80 L140,-80 Q140,40 44,72 L54,160 L-54,160 L-44,72 Q-140,40 -140,-80 Z" fill="#f4f6f8" {...P} />
    <path d="M-120,-60 Q-110,20 -50,50" fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.8} />
    <path d="M110,-50 Q100,30 40,60" fill="none" stroke="#c8d4de" strokeWidth={14} strokeLinecap="round" />
    <ellipse cx={0} cy={-80} rx={140} ry={34} fill="#dfe6ee" {...P} strokeWidth={5} />
    <ellipse cx={0} cy={-78} rx={100} ry={20} fill="#7ac8e8" />
    {diana > 0 && <g opacity={diana} transform="translate(0,-78) scale(1,0.2)">
      {[90, 64, 38, 14].map((r, i) => <circle key={r} r={r} fill={i % 2 ? '#fff' : '#e8323c'} stroke={INK} strokeWidth={6} />)}
    </g>}
    {cara && <g transform="translate(0,-170)"><Ojitos sep={34} r={16} tipo={ojos} piel="#f4f6f8" /><Boquita y={40} tipo={ojos === 'susto' ? 'o' : 'sonrisa'} w={14} /></g>}
  </g>
);

/** Pantufla con pierna de pijama */
const Pie: React.FC<{ x: number; y: number; s?: number; moja?: number }> = ({ x, y, s = 1, moja = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-60} y={-420} width={120} height={380} rx={20} fill="#3f6fae" {...P} />
    {[-300, -200, -100].map((yy) => <line key={yy} x1={-60} x2={60} y1={yy} y2={yy} stroke="#ffd23f" strokeWidth={8} opacity={0.6} />)}
    <rect x={-44} y={-60} width={88} height={40} fill="#f1b38a" {...P} strokeWidth={5} />
    <path d="M-80,-30 Q-90,40 0,44 L150,44 Q200,40 190,0 Q170,-40 60,-40 L-60,-40 Q-80,-40 -80,-30 Z" fill="#ed5446" {...P} />
    <path d="M40,-38 Q120,-60 170,-10" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.6} />
    <ellipse cx={110} cy={-10} rx={34} ry={20} fill="#ff8a7a" {...P} strokeWidth={4} />
    {moja > 0 && <g opacity={moja}><ellipse cx={60} cy={52} rx={170} ry={22} fill={ORINA} opacity={0.75} stroke={INK} strokeWidth={4} />
      <ellipse cx={80} cy={-20} rx={60} ry={30} fill={ORINA} opacity={0.6} /></g>}
  </g>
);

/** Baño con piso y portarrollos */
const BanoMemo: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <Bano lavaboY={2200} vapor={false}>
    <rect x={-400} y={1480} width={1880} height={900} fill="#c8b48a" {...P} />
    {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={-400 + i * 180} y1={1480} x2={-600 + i * 240} y2={2300} stroke="#a8946a" strokeWidth={6} />)}
    <line x1={-400} y1={1640} x2={1480} y2={1640} stroke="#a8946a" strokeWidth={6} />
    <g transform="translate(980,1180)"><rect x={-10} y={-60} width={20} height={70} fill="#c8ccd8" {...P} strokeWidth={4} /><rect x={-60} y={-20} width={120} height={70} rx={30} fill="#fff" {...P} strokeWidth={5} /></g>
    {children}
  </Bano>
);

/** Toma del inodoro con dos chorros (los chorros vienen de fuera de cuadro, desde la izquierda) */
const TomaInodoro: React.FC<{ t1: number; t2: number; diana?: number; ojos?: 'normal' | 'susto' | 'feliz'; uno?: boolean; moja?: number }> = ({ t1, t2, diana = 0, ojos = 'normal', uno = false, moja = 0 }) => {
  const d1 = uno ? 'M-60,640 Q420,560 600,1150' : 'M-60,640 Q430,560 560,1150';
  return (
    <BanoMemo>
      <Inodoro x={600} y={1320} s={1.5} diana={diana} cara ojos={ojos} />
      <Pie x={250} y={1640} s={0.9} moja={moja} />
      {t1 > 0 && <Chorro d={d1} t={t1} />}
      {!uno && t2 > 0 && <Chorro d="M-60,640 Q200,640 300,1580" t={t2} w={16} />}
      {t1 >= 1 && <Salpica x={uno ? 600 : 560} y={1150} s={0.8} />}
      {!uno && t2 >= 1 && <Salpica x={300} y={1580} s={1.1} />}
    </BanoMemo>
  );
};

/** Puerta caricatura con chicle/pegamento entre la hoja y el marco: pega 0-1, abre 0-1 */
const PuertaPegada: React.FC<{ x: number; y: number; s?: number; pega: number; abre?: number; jala?: number }> = ({ x, y, s = 1, pega, abre = 0, jala = 0 }) => {
  const f = useCurrentFrame();
  const tir = jala * (8 + Math.sin(f / 2) * 8);
  const w = 360 * (1 - abre * 0.7);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={0} cy={420} rx={300} ry={30} fill="#000" opacity={0.3} />
      <rect x={-230} y={-440} width={460} height={860} rx={14} fill="#7a4e32" {...P} />
      <rect x={-200} y={-410} width={400} height={830} fill="#1a1020" />
      {abre > 0.3 && <rect x={-200} y={-410} width={400} height={830} fill="#ffcf4a" opacity={abre * 0.8} />}
      <g transform={`translate(-200,0)`}>
        <path d={`M0,-410 L${w + tir},-${410 - abre * 40} L${w + tir},${420 - abre * 40} L0,420 Z`} fill="#c07a4a" {...P} />
        <rect x={30} y={-370} width={(w + tir) * 0.78} height={300} rx={10} fill="none" stroke="#8a5030" strokeWidth={8} />
        <rect x={30} y={-30} width={(w + tir) * 0.78} height={400} rx={10} fill="none" stroke="#8a5030" strokeWidth={8} />
        <circle cx={w + tir - 50} cy={20} r={20} fill="#ffd23f" {...P} strokeWidth={4} />
        <g transform={`translate(${(w + tir) / 2},-200)`}><Ojitos sep={50} r={26} tipo={pega > 0.5 ? 'enojo' : 'feliz'} piel="#c07a4a" /><Boquita y={60} tipo={pega > 0.5 ? 'plana' : 'grande'} w={20} /></g>
      </g>
      {/* hilos de pegamento entre la hoja y el marco */}
      {pega > 0 && [-300, -120, 60, 240].map((yy, i) => {
        const x0 = -200 + w + tir, x1 = 200;
        const mid = (x0 + x1) / 2;
        return <g key={i} opacity={pega}>
          <path d={`M${x0 - 10},${yy - 30} Q${mid},${yy + 10 + Math.sin(f / 4 + i) * 8} ${x1 + 10},${yy - 30} L${x1 + 10},${yy + 30} Q${mid},${yy + 20} ${x0 - 10},${yy + 30} Z`} fill="#f59ac0" {...P} strokeWidth={5} />
          <ellipse cx={mid} cy={yy} rx={14} ry={8} fill="#fff" opacity={0.5} />
        </g>;
      })}
    </g>
  );
};

/** Corte esquemático de lado: vejiga → uretra → salida (dos bordes). Sin anatomía externa. */
const TuboLado: React.FC<{ flujo?: number; pegote?: number; split?: number; presion?: number; prostata?: number; estrecha?: number; caras?: boolean; corcho?: number; agua?: number }> =
  ({ flujo = 1, pegote = 0, split = 0, presion = 0, prostata = 0, estrecha = 0, caras = true, corcho = -1, agua = 0 }) => {
  const f = useCurrentFrame();
  const y = 1060;
  const r = 70; // radio del tubo
  const ap = 1 - estrecha * 0.75;
  const anchoLuz = 38 * ap;
  const abreBorde = 34 * (1 - pegote * 0.85);
  return (
    <g>
      <defs>
        <linearGradient id="dcTubo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffc0b8" /><stop offset="0.45" stopColor="#f4a8a0" /><stop offset="1" stopColor="#c87470" /></linearGradient>
        <radialGradient id="dcVej" cx="40%" cy="35%" r="70%"><stop offset="0" stopColor="#ffd0c8" /><stop offset="1" stopColor="#d87878" /></radialGradient>
      </defs>
      {/* vejiga */}
      <ellipse cx={170} cy={y + 30} rx={190} ry={40} fill="#000" opacity={0.25} />
      <path d={`M-40,${y - 230} Q170,${y - 330} 300,${y - 130} Q340,${y - 40} 300,${y + 30} Q170,${y + 120} -40,${y + 60} Z`} fill="url(#dcVej)" {...P} />
      <path d={`M-30,${y - 120 + Math.sin(f / 6) * 6} Q130,${y - 150} 300,${y - 110} Q330,${y - 30} 300,${y + 28} Q170,${y + 112} -36,${y + 54} Z`} fill={ORINA} opacity={0.85} />
      <path d={`M40,${y - 220} q80,-40 160,-10`} fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.6} />
      {caras && <g transform={`translate(150,${y - 90})`}><Ojitos sep={44} r={22} tipo={presion > 0.5 ? 'enojo' : 'normal'} piel="#f4b0a8" /><Boquita y={46} tipo={presion > 0.5 ? 'grande' : 'sonrisa'} w={16} /></g>}
      {/* tubo (uretra) */}
      <path d={`M290,${y - r} L860,${y - r} L860,${y + r} L290,${y + r} Z`} fill="url(#dcTubo)" {...P} />
      {/* luz del tubo con orina */}
      <path d={`M300,${y - 38} L560,${y - 38} Q600,${y - anchoLuz} 640,${y - anchoLuz} Q680,${y - 38} 720,${y - 38} L840,${y - 38} L840,${y + 38} L720,${y + 38} Q680,${y + anchoLuz} 640,${y + anchoLuz} Q600,${y + 38} 560,${y + 38} L300,${y + 38} Z`}
        fill={flujo > 0 ? ORINA : '#8a3a44'} {...P} strokeWidth={4} />
      {flujo > 0 && Array.from({ length: 6 }).map((_, i) => {
        const p = ((f * (0.03 + presion * 0.03) + i / 6) % 1);
        return <path key={i} d={`M${310 + p * 500},${y} l26,0 m-10,-10 l10,10 l-10,10`} fill="none" stroke="#c89a10" strokeWidth={6} strokeLinecap="round" opacity={0.8} />;
      })}
      {/* próstata que abraza el tubo cerca de la vejiga */}
      {prostata > 0 && <g transform={`translate(400,${y})`}>
        {[-1, 1].map((sg) => <ellipse key={sg} cx={0} cy={sg * (r + 30 + prostata * 40)} rx={90 + prostata * 50} ry={44 + prostata * 40} fill="#c8a0e0" {...P} />)}
        <g transform={`translate(0,${-(r + 30 + prostata * 40)})`}><Ojitos sep={30} r={15} tipo={prostata > 0.6 ? 'susto' : 'normal'} piel="#c8a0e0" /></g>
      </g>}
      {/* estrechez (cicatriz) */}
      {estrecha > 0 && [-1, 1].map((sg) => <path key={sg} d={`M600,${y + sg * r} Q640,${y + sg * (anchoLuz + 4)} 680,${y + sg * r}`} fill="#b86068" {...P} strokeWidth={5} />)}
      {/* salida: dos bordes */}
      {[-1, 1].map((sg) => (
        <g key={sg} transform={`translate(880,${y + sg * (abreBorde + 34)})`}>
          <ellipse rx={46} ry={40} fill="#f4a8a0" {...P} />
          <ellipse cx={-10} cy={sg * -6 - 10} rx={16} ry={8} fill="#fff" opacity={0.5} />
          {caras && <g transform="scale(0.5)"><Ojitos sep={30} r={16} tipo={pegote > 0.5 ? 'enojo' : 'feliz'} piel="#f4a8a0" /></g>}
        </g>
      ))}
      {/* pegote */}
      {pegote > 0 && corcho < 0 && <g transform={`translate(906,${y})`}><ellipse rx={30 + pegote * 14} ry={22 + pegote * 26} fill="#f2e2b0" {...P} strokeWidth={5} />
        <circle cx={-8} cy={-8} r={6} fill="#fff" opacity={0.6} /></g>}
      {corcho >= 0 && <g transform={`translate(${906 + corcho * 400},${y - corcho * 500 + corcho * corcho * 300}) rotate(${corcho * 540})`}><ellipse rx={40} ry={44} fill="#f2e2b0" {...P} strokeWidth={5} />
        <g transform="scale(0.45)"><Ojitos sep={30} r={16} tipo="susto" piel="#f2e2b0" /></g></g>}
      {/* chorros de salida */}
      {flujo > 0 && split > 0 && <>
        <Chorro d={`M930,${y - 30} Q1040,${y - 120 - split * 60} 1160,${y - 260 * split}`} w={14} />
        <Chorro d={`M930,${y + 30} Q1040,${y + 120 + split * 60} 1160,${y + 260 * split}`} w={14} />
      </>}
      {flujo > 0 && split === 0 && corcho !== 0 && <Chorro d={`M930,${y} L1180,${y}`} w={estrecha > 0.5 ? 8 : 26} />}
      {/* agua que enjuaga */}
      {agua > 0 && Array.from({ length: 8 }).map((_, i) => {
        const p = ((f / 14 + i / 8) % 1);
        return <path key={i} transform={`translate(${880 + (rnd(i) - 0.5) * 120},${y - 360 + p * 420})`} d="M0,-26 C14,-6 20,6 20,14 A20,20 0 0 1 -20,14 C-20,6 -14,-6 0,-26 Z" fill="#6ec8ff" stroke={INK} strokeWidth={4} opacity={agua * (1 - p * 0.6)} />;
      })}
    </g>
  );
};

/** Salida vista de frente: extremo de un tubo (cilindro) con una ranura horizontal de dos bordes; pega = residuo que los une */
const MeatoFrente: React.FC<{ x: number; y: number; s?: number; pega?: number; seca?: number; abre?: number; caras?: boolean; ojos?: 'feliz' | 'enojo' | 'susto' | 'normal' }> = ({ x, y, s = 1, pega = 0, seca = 0, abre = 0.4, caras = true, ojos }) => {
  const f = useCurrentFrame();
  const sep = 10 + abre * 34;
  const oj = ojos ?? (pega > 0.5 ? 'enojo' : 'feliz');
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <defs>
        <linearGradient id="dcCil" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#c87470" /><stop offset="0.4" stopColor="#f4a8a0" /><stop offset="1" stopColor="#b86068" /></linearGradient>
        <radialGradient id="dcCara" cx="40%" cy="35%" r="70%"><stop offset="0" stopColor="#ffd8d0" /><stop offset="1" stopColor="#e89088" /></radialGradient>
      </defs>
      <ellipse cx={30} cy={420} rx={300} ry={40} fill="#000" opacity={0.3} />
      {/* cuerpo del tubo que se aleja hacia abajo */}
      <path d="M-280,0 L-250,380 Q0,440 250,380 L280,0 Z" fill="url(#dcCil)" {...P} strokeWidth={8} />
      {[-150, 0, 150].map((dx) => <path key={dx} d={`M${dx},120 Q${dx * 1.05},250 ${dx * 0.95},400`} fill="none" stroke="#a85058" strokeWidth={5} opacity={0.4} />)}
      {/* cara frontal (elipse) */}
      <ellipse cx={0} cy={0} rx={290} ry={170} fill="url(#dcCara)" {...P} strokeWidth={8} />
      <ellipse cx={0} cy={0} rx={250} ry={140} fill="none" stroke="#fff" strokeOpacity={0.35} strokeWidth={8} />
      <ellipse cx={-120} cy={-90} rx={70} ry={22} fill="#fff" opacity={0.4} />
      {/* ranura horizontal (como la de una alcancía) */}
      <rect x={-170} y={-sep / 2} width={340} height={sep} rx={sep / 2} fill="#5a1a26" {...P} strokeWidth={5} />
      {[-1, 1].map((sg) => (
        <g key={sg}>
          <rect x={-190} y={sg < 0 ? -sep / 2 - 34 : sep / 2} width={380} height={34} rx={17} fill="#f0928a" {...P} strokeWidth={5} />
          {caras && <g transform={`translate(0,${sg * (sep / 2 + 90)}) scale(0.8)`}><Ojitos sep={34} r={18} tipo={oj} piel="#f8b8b0" /><Boquita y={40} tipo={oj === 'enojo' ? 'plana' : oj === 'susto' ? 'o' : 'sonrisa'} w={14} /></g>}
        </g>
      ))}
      {/* residuo: gotitas que se secan y forman costra a lo largo de la ranura */}
      {pega > 0 && [-120, -40, 40, 120].map((xx, i) => (
        <g key={i} opacity={Math.min(1, pega * 1.6)}>
          <ellipse cx={xx} cy={0} rx={22 + pega * 10} ry={16 + pega * 22} fill={seca > 0.5 ? '#e8c878' : '#f4f1ea'} {...P} strokeWidth={4} />
          <ellipse cx={xx - 6} cy={-8} rx={6} ry={4} fill="#fff" opacity={0.7 - seca * 0.5} />
          {seca > 0.4 && <path d={`M${xx - 12},4 l8,-8 l8,8 l8,-8`} fill="none" stroke="#a88838" strokeWidth={3} />}
        </g>
      ))}
      {seca > 0 && seca < 1 && [0, 1, 2].map((k) => <path key={k} d={`M${-60 + k * 60},${-200 - ((f * 3 + k * 20) % 60)} q10,-20 0,-40`} fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.5} />)}
    </g>
  );
};

/** Silueta translúcida con riñones, uréteres, vejiga y uretra (con short; sin genitales) */
const SiluetaVias: React.FC<{ brilla?: number; p?: number }> = ({ brilla = 0, p = -1 }) => {
  const f = useCurrentFrame();
  const cuerpo = 'M540,250 C640,250 660,330 650,390 C645,430 620,450 610,470 L720,500 Q780,520 790,590 L810,900 Q815,930 790,935 L750,930 L730,760 L720,1000 L730,1700 L600,1700 L560,1180 L520,1180 L480,1700 L350,1700 L360,1000 L350,760 L330,930 L290,935 Q265,930 270,900 L290,590 Q300,520 360,500 L470,470 C460,450 435,430 430,390 C420,330 440,250 540,250 Z';
  return (
    <g>
      <defs>
        <linearGradient id="dcPiel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#bfe3f5" stopOpacity={0.55} /><stop offset="0.5" stopColor="#e8f6ff" stopOpacity={0.75} /><stop offset="1" stopColor="#9fcbe4" stopOpacity={0.55} /></linearGradient>
      </defs>
      <ellipse cx={540} cy={1712} rx={220} ry={26} fill="#000" opacity={0.3} />
      <path d={cuerpo} fill="url(#dcPiel)" {...P} />
      {/* riñones */}
      {[-1, 1].map((sg) => <g key={sg} transform={`translate(${540 + sg * 95},760) scale(${sg},1)`}>
        <path d="M0,-70 C60,-80 70,0 50,50 C30,90 -20,80 -20,40 C-10,20 -10,-10 -20,-30 C-30,-60 -10,-68 0,-70 Z" fill="#c8505a" {...P} strokeWidth={5} />
      </g>)}
      {/* uréteres */}
      {[-1, 1].map((sg) => <path key={sg} d={`M${540 + sg * 80},800 Q${540 + sg * 70},900 ${540 + sg * 40},1010`} fill="none" stroke="#e8a040" strokeWidth={12} strokeLinecap="round" />)}
      {/* vejiga */}
      <ellipse cx={540} cy={1040} rx={80} ry={60} fill={ORINA} {...P} strokeWidth={5} />
      <g transform="translate(540,1040) scale(0.6)"><Ojitos sep={34} r={16} tipo="feliz" piel={ORINA} /></g>
      {/* uretra (baja hacia el short) */}
      <path d="M540,1100 L540,1175" stroke="#e8a040" strokeWidth={14} strokeLinecap="round" />
      {/* short encima */}
      <path d="M352,1040 L728,1040 L736,1230 L560,1230 L548,1190 L532,1190 L520,1230 L344,1230 Z" fill="#3f6fae" {...P} opacity={0.92} />
      <rect x={352} y={1040} width={376} height={26} fill="#2a4a80" {...P} strokeWidth={4} />
      {brilla > 0 && <g opacity={brilla}><circle cx={540} cy={1172} r={40 + Math.sin(f / 3) * 8} fill="#fff6a0" opacity={0.6} /><circle cx={540} cy={1172} r={14} fill="#fff" stroke={INK} strokeWidth={4} /></g>}
      {p >= 0 && <circle cx={540 + (p < 0.5 ? 95 * (1 - p * 2) : 0)} cy={p < 0.5 ? 760 + p * 2 * 260 : 1020 + (p - 0.5) * 2 * 150} r={14} fill={ORINA} stroke={INK} strokeWidth={4} />}
    </g>
  );
};

/** Manguera de jardín: modo 'redonda' (un chorro) o 'pulgar' (abanico de dos chorros) */
const Manguera: React.FC<{ x: number; y: number; s?: number; modo: 'redonda' | 'pulgar'; t?: number; cara?: boolean }> = ({ x, y, s = 1, modo, t = 1, cara = true }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-600,180 Q-400,260 -260,120 Q-150,20 0,0" fill="none" stroke={INK} strokeWidth={60} strokeLinecap="round" />
    <path d="M-600,180 Q-400,260 -260,120 Q-150,20 0,0" fill="none" stroke="#4ccf6a" strokeWidth={46} strokeLinecap="round" />
    <path d="M-560,170 Q-420,220 -300,120" fill="none" stroke="#a8f0b0" strokeWidth={10} strokeLinecap="round" opacity={0.6} />
    <rect x={-20} y={-36} width={90} height={72} rx={14} fill="#ffd23f" {...P} />
    <circle cx={70} cy={0} r={30} fill="#f4c040" {...P} strokeWidth={5} />
    <circle cx={74} cy={0} r={16} fill="#3a2a10" />
    {cara && <g transform="translate(-180,60) scale(0.8)"><Ojitos sep={30} r={16} tipo={modo === 'pulgar' ? 'susto' : 'feliz'} piel="#4ccf6a" /></g>}
    {modo === 'redonda' && <path d={`M90,0 Q${90 + 260 * t},-20 ${90 + 420 * t},${80 * t}`} fill="none" stroke="#6ec8ff" strokeWidth={30} strokeLinecap="round" />}
    {modo === 'pulgar' && <>
      <path d={`M90,-6 Q240,-160 ${420},-300`} fill="none" stroke="#6ec8ff" strokeWidth={18} strokeLinecap="round" />
      <path d={`M90,6 Q260,120 ${440},300`} fill="none" stroke="#6ec8ff" strokeWidth={18} strokeLinecap="round" />
      {/* pulgar */}
      <g transform="translate(70,-10)"><ellipse rx={36} ry={52} fill="#f4d0b0" {...P} /><ellipse cx={4} cy={-24} rx={20} ry={16} fill="#fff" opacity={0.6} stroke={INK} strokeWidth={3} /></g>
    </>}
  </g>
);

/** Sobre con barra de pegamento: cierra 0-1 */
const Sobre: React.FC<{ x: number; y: number; s?: number; cierra: number }> = ({ x, y, s = 1, cierra }) => {
  const f = useCurrentFrame();
  const solapa = -170 + cierra * 340; // de abierta (arriba) a cerrada (abajo)
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={0} cy={260} rx={320} ry={24} fill="#000" opacity={0.3} />
      <rect x={-300} y={-200} width={600} height={400} rx={18} fill="#f4ecd8" {...P} />
      <path d="M-300,200 L0,10 L300,200" fill="none" stroke="#c8bca0" strokeWidth={8} />
      <path d={`M-300,-200 L0,${solapa} L300,-200 Z`} fill="#e8dcc0" {...P} />
      {cierra < 0.9 && <path d={`M-200,-190 L200,-190`} stroke="#bfe6ff" strokeWidth={22} strokeLinecap="round" opacity={0.9} />}
      <g transform={`translate(${-120 + ((f * 8) % 240)},-240) rotate(30)`}>
        <rect x={-30} y={-130} width={60} height={160} rx={12} fill="#7a5ae0" {...P} />
        <rect x={-26} y={20} width={52} height={30} rx={8} fill="#fff" {...P} strokeWidth={4} />
      </g>
      <g transform="translate(0,90)"><Ojitos sep={50} r={22} tipo={cierra > 0.8 ? 'cerrados' : 'normal'} piel="#f4ecd8" /></g>
    </g>
  );
};

/** Tarjeta de señal de alarma */
const Tarjeta: React.FC<{ x: number; y: number; s: number; c?: string; children: React.ReactNode }> = ({ x, y, s, c = '#fff7ea', children }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-170} y={-170} width={340} height={340} rx={44} fill={c} {...P} strokeWidth={8} />
    <rect x={-150} y={-152} width={300} height={24} rx={12} fill="#fff" opacity={0.6} />
    {children}
  </g>
);

// =============== planos ===============
const P1: React.FC = () => { // ¿Por qué a veces te sale doble…
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 48], [980, 940])} s={ip(f, [0, 48], [1.0, 1.08])}>
        <BanoMemo>
          <Persona r={MEMO_PIJ} x={540} y={1150} s={1.15} cabeza={{ boca: 'bostezo', cejas: 'cansado', parpado: 0.55, mira: [0, 0.6] }} {...pose('encoge', f)} />
        </BanoMemo>
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // …chorro al orinar? (zoom extremo a la taza: dos chorros)
  const f = useCurrentFrame();
  const z = ip(f, [0, 14], [0.7, 1.0]);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={ip(f, [0, 14], [540, 520])} cy={ip(f, [0, 14], [900, 1150])} s={z}>
        <TomaInodoro t1={lin(f, [4, 14], [0, 1])} t2={lin(f, [10, 20], [0, 1])} ojos={f > 18 ? 'susto' : 'normal'} moja={lin(f, [20, 30], [0, 1])} />
      </Cam>
      {f > 16 && <Impacto x={300} y={1300} t={(f - 16) / 14} r={200} />}
    </Stage>
  );
};

const P3: React.FC = () => { // Casi siempre es una puerta pegada.
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="vino">
      <Cam cx={540} cy={1080} s={ip(f, [0, 67], [0.95, 1.08])}>
        <PuertaPegada x={540} y={1080} s={1.0 * pop(f, 0)} pega={1} jala={lin(f, [20, 30], [0, 1])} />
      </Cam>
      <Callout x={720} y={980} tx={760} ty={600} t="Pegamento" o={lin(f, [26, 36], [0, 1])} s={1.1} />
    </LaminaDoc>
  );
};

const P4: React.FC = () => { // Pasa sobre todo en las mañanas
  const f = useCurrentFrame();
  const suena = f < 30;
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1000} s={ip(f, [0, 53], [1.0, 1.1])}>
        <Recamara hora={0.2}>
          <ellipse cx={540} cy={900} rx={300} ry={70} fill="#f4f1ea" {...P} />
          <Persona r={MEMO_PIJ} x={540} y={1020} s={0.85} mov={f > 26 ? susto(f, 26) : undefined}
            cabeza={f < 26 ? { dormido: true, boca: 'bostezo' } : { boca: 'bostezo', cejas: 'cansado', parpado: 0.5 }} {...pose(f < 26 ? 'reposo' : 'celebra', f)} />
          <Cobija y={1260} c="#3f6fae" />
        </Recamara>
        <g transform={`translate(880,1000) rotate(${suena ? Math.sin(f * 2) * 10 : 0})`}><Reloj x={0} y={0} r={80} hora={7} ojos={suena ? 'feliz' : 'normal'} /></g>
      </Cam>
      {suena && [0, 1].map((k) => <path key={k} d={`M${960 + k * 40},${880 - k * 30} q20,20 0,40`} fill="none" stroke="#ffd23f" strokeWidth={8} strokeLinecap="round" />)}
    </Stage>
  );
};

const P5: React.FC = () => { // o después de la intimidad:
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1000} s={ip(f, [0, 51], [1.0, 1.06])}>
        <Recamara hora={2} tono={0.6}>
          <ellipse cx={420} cy={900} rx={200} ry={60} fill="#f4f1ea" {...P} />
          <ellipse cx={680} cy={900} rx={200} ry={60} fill="#f4f1ea" {...P} />
          <Cobija y={1080} c="#c0306a" />
        </Recamara>
      </Cam>
      <Corazones x={540} y={760} n={6} />
      <rect width={1080} height={1920} fill="#2a0a20" opacity={0.25} />
    </Stage>
  );
};

const P6: React.FC = () => { // apuntas al centro…
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={600} cy={ip(f, [0, 42], [1150, 1200])} s={ip(f, [0, 42], [1.3, 1.6])}>
        <TomaInodoro t1={0} t2={0} diana={1} />
      </Cam>
      {/* mira de francotirador */}
      <g transform={`translate(${540 + Math.sin(f / 5) * 40},${1040 + Math.cos(f / 6) * 24})`} opacity={lin(f, [2, 10], [0, 1])}>
        <circle r={110} fill="none" stroke="#e8323c" strokeWidth={10} />
        <path d="M-150,0 L-60,0 M60,0 L150,0 M0,-150 L0,-60 M0,60 L0,150" stroke="#e8323c" strokeWidth={10} strokeLinecap="round" />
      </g>
      <g transform="translate(860,640) scale(0.55)"><CabezaPersona r={MEMO_PIJ} boca="plana" cejas="enojo" mira={[-0.6, 0.8]} /></g>
    </Stage>
  );
};

const P7: React.FC = () => { // y sale un chorro hacia la taza
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={560} cy={1120} s={1.05}>
        <TomaInodoro t1={lin(f, [0, 12], [0, 1])} t2={0} diana={1} ojos="feliz" />
      </Cam>
      {f > 12 && <Palomita x={860} y={700} s={pop(f, 12) * 0.8} />}
    </Stage>
  );
};

const P8: React.FC = () => { // y otro directo a tu pie.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={ip(f, [0, 30], [560, 360])} cy={ip(f, [0, 30], [1120, 1420])} s={ip(f, [0, 30], [1.05, 1.5])}>
        <TomaInodoro t1={1} t2={lin(f, [0, 14], [0, 1])} diana={1} ojos="susto" moja={lin(f, [14, 26], [0, 1])} />
      </Cam>
      {f > 14 && <Impacto x={540} y={1200} t={(f - 14) / 14} r={220} />}
      {f > 26 && <g transform={`translate(800,680) scale(${0.6 * pop(f, 26)})`}><CabezaPersona r={MEMO_PIJ} boca="o" cejas="arriba" mira={[-0.6, 0.8]} sudor={1} /></g>}
    </Stage>
  );
};

const P9: React.FC = () => { // La culpa la tiene la salida de la uretra.
  const f = useCurrentFrame();
  const s = ip(f, [0, 50, 77], [0.78, 0.85, 1.6]);
  const cy = ip(f, [0, 50, 77], [980, 980, 1150]);
  const sc = (y: number) => 960 + (y - cy) * s;
  return (
    <LaminaDoc tono="petroleo">
      <Cam cx={540} cy={cy} s={s}>
        <SiluetaVias brilla={lin(f, [30, 40], [0, 1])} p={lin(f, [0, 40], [0, 1])} />
      </Cam>
      {f < 55 && <>
        <Callout x={540 + 95 * s} y={sc(760)} tx={840} ty={600} t="Riñón" o={lin(f, [4, 12], [0, 1])} s={1.0} />
        <Callout x={540 - 80 * s} y={sc(1040)} tx={230} ty={sc(1040) - 200} t="Vejiga" o={lin(f, [14, 22], [0, 1])} s={1.0} />
        <Callout x={540} y={sc(1172)} tx={800} ty={sc(1172) + 140} t="Uretra" o={lin(f, [26, 34], [0, 1])} s={1.05} />
      </>}
      {f > 66 && <Impacto x={540} y={sc(1172)} t={(f - 66) / 12} r={200} c="#fff6a0" />}
    </LaminaDoc>
  );
};

const P10: React.FC = () => { // No es redonda como una manguera:
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso">
      <Cam cx={540} cy={1000} s={ip(f, [0, 56], [1.0, 1.08])}>
        <Parque camino={1500}>
          <Manguera x={430} y={1080} s={1.1} modo="redonda" t={lin(f, [4, 18], [0, 1])} />
        </Parque>
      </Cam>
      {f > 30 && <g transform={`translate(800,700) scale(${pop(f, 30)})`}>
        <circle r={90} fill="#e8323c" {...P} /><path d="M-40,-40 L40,40 M40,-40 L-40,40" stroke="#fff" strokeWidth={22} strokeLinecap="round" />
      </g>}
    </Stage>
  );
};

const P11: React.FC = () => { // es una pequeña ranura con dos bordes.
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="vino">
      <Cam cx={540} cy={1060} s={ip(f, [0, 86], [0.95, 1.12])}>
        <MeatoFrente x={540} y={1060} s={pop(f, 0) * 1.05} abre={0.3 + Math.sin(f / 8) * 0.06} />
      </Cam>
      <Callout x={700} y={1060} tx={800} ty={700} t="Ranura" o={lin(f, [6, 16], [0, 1])} s={1.15} />
      <Callout x={400} y={1020} tx={230} ty={700} t="Borde" o={lin(f, [44, 52], [0, 1])} s={1.1} />
      <Callout x={400} y={1100} tx={230} ty={1450} t="Borde" o={lin(f, [54, 62], [0, 1])} s={1.1} />
      <Escala texto="esquema" o={lin(f, [0, 10], [0, 1])} />
    </LaminaDoc>
  );
};

const P12: React.FC = () => { // Si ahí se seca un poquito de semen o de moco
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="ambar">
      <Cam cx={540} cy={ip(f, [0, 80], [1060, 1000])} s={ip(f, [0, 80], [1.15, 1.6])}>
        <MeatoFrente x={540} y={1060} s={1.0} pega={lin(f, [6, 40], [0, 1])} seca={lin(f, [40, 76], [0, 0.6])} abre={0.2} ojos="susto" />
      </Cam>
      <Callout x={540 + 120 * ip(f, [0, 80], [1.15, 1.6])} y={960 + 60 * ip(f, [0, 80], [1.15, 1.6])} tx={760} ty={1450} t="Residuo" o={lin(f, [20, 30], [0, 1])} s={1.1} />
    </LaminaDoc>
  );
};

const P13: React.FC = () => { // mientras duermes,
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1000} s={1.05}>
        <Recamara hora={2}>
          <ellipse cx={540} cy={900} rx={300} ry={70} fill="#f4f1ea" {...P} />
          <Persona r={MEMO_PIJ} x={540} y={1020} s={0.85} cabeza={{ dormido: true, boca: 'bostezo' }} {...pose('reposo', f)} />
          <Cobija y={1180} c="#3f6fae" />
        </Recamara>
      </Cam>
      <Zzz x={700} y={640} />
      <BurbujaSueno x={830} y={560} s={0.6 * pop(f, 4)} desdeX={640} desdeY={760}>
        <MeatoFrente x={0} y={0} s={0.42} pega={1} seca={lin(f, [0, 30], [0.5, 1])} abre={0.1} />
      </BurbujaSueno>
    </Stage>
  );
};

const P14: React.FC = () => { // esos bordes se quedan medio pegados,
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="vino">
      <Cam cx={540} cy={1060} s={ip(f, [0, 60], [1.0, 1.25])}>
        <MeatoFrente x={540} y={1060} s={1.0} pega={1} seca={1} abre={Math.max(0, 0.08 + Math.sin(f / 3) * 0.05)} ojos="enojo" />
      </Cam>
      <Callout x={540} y={1060} tx={600} ty={1480} t="Bordes pegados" o={lin(f, [8, 18], [0, 1])} s={1.05} />
    </LaminaDoc>
  );
};

const P15: React.FC = () => { // como un sobre con pegamento.
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado">
      <Cam cx={540} cy={1060} s={ip(f, [0, 55], [1.0, 1.1])}>
        <rect x={-400} y={1250} width={1880} height={900} fill="#6a4a3a" />
        <rect x={-400} y={1250} width={1880} height={24} fill="#8a6a50" {...P} strokeWidth={4} />
        <Sobre x={540} y={1060} s={1.05 * pop(f, 0)} cierra={ip(f, [10, 40], [0, 1])} />
      </Cam>
    </Stage>
  );
};

const P16: React.FC = () => { // La orina llega con presión,
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="petroleo">
      <Cam cx={ip(f, [0, 55], [520, 600])} cy={1060} s={0.9}>
        <TuboLado flujo={1} pegote={1} presion={ip(f, [0, 40], [0.2, 1])} split={0} corcho={-1} />
      </Cam>
      <Callout x={160} y={1000} tx={240} ty={640} t="Vejiga" o={lin(f, [4, 12], [0, 1])} s={1.0} />
      <Callout x={560} y={1060} tx={600} ty={1440} t="Uretra" o={lin(f, [16, 24], [0, 1])} s={1.0} />
      {/* manómetro */}
      <g transform={`translate(300,1450) scale(${pop(f, 6) * 0.8})`}>
        <path d="M-150,0 A150,150 0 0 1 150,0 Z" fill="#fff6e6" {...P} strokeWidth={8} />
        <path d="M-120,0 A120,120 0 0 1 120,0" fill="none" stroke="#7ed957" strokeWidth={22} />
        <path d="M60,-104 A120,120 0 0 1 120,0" fill="none" stroke="#ff4a4a" strokeWidth={22} />
        <g transform={`rotate(${-80 + ip(f, [6, 40], [0, 150]) + Math.sin(f / 2) * 3})`}><path d="M-9,0 L0,-115 L9,0 Z" fill={INK} /></g>
        <circle r={16} fill={INK} />
      </g>
    </LaminaDoc>
  );
};

const P17: React.FC = () => { // choca con el pegote y se divide en dos.
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="vino">
      <Cam cx={ip(f, [0, 30], [700, 860])} cy={1060} s={ip(f, [0, 30], [1.0, 1.4])}>
        <TuboLado flujo={1} pegote={1} presion={1} split={lin(f, [26, 40], [0, 1])} />
      </Cam>
      {f > 24 && <Impacto x={540 + (906 - ip(f, [0, 30], [700, 860])) * 1.4} y={960} t={(f - 24) / 14} r={200} />}
      <Callout x={540 + (906 - 860) * 1.4} y={960} tx={560} ty={1480} t="Pegote" o={lin(f, [8, 16], [0, 1])} s={1.1} />
      {f > 44 && <Cifra x={880} y={620} texto="×2" s={0.55 * pop(f, 44)} />}
    </LaminaDoc>
  );
};

const P18: React.FC = () => { // Es lo mismo que pasa cuando tapas la manguera con el pulgar.
  const f = useCurrentFrame();
  const tapa = f > 44;
  return (
    <Stage fondo="verdoso">
      <Cam cx={540} cy={1020} s={ip(f, [0, 103], [0.95, 1.05])}>
        <Parque camino={1500}>
          <Persona r={MEMO} x={300} y={1000} s={0.72} mov={rebote(f, 0.5, 0.3)} cabeza={tapa ? { boca: 'o', cejas: 'arriba', mira: [1, 0] } : { boca: 'sonrisa', cejas: 'normal', mira: [1, 0] }}
            brazoD={{ e: [220, 120], m: [330, 60], mano: 'puño' }} brazoI={{ e: [-200, 220], m: [-120, 360] }} />
          <Persona r={BETO} x={880} y={1040} s={0.62} mov={tapa ? susto(f, 60) : undefined} cabeza={tapa && f > 60 ? { boca: 'abierta', cejas: 'enojo', mira: [-1, 0], sudor: 1 } : { boca: 'sonrisa', mira: [-1, 0] }} {...pose('cruzados', f)} />
          <rect x={-400} y={1330} width={1880} height={600} fill="#4a8a3a" {...P} />
          {Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={-300 + i * 120} cy={1330} r={60} fill="#5aa04a" {...P} strokeWidth={5} />)}
        </Parque>
        <Manguera x={540} y={1040} s={0.55} modo={tapa ? 'pulgar' : 'redonda'} cara={false} />
      </Cam>
    </Stage>
  );
};

const P19: React.FC = () => { // La buena noticia:
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar">
      <Cam cx={540} cy={1000} s={1.0}>
        <BanoMemo>
          <Persona r={MEMO_PIJ} x={540} y={1100} s={1.0} mov={salto(f, 2, 160)} cabeza={{ boca: 'grande', cejas: 'arriba' }} {...pose('celebra', f)} />
        </BanoMemo>
      </Cam>
      {Array.from({ length: 18 }).map((_, i) => <rect key={i} x={rnd(i) * 1080} y={460 + ((f * (8 + rnd(i + 3) * 6) + rnd(i + 7) * 900) % 1200)} width={20} height={34} rx={4}
        fill={['#ffd23f', '#7ed957', '#ff5aa0', '#6ec8ff'][i % 4]} transform={`rotate(${f * 6 + i * 40},${rnd(i) * 1080},${600})`} />)}
    </Stage>
  );
};

const P20: React.FC = () => { // casi siempre se arregla solo.
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="petroleo">
      <Cam cx={540} cy={1060} s={1.0}>
        <MeatoFrente x={540} y={1060} s={1.0} pega={ip(f, [10, 50], [1, 0])} seca={1} abre={ip(f, [10, 50], [0.1, 0.4])} ojos={f > 40 ? 'feliz' : 'normal'} />
      </Cam>
      {f > 46 && <Palomita x={860} y={680} s={pop(f, 46) * 0.9} />}
    </LaminaDoc>
  );
};

const P21: React.FC = () => { // Con el primer chorro,
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="vino">
      <Cam cx={720} cy={1000} s={1.15}>
        <TuboLado flujo={1} pegote={1} presion={1} corcho={f < 10 ? -1 : lin(f, [10, 34], [0, 1])} />
      </Cam>
      {f > 10 && <Impacto x={540 + (906 - 720) * 1.15} y={960 + 60 * 1.15} t={(f - 10) / 14} r={200} c="#fff6a0" />}
    </LaminaDoc>
  );
};

const P22: React.FC = () => { // o enjuagando la punta con agua,
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="petroleo">
      <Cam cx={540} cy={1060} s={1.0}>
        <MeatoFrente x={540} y={1060} s={0.95} pega={ip(f, [6, 50], [1, 0])} seca={1} abre={ip(f, [6, 50], [0.1, 0.35])} ojos="feliz" />
        {Array.from({ length: 10 }).map((_, i) => {
          const p = ((f / 16 + i / 10) % 1);
          return <path key={i} transform={`translate(${380 + rnd(i) * 320},${560 + p * 700})`} d="M0,-30 C16,-8 24,6 24,16 A24,24 0 0 1 -24,16 C-24,6 -16,-8 0,-30 Z" fill="#6ec8ff" stroke={INK} strokeWidth={4} opacity={1 - p * 0.5} />;
        })}
      </Cam>
      {/* llave de agua */}
      <g transform="translate(540,500)"><rect x={-120} y={-30} width={240} height={50} rx={20} fill="#c8ccd8" {...P} /><rect x={-26} y={-90} width={52} height={70} rx={10} fill="#c8ccd8" {...P} /><rect x={-70} y={-110} width={140} height={30} rx={12} fill="#6ec8ff" {...P} strokeWidth={5} /></g>
    </LaminaDoc>
  );
};

const P23: React.FC = () => { // la puerta se despega y todo vuelve a la normalidad.
  const f = useCurrentFrame();
  if (f < 50) {
    return (
      <LaminaDoc tono="ambar">
        <PuertaPegada x={540} y={1080} s={1.0} pega={ip(f, [4, 20], [1, 0])} abre={ip(f, [16, 40], [0, 1])} />
        {f > 20 && <Impacto x={540} y={1000} t={(f - 20) / 14} r={240} c="#7ed957" />}
      </LaminaDoc>
    );
  }
  const g = f - 50;
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={560} cy={1120} s={1.05}>
        <TomaInodoro t1={lin(g, [0, 10], [0, 1])} t2={0} uno diana={1} ojos="feliz" />
      </Cam>
      {g > 12 && <g transform={`translate(860,680) scale(${pop(g, 12) * 0.9})`}><circle r={80} fill="#7ed957" {...P} /><path d="M-36,0 L-8,28 L40,-30" fill="none" stroke="#fff" strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" /></g>}
    </Stage>
  );
};

const P24: React.FC = () => { // Pero si te pasa todos los días,
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado">
      <Cam cx={540} cy={1000} s={ip(f, [0, 59], [1.0, 1.1])}>
        <BanoMemo>
          <CalendarioPared x={540} y={940} s={1.2} cara mira={Math.sin(f / 8)} hojas={1} />
        </BanoMemo>
      </Cam>
    </Stage>
  );
};

const P25: React.FC = () => { // el chorro sale débil, te arde o ves sangre,
  const f = useCurrentFrame();
  const g = Math.sin(f / 2);
  return (
    <Stage fondo="calor">
      <Tarjeta x={290} y={760} s={pop(f, 0)}>
        <path d="M-60,-120 Q-40,-40 -30,40" fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" />
        <path d="M-60,-120 Q-40,-40 -30,40" fill="none" stroke={ORINA} strokeWidth={12} strokeLinecap="round" />
        {[0, 1, 2].map((k) => <circle key={k} cx={-28} cy={70 + ((f * 3 + k * 30) % 90)} r={10} fill={ORINA} stroke={INK} strokeWidth={3} />)}
        <g transform="translate(70,-20)"><Ojitos sep={22} r={13} tipo="sueño" piel="#fff7ea" /></g>
      </Tarjeta>
      <Tarjeta x={790} y={760} s={pop(f, 30)}>
        <path d={`M0,${110} C-90,110 -100,20 -60,-30 C-40,10 -20,0 -20,-40 C-20,-90 20,-120 30,-140 C40,-80 100,-50 90,20 C80,90 50,110 0,110 Z`} fill="#ff6a3a" {...P} transform={`scale(1,${1 + g * 0.05})`} />
        <path d="M0,100 C-40,100 -50,50 -30,20 C-10,40 10,30 10,0 C30,30 50,60 30,90 C20,100 10,100 0,100 Z" fill="#ffd23f" />
      </Tarjeta>
      <Tarjeta x={540} y={1260} s={pop(f, 62)}>
        <path d="M0,-110 C50,-40 90,10 90,50 A90,90 0 0 1 -90,50 C-90,10 -50,-40 0,-110 Z" fill="#e8303a" {...P} />
        <ellipse cx={-30} cy={20} rx={18} ry={12} fill="#fff" opacity={0.5} />
      </Tarjeta>
    </Stage>
  );
};

const P26: React.FC = () => { // ve al urólogo:
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1000} s={ip(f, [0, 37], [1.05, 1.0])}>
        <Consultorio piso={1420}>
          <Persona r={RAM} x={720} y={980} s={0.85} mov={rebote(f, 0.4, 0.3)} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-1, 0] }} {...pose('saluda', f)} />
          <Persona r={MEMO} x={ip(f, [0, 20], [-100, 300])} y={1000} s={0.8} mov={rebote(f, 1.2, 0.6)} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [1, 0] }} {...pose('encoge', f)} />
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P27: React.FC = () => { // puede ser la próstata crecida
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="vino">
      <Cam cx={520} cy={1060} s={1.05}>
        <TuboLado flujo={1} prostata={ip(f, [4, 40], [0.2, 1])} estrecha={ip(f, [4, 40], [0, 0.4])} presion={0.6} />
      </Cam>
      <Callout x={540 + (400 - 520) * 1.05} y={960 - 170} tx={300} ty={560} t="Próstata" o={lin(f, [8, 16], [0, 1])} s={1.1} />
      {f > 20 && <g transform={`translate(860,1480) scale(${0.4 * pop(f, 20)})`}><CabezaPersona r={BETO} boca="ondulada" cejas="preocupado" mira={[-1, -0.5]} /></g>}
    </LaminaDoc>
  );
};

const P28: React.FC = () => { // o una uretra estrechada.
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="petroleo">
      <Cam cx={ip(f, [0, 52], [560, 660])} cy={1060} s={ip(f, [0, 52], [1.0, 1.4])}>
        <TuboLado flujo={1} estrecha={ip(f, [4, 30], [0, 1])} presion={0.8} />
      </Cam>
      <Callout x={540 + (640 - ip(f, [0, 52], [560, 660])) * ip(f, [0, 52], [1.0, 1.4])} y={960} tx={600} ty={1450} t="Estrechez" o={lin(f, [14, 22], [0, 1])} s={1.1} />
    </LaminaDoc>
  );
};

const P29: React.FC = () => { // Mientras tanto…
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1000} s={ip(f, [0, 45], [1.0, 1.12])}>
        <BanoMemo>
          <Persona r={MEMO_PIJ} x={540} y={1100} s={1.05} cabeza={{ boca: 'plana', cejas: 'picaro', mira: [0.6, -0.4] }} {...pose('piensa', f)} />
        </BanoMemo>
      </Cam>
    </Stage>
  );
};

const P30: React.FC = () => { // apunta con calma y ten papel a la mano. (remate)
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 140], [1000, 900])} s={ip(f, [0, 140], [1.0, 1.3])}>
        <BanoMemo>
          <Persona r={MEMO_PIJ} x={540} y={1100} s={1.05} mov={f > 60 ? rebote(f, 0.6, 0.4) : undefined}
            cabeza={f > 70 ? { boca: 'sonrisa', cejas: 'picaro', ojoGuino: true } : { boca: 'sonrisa', cejas: 'normal' }}
            brazoI={{ e: [-230, 160], m: [-150, 40], mano: 'abierta' }} brazoD={f > 70 ? pose('pulgar', f).brazoD : { e: [230, 200], m: [200, 380] }} />
          {/* rollo de papel en la mano */}
          <g transform={`translate(${540 - 150 * 1.05},${1100 + 30 * 1.05}) scale(${pop(f, 30)})`}>
            <rect x={-70} y={-60} width={140} height={120} rx={20} fill="#fff" {...P} />
            <ellipse cx={0} cy={-60} rx={70} ry={20} fill="#f4f4f4" {...P} strokeWidth={5} />
            <ellipse cx={0} cy={-60} rx={22} ry={8} fill="#c8a070" stroke={INK} strokeWidth={4} />
            <path d={`M70,-10 Q110,${40 + Math.sin(f / 5) * 10} 90,140`} fill="none" stroke="#fff" strokeWidth={30} />
          </g>
        </BanoMemo>
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [48, P2, 'zoom'], [89, P3, 'destello'], [156, P4, 'barrido'], [209, P5, 'fundido'], [260, P6, 'iris'], [302, P7, 'barrido'], [351, P8, 'empuje'],
  [413, P9, 'zoom'], [490, P10, 'barrido'], [546, P11, 'zoom'], [632, P12, 'iris'], [712, P13, 'fundido'], [747, P14, 'zoom'], [807, P15, 'barrido'],
  [862, P16, 'empuje'], [917, P17, 'zoom'], [999, P18, 'destello'], [1102, P19, 'barrido'], [1139, P20, 'iris'], [1200, P21, 'zoom'], [1236, P22, 'fundido'],
  [1290, P23, 'destello'], [1390, P24, 'barrido'], [1449, P25, 'empuje'], [1544, P26, 'barrido'], [1581, P27, 'zoom'], [1628, P28, 'empuje'],
  [1680, P29, 'fundido'], [1725, P30, 'iris'],
];
const CLAVES = ['doble', 'pegada.', 'mañanas', 'intimidad:', 'centro…', 'taza', 'pie.', 'uretra.', 'manguera:', 'ranura', 'seca', 'duermes,', 'pegados,', 'pegamento.',
  'presión,', 'dos.', 'pulgar.', 'buena', 'solo.', 'chorro,', 'agua,', 'normalidad.', 'días,', 'débil,', 'sangre,', 'urólogo:', 'próstata', 'estrechada.', 'calma', 'papel'];

export const Componente: React.FC = () => (
  <Realce>
    <Caricatura>
      <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />
    </Caricatura>
  </Realce>
);
