/**
 * La uña (22-dic-2026): DedoArriba (dedo visto de frente con uña, lúnula y manchas), DedoCorte (corte longitudinal con lámina,
 * lecho, matriz y hueso), Celu (queratinocito obrero: se llena de queratina, se aplasta y pierde el núcleo) y FabricaUna (matriz como fábrica).
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { INK, SW, mix, rnd } from './base';
import { Ojitos, Boquita, Ojos } from './Cuerpo';
import { Tubo, BocaP } from './Piezas';

const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };

/** Mancha blanca con carita. (x,y) = centro */
export const Mancha: React.FC<{ x: number; y: number; s?: number; ojos?: Ojos; boca?: BocaP; cara?: boolean }> = ({ x, y, s = 1, ojos = 'feliz', boca = 'sonrisa', cara = true }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse rx={74} ry={56} fill="#fff" opacity={0.35} /><path d="M-54,-8 Q-50,-44 -10,-40 Q36,-48 52,-12 Q62,26 20,36 Q-30,46 -50,22 Z" fill="#fff" stroke={INK} strokeWidth={4} strokeOpacity={0.55} />
    {cara && <g><Ojitos y={-8} sep={17} r={11} tipo={ojos} piel="#fff" /><Boquita y={13} tipo={boca} w={11} /></g>}
  </g>
);

/** Dedo de frente: uña de y=560 (punta) a y=1010 (cutícula). blanca 0-1 toda la uña · raiz 0-1 deja ver la raíz y la matriz bajo la piel */
export const DedoArriba: React.FC<{ piel?: string; pielS?: string; blanca?: number; raiz?: number; hinchado?: number; vasos?: boolean; children?: React.ReactNode }> =
  ({ piel = '#d9a273', pielS = '#bd8558', blanca = 0, raiz = 0, hinchado = 0, vasos = false, children }) => {
    const f = useCurrentFrame();
    const h = hinchado * (30 + Math.sin(f / 3) * 8), c = mix(piel, '#ff5a4a', hinchado * 0.55);
    const una = 'M362,640 Q372,556 540,548 Q708,556 718,640 L724,900 Q716,1010 540,1022 Q364,1010 356,900 Z';
    return (
      <g>
        <defs>
          <linearGradient id="un-piel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={mix(c, '#000', 0.24)} /><stop offset="0.3" stopColor={mix(c, '#fff', 0.2)} /><stop offset="0.7" stopColor={c} /><stop offset="1" stopColor={mix(c, '#000', 0.3)} /></linearGradient>
          <linearGradient id="un-una" x1="0" y1="0" x2="1" y2="0.5"><stop offset="0" stopColor={mix('#ffb4b8', '#f4f4f0', blanca)} /><stop offset="0.35" stopColor={mix('#ffdcdc', '#ffffff', blanca)} /><stop offset="1" stopColor={mix('#f08a98', '#dcdcd4', blanca)} /></linearGradient>
          <filter id="un-bl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="18" /></filter>
          <clipPath id="un-cu"><path d={una} /></clipPath>
        </defs>
        <path d={`M${290 - h},2400 L${300 - h},1100 Q${286 - h},900 ${300 - h},700 Q320,${440 - h} 540,${430 - h} Q760,${440 - h} ${780 + h},700 Q${794 + h},900 ${780 + h},1100 L${790 + h},2400 Z`} fill="url(#un-piel)" {...P} strokeWidth={10} />
        {[1420, 1460, 1500].map((y, i) => <path key={y} d={`M${380 + i * 14},${y} Q540,${y + 34} ${700 - i * 14},${y}`} fill="none" stroke={pielS} strokeWidth={10} strokeLinecap="round" />)}
        <path d="M338,760 Q330,900 340,1080" stroke="#fff" strokeOpacity={0.4} strokeWidth={16} fill="none" strokeLinecap="round" />
        {/* raíz escondida */}
        {raiz > 0 && <g opacity={raiz}><path d="M372,960 L396,1200 Q540,1262 684,1200 L708,960 Z" fill="#ffe8e0" {...P} strokeDasharray="20 12" /><path d="M396,1130 Q540,1196 684,1130 L690,1206 Q540,1290 390,1206 Z" fill="#b48af0" {...P} /><ellipse cx={540} cy={1200} rx={180} ry={70} fill="#d0b0ff" opacity={0.45 + 0.2 * Math.sin(f / 5)} filter="url(#un-bl)" /></g>}
        {/* surco y uña */}
        <path d={una} transform="translate(0,6)" fill="none" stroke={mix(c, '#000', 0.45)} strokeWidth={34} />
        <path d={una} fill="url(#un-una)" {...P} strokeWidth={8} />
        <g clipPath="url(#un-cu)">
          {vasos && blanca < 0.5 && [410, 470, 540, 610, 670].map((x, i) => <path key={x} d={`M${x},1000 q${i % 2 ? 24 : -24},-90 0,-180 q${i % 2 ? -20 : 20},-90 0,-170`} stroke="#e8405a" strokeWidth={9} fill="none" strokeDasharray="30 12" strokeDashoffset={-f * 2} opacity={0.75} />)}
          <path d="M340,540 L740,540 L740,622 Q540,574 340,622 Z" fill="#fffaf0" stroke={INK} strokeWidth={4} strokeOpacity={0.5} />
          <ellipse cx={540} cy={1010} rx={130} ry={90} fill="#fff" opacity={0.62} />
          <path d="M420,620 Q400,760 412,900" stroke="#fff" strokeOpacity={0.75} strokeWidth={26} fill="none" strokeLinecap="round" /><path d="M462,630 Q450,720 454,790" stroke="#fff" strokeOpacity={0.5} strokeWidth={12} fill="none" strokeLinecap="round" />
          {children}
        </g>
        {/* cutícula */}
        <path d="M352,900 Q356,1036 540,1050 Q724,1036 728,900" fill="none" stroke={INK} strokeWidth={34} strokeLinecap="round" /><path d="M352,900 Q356,1036 540,1050 Q724,1036 728,900" fill="none" stroke={mix(c, '#fff', 0.16)} strokeWidth={22} strokeLinecap="round" />
      </g>
    );
  };

/** Punto sobre la lámina en el corte: u 0 (raíz) → 1 (punta) */
export const puntoUna = (u: number): [number, number] => [880 - u * 800, 1000 - Math.sin(Math.min(1, u * 0.9 + 0.08) * Math.PI) * 130 - 20];
/** Corte longitudinal del dedo (punta a la izquierda). manchas = posiciones u con su escala · late 0-1 matriz encendida */
export const DedoCorte: React.FC<{ manchas?: number[]; late?: number; caras?: boolean; golpe?: number }> = ({ manchas = [], late = 0, caras = true, golpe = 0 }) => {
  const f = useCurrentFrame();
  const N = 40, sup = Array.from({ length: N }).map((_, i) => puntoUna(i / (N - 1)));
  const lam = 'M' + sup.map(([x, y]) => `${x.toFixed(1)},${(y - 24).toFixed(1)}`).join(' L') + ' L' + [...sup].reverse().map(([x, y]) => `${x.toFixed(1)},${(y + 24).toFixed(1)}`).join(' L') + ' Z';
  const lecho = 'M' + sup.map(([x, y]) => `${x.toFixed(1)},${(y + 24).toFixed(1)}`).join(' L') + ' L190,1080 Q520,1010 880,1130 Z';
  return (
    <g>
      <defs>
        <linearGradient id="uc-piel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd8b8" /><stop offset="1" stopColor="#c8805a" /></linearGradient>
        <linearGradient id="uc-hue" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fffaf0" /><stop offset="1" stopColor="#d0b080" /></linearGradient>
        <linearGradient id="uc-lam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#ffd0c8" /></linearGradient>
        <linearGradient id="uc-mat" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d8b8ff" /><stop offset="1" stopColor="#7a4ad0" /></linearGradient>
        <filter id="uc-bl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="22" /></filter>
      </defs>
      <path d="M1700,790 Q1100,730 900,820 Q800,850 700,850 L160,940 Q60,1060 130,1240 Q230,1440 560,1450 Q1000,1440 1700,1520 Z" fill="url(#uc-piel)" {...P} strokeWidth={10} />
      <path d="M1700,850 Q1080,800 920,880 L920,960 L1700,980 Z" fill="#f4a890" opacity={0.7} />
      {Array.from({ length: 34 }).map((_, i) => <circle key={i} cx={210 + rnd(i) * 1250} cy={1330 + rnd(i + 4) * 90} r={16 + rnd(i + 2) * 14} fill="#ffe08a" stroke="#c89a40" strokeWidth={3} opacity={0.8} />)}
      <path d="M1700,1120 Q1300,1100 1160,1130 Q1040,1080 940,1150 Q620,1110 400,1170 Q300,1210 400,1250 Q660,1290 940,1280 Q1040,1340 1160,1290 Q1300,1310 1700,1320 Z" fill="url(#uc-hue)" {...P} strokeWidth={8} />
      {Array.from({ length: 18 }).map((_, i) => <ellipse key={'h' + i} cx={440 + i * 60} cy={1210 + Math.sin(i * 2) * 26} rx={13} ry={8} fill="#c8a870" opacity={0.6} />)}
      <path d={lecho} fill="#ff8a98" {...P} />
      {[0, 1, 2, 3, 4, 5].map((k) => <path key={k} d={`M${260 + k * 100},${1050 + k * 8} q20,-50 0,-100`} stroke="#d8304a" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.7} strokeDasharray="16 8" strokeDashoffset={-f} />)}
      {late > 0 && <ellipse cx={860} cy={1040} rx={190} ry={130} fill="#c8a0ff" opacity={late * (0.6 + 0.25 * Math.sin(f / 4))} filter="url(#uc-bl)" />}
      <path d="M690,1010 Q800,1010 850,960 Q900,900 960,930 Q1010,980 970,1060 Q900,1130 780,1090 Q710,1070 690,1010 Z" fill="url(#uc-mat)" {...P} strokeWidth={8} />
      {Array.from({ length: 12 }).map((_, i) => <circle key={'m' + i} cx={760 + (i % 6) * 34} cy={1046 + Math.floor(i / 6) * 26 - (i % 6) * 2} r={11} fill="#f0dcff" stroke="#5a2aa0" strokeWidth={3} />)}
      <path d={lam} fill="url(#uc-lam)" {...P} strokeWidth={8} />
      {[-8, 8].map((dy) => <path key={dy} d={'M' + sup.slice(1, -1).map(([x, y]) => `${x.toFixed(1)},${(y + dy).toFixed(1)}`).join(' L')} fill="none" stroke="#e0a8a0" strokeWidth={3} strokeDasharray="34 10" strokeDashoffset={f} />)}
      {manchas.map((u, i) => { const [x, y] = puntoUna(u); return <g key={i}><ellipse cx={x} cy={y} rx={52} ry={34} fill="#fff" filter="url(#uc-bl)" /><ellipse cx={x} cy={y} rx={40} ry={20} fill="#fff" stroke={INK} strokeWidth={5} /><Ojitos x={x} y={y - 2} sep={13} r={9} tipo="feliz" piel="#fff" /></g>; })}
      {/* pliegue de piel que tapa la raíz (translúcido) */}
      <path d="M1700,730 Q1080,690 880,790 Q740,850 690,872 Q680,902 720,904 Q820,890 900,880 Q1080,850 1700,880 Z" fill="#e8a87a" fillOpacity={0.92} {...P} strokeWidth={8} />
      <path d="M760,846 Q880,780 1060,756" stroke="#fff" strokeOpacity={0.55} strokeWidth={14} fill="none" strokeLinecap="round" />
      {caras && <g><Ojitos x={908} y={972} sep={28} r={18} tipo={golpe > 0 ? 'susto' : 'feliz'} piel="#b48af0" /><Boquita x={908} y={1004} tipo={golpe > 0 ? 'o' : 'sonrisa'} w={18} /></g>}
    </g>
  );
};

/** Célula obrera. plana 0-1 (se aplasta) · quer 0-1 (fibras de queratina) · nucleo 0-1 · mala = deforme */
export const Celu: React.FC<{ x: number; y: number; s?: number; plana?: number; quer?: number; nucleo?: number; casco?: boolean; mala?: boolean; ojos?: Ojos; boca?: BocaP; r?: number; c?: string; clara?: number }> =
  ({ x, y, s = 1, plana = 0, quer = 0, nucleo = 1, casco = false, mala = false, ojos = 'feliz', boca = 'sonrisa', r = 0, c = '#c8a0ff', clara = 0 }) => {
    const f = useCurrentFrame();
    const w = 150 + plana * 110, h = 130 - plana * 84, t = Math.sin(f / 7 + x) * 5;
    const forma = mala ? `M${-w * 0.9},${-h * 0.4} L${-w * 0.3},${-h * 1.05} L${w * 0.2},${-h * 0.6} L${w * 0.95},${-h * 0.9} L${w * 0.7},${h * 0.3} L${w * 0.9},${h} L${-w * 0.1},${h * 0.7} L${-w},${h * 0.95} Z`
      : `M${-w},${t * 0.4} Q${-w},${-h} ${-w * 0.45},${-h - t} Q0,${-h * 1.08} ${w * 0.45},${-h + t} Q${w},${-h} ${w},${-t} Q${w},${h} ${w * 0.45},${h} Q0,${h * 1.08} ${-w * 0.45},${h} Q${-w},${h} ${-w},${t * 0.4} Z`;
    const id = `ce${Math.round(x * 7 + y * 3)}`;
    return (
      <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
        <defs><clipPath id={id}><path d={forma} /></clipPath></defs>
        <path d={forma} fill={c} fillOpacity={1 - clara * 0.65} {...P} strokeWidth={8} />
        <g clipPath={`url(#${id})`}>{Array.from({ length: 11 }).map((_, i) => <path key={i} d={`M${-w - 20},${-h + i * h * 0.2} q${w * 0.5},${i % 2 ? 26 : -26} ${w},0 t${w + 40},0`} stroke={i % 2 ? '#ffd23f' : '#ffb03a'} strokeWidth={8} fill="none" opacity={i / 11 < quer ? 0.9 - clara * 0.6 : 0} />)}</g>
        <path d={`M${-w * 0.7},${-h * 0.4} Q${-w * 0.6},${-h * 0.8} ${-w * 0.2},${-h * 0.82}`} stroke="#fff" strokeOpacity={0.75} strokeWidth={12} fill="none" strokeLinecap="round" />
        {nucleo > 0 && <g transform={`translate(${w * 0.52},${h * 0.45}) scale(${nucleo})`}><circle r={36} fill="#6a3ac0" {...P} strokeWidth={5} /><circle cx={-8} cy={-8} r={13} fill="#b48af0" /></g>}
        <Ojitos y={-h * 0.12} sep={44} r={plana > 0.6 ? 18 : 28} tipo={ojos} piel={c} /><Boquita y={h * 0.42} tipo={boca} w={plana > 0.6 ? 14 : 24} />
        {casco && <g transform={`translate(0,${-h * 0.86})`}><path d="M-86,14 Q-86,-72 0,-76 Q86,-72 86,14 Z" fill="#ffd23f" {...P} /><rect x={-108} y={6} width={216} height={22} rx={11} fill="#ffd23f" {...P} /><path d="M0,-74 L0,8" stroke="#e0a820" strokeWidth={12} /></g>}
      </g>
    );
  };

/** La matriz como fábrica: saca una lámina de uña por la banda. falla 0-1 = tiembla, humo y manchas */
export const FabricaUna: React.FC<{ falla?: number }> = ({ falla = 0 }) => {
  const f = useCurrentFrame();
  const tx = falla * Math.sin(f * 2.1) * 14, rot = falla * Math.sin(f * 1.3) * 2.5;
  const mueve = (f * 4) % 160;
  return (
    <g>
      <rect x={-500} y={-400} width={2080} height={1900} fill={mix('#7a4a9a', '#8a2a3a', falla * 0.8)} />
      {Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={-60 + (i % 7) * 200} cy={480 + Math.floor(i / 7) * 330} r={74} fill="#fff" opacity={0.05} />)}
      <rect x={-500} y={1500} width={2080} height={900} fill="#3a2050" {...P} />
      <g transform={`translate(${tx},0) rotate(${rot},700,1100)`}>
        {[620, 820].map((x, i) => <g key={x}><rect x={x} y={560 - i * 40} width={90} height={260} fill="#8a98ac" {...P} />{[0, 1, 2].map((k) => { const p = ((f / 50 + k / 3 + i * 0.2) % 1); return <circle key={k} cx={x + 45 - p * 70} cy={540 - i * 40 - p * 160} r={24 + p * 40} fill={falla ? '#3a2a3a' : '#fff'} opacity={(1 - p) * 0.7} />; })}</g>)}
        <path d="M480,800 L640,720 L640,800 L800,720 L800,800 L1000,700 L1000,1480 L480,1480 Z" fill="#b48af0" {...P} strokeWidth={10} />
        <path d="M500,820 L500,1460" stroke="#fff" strokeOpacity={0.4} strokeWidth={14} />
        <Ojitos x={740} y={930} sep={72} r={48} tipo={falla ? 'susto' : 'feliz'} piel="#b48af0" /><Boquita x={740} y={1020} tipo={falla ? 'o' : 'grande'} w={44} />
        {[560, 700, 840].map((x, i) => <rect key={x} x={x} y={1370} width={90} height={70} rx={8} fill={Math.floor(f / 8 + i) % 2 ? '#ffd23f' : '#ffe8a0'} {...P} strokeWidth={5} />)}
        <g transform={`translate(930,1180) rotate(${f * 5})`}>{[0, 45, 90, 135].map((a) => <rect key={a} x={-62} y={-13} width={124} height={26} fill="#ffd23f" {...P} strokeWidth={5} transform={`rotate(${a})`} />)}<circle r={42} fill="#ffd23f" {...P} /><circle r={16} fill={INK} /></g>
        <rect x={440} y={1130} width={120} height={190} rx={14} fill="#2a1a40" {...P} />
      </g>
      {/* lámina que sale */}
      <path d="M-300,1190 L500,1190 L500,1256 L-300,1256 Z" fill="#ffe0dc" {...P} strokeWidth={8} /><path d="M-300,1204 L500,1204" stroke="#fff" strokeWidth={12} />
      {Array.from({ length: 7 }).map((_, i) => <line key={i} x1={520 - i * 160 - mueve} x2={520 - i * 160 - mueve} y1={1194} y2={1252} stroke="#e8a8a0" strokeWidth={5} opacity={520 - i * 160 - mueve < 500 ? 1 : 0} />)}
      {falla > 0 && [0, 1, 2].map((k) => { const x = 440 - ((f * 4 + k * 170) % 520); return <Mancha key={k} x={x} y={1222} s={0.62} ojos="susto" boca="o" />; })}
      <rect x={-300} y={1262} width={800} height={36} rx={18} fill="#2a2a36" {...P} />{[-20, 120, 260, 400].map((x) => <g key={x} transform={`translate(${x},1310) rotate(${-f * 6})`}><circle r={38} fill="#8a98ac" {...P} /><path d="M-26,0 L26,0 M0,-26 L0,26" stroke={INK} strokeWidth={7} /></g>)}
      <Tubo d="M20,1350 L20,1500 M360,1350 L360,1500" w={26} c="#8a98ac" />
    </g>
  );
};
