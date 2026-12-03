/**
 * Estilo «caricatura tipo palitos» — Ahora mismo respiras casi solo por un lado de la nariz (2026-12-03), 44,7 s + remate.
 * Misma narración que 2026-12-03-nariz-turnos (versión barbudo), contada como una pequeña expedición:
 * el personaje de cabeza blanca entra con su linterna a la «cueva» de la nariz y encuentra las almohadillas (cornetes).
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { ip, lin, pop, Video, PlanoDef } from '../../lib/base';
import { PStage, PCam, Oscuridad, Polvo, CabezaPalito, Palito, Pasillo, RecamaraOscura, CamaAcostado, Alerta, Ondas, TINTA, hash, puntaLinterna } from '../../palitos/Palitos';
import type { Expr } from '../../palitos/Palitos';
import { Cifra } from '../../lib/Utileria';
import tiempos from './tiempos.json';

export const TOTAL = 1396;
const st = { stroke: TINTA, strokeWidth: 6, strokeLinejoin: 'round' as const };
const ROSA = '#ff7a96', ROSA_D = '#e0506e';

// ---------- utilería propia ----------
/** Narizota sobre la cabeza blanca (en coordenadas de la cabeza, radio 82) */
const Nariz: React.FC = () => (
  <g>
    <path d="M-6,4 Q-15,20 -3,23 L3,23 Q15,20 6,4" fill="#e9ecf1" stroke={TINTA} strokeWidth={4.5} strokeLinejoin="round" />
    <ellipse cx={-5} cy={19} rx={2.6} ry={2} fill={TINTA} /><ellipse cx={5} cy={19} rx={2.6} ry={2} fill={TINTA} />
  </g>
);

/** Cabeza en primer plano con nariz; (x,y) centro; s escala */
const CabezaNariz: React.FC<{ x: number; y: number; s: number; expr?: Expr; eyeSize?: number; mirada?: [number, number]; sudor?: boolean }> = ({ x, y, s, expr = 'neutral', eyeSize = 1, mirada, sudor }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M0,82 L0,200" stroke={TINTA} strokeWidth={11} strokeLinecap="round" />
    <path d="M-110,260 L0,200 L110,260" stroke={TINTA} strokeWidth={11} strokeLinecap="round" fill="none" />
    <CabezaPalito expr={expr} eyeSize={eyeSize} mirada={mirada} sudor={sudor} />
    <Nariz />
  </g>
);
/** posición de las fosas de una CabezaNariz */
const fosas = (x: number, y: number, s: number): [[number, number], [number, number]] => [[x - 5 * s, y + 21 * s], [x + 5 * s, y + 21 * s]];

/** Chorrito de aire (trazos blancos con contorno de tinta) */
const Aire: React.FC<{ x: number; y: number; dir?: number; fuerza?: number; s?: number; seed?: number }> = ({ x, y, dir = 90, fuerza = 1, s = 1, seed = 0 }) => {
  const f = useCurrentFrame();
  if (fuerza <= 0.02) return null;
  return (
    <g transform={`translate(${x},${y}) rotate(${dir - 90}) scale(${s})`}>
      {[0, 1, 2].map((k) => {
        const p = ((f * (1.5 + fuerza * 2) + k * 33 + seed * 11) % 100) / 100;
        const len = 60 + fuerza * 220, off = (k - 1) * (10 + fuerza * 26);
        const d = `M${off},${20 + p * len} q${12 * fuerza},25 0,50 q${-12 * fuerza},25 0,50`;
        return <g key={k} opacity={(1 - p) * (0.4 + fuerza * 0.6)}><path d={d} fill="none" stroke={TINTA} strokeWidth={10 + fuerza * 10} strokeLinecap="round" opacity={0.6} />
          <path d={d} fill="none" stroke="#f4fbff" strokeWidth={4 + fuerza * 8} strokeLinecap="round" /></g>;
      })}
    </g>
  );
};

/** Dedo (trazo de tinta grueso) que entra desde abajo y tapa un punto */
const Dedo: React.FC<{ x0: number; y0: number; x: number; y: number; s?: number }> = ({ x0, y0, x, y, s = 1 }) => (
  <g>
    <path d={`M${x0},${y0} L${x},${y + 40 * s}`} stroke={TINTA} strokeWidth={28 * s} strokeLinecap="round" />
    <circle cx={x} cy={y + 20 * s} r={18 * s} fill={TINTA} />
  </g>
);

/** Almohadilla (cornete): globo rosa con ojitos de óvalo negro. inf 0-1 = cuánto se infla */
const Almohadilla: React.FC<{ x: number; y: number; inf: number; s?: number; duerme?: boolean; casco?: boolean; sangre?: boolean }> = ({ x, y, inf, s = 1, duerme = false, casco = false, sangre = false }) => {
  const f = useCurrentFrame();
  const rx = 48 + inf * 78;
  const dormida = duerme || inf < 0.4;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse rx={rx} ry={230} fill={inf > 0.5 ? ROSA : '#f7a8b8'} {...st} strokeWidth={8} />
      <path d={`M${-rx * 0.45},-170 Q${-rx * 0.7},0 ${-rx * 0.45},170`} fill="none" stroke={ROSA_D} strokeWidth={7} strokeLinecap="round" />
      <ellipse cx={-rx * 0.35} cy={-140} rx={rx * 0.22} ry={34} fill="#fff" opacity={0.45} />
      {[-1, 1].map((sg) => dormida
        ? <path key={sg} d={`M${sg * 16 - 9},-30 Q${sg * 16},-24 ${sg * 16 + 9},-30`} fill="none" stroke={TINTA} strokeWidth={5} strokeLinecap="round" />
        : <ellipse key={sg} cx={sg * 16} cy={-30} rx={6.5} ry={10} fill={TINTA} />)}
      {casco && <path d="M-44,-206 Q-44,-268 0,-268 Q44,-268 44,-206 Z" fill="#ffd23f" {...st} />}
      {sangre && [0, 1, 2, 3, 4].map((k) => { const p = ((f * 2 + k * 20) % 100) / 100; return <circle key={k} cx={Math.sin(k * 2) * rx * 0.4} cy={220 - p * 420} r={12} fill="#d62839" stroke={TINTA} strokeWidth={3} opacity={1 - p * 0.4} />; })}
    </g>
  );
};

/** Cueva de la nariz por dentro: paredes rojizas, tabique al centro, dos pasillos, fosas abajo. children van dentro */
const Cueva: React.FC<{ l: number; r: number; children?: React.ReactNode; duerme?: 'l' | 'r'; casco?: boolean; sangre?: boolean; humedad?: number }> = ({ l, r, children, duerme, casco, sangre, humedad = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-400} y={-400} width={1880} height={2800} fill="#9d2b4a" />
      {Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M${-300 + hash(i) * 1600},${200 + hash(i + 3) * 1600} q${40 + hash(i + 5) * 80},${-30} ${120 + hash(i + 7) * 80},0`} fill="none" stroke="#7a1e38" strokeWidth={6} strokeLinecap="round" />)}
      {/* pasillos */}
      {[-1, 1].map((sg) => <path key={sg} d={`M${540 + sg * 40},380 Q${540 + sg * 470},520 ${540 + sg * 460},1100 Q${540 + sg * 440},1640 ${540 + sg * 200},1760 L${540 + sg * 40},1760 Z`} fill="#4a0f24" {...st} strokeWidth={8} />)}
      {/* aire que sube por el pasillo más libre */}
      {[[-1, l], [1, r]].map(([sg, inf]) => inf < 0.6 && [0, 1, 2].map((k) => {
        const p = ((f * 3 + k * 33) % 100) / 100;
        return <path key={sg + '-' + k} d={`M${540 + sg * (120 + k * 40)},${1700 - p * 1150} q${sg * 18},-36 0,-72`} fill="none" stroke="#f4fbff" strokeWidth={10} strokeLinecap="round" opacity={(1 - inf) * (1 - p) * 0.85} />;
      }))}
      <Almohadilla x={540 - (330 - (48 + l * 78) * 0.5)} y={1080} inf={l} duerme={duerme === 'l'} casco={casco} sangre={sangre && l > 0.5} />
      <Almohadilla x={540 + (330 - (48 + r * 78) * 0.5)} y={1080} inf={r} duerme={duerme === 'r'} casco={casco} sangre={sangre && r > 0.5} />
      {humedad > 0 && [0, 1, 2, 3].map((k) => {
        const sg = duerme === 'r' ? 1 : -1;
        return <path key={'h' + k} transform={`translate(${540 + sg * (150 + (k % 2) * 60)},${780 + k * 170 + Math.sin(f / 8 + k) * 10}) scale(${humedad})`} d="M0,-18 C8,-5 12,3 12,10 A12,12 0 0 1 -12,10 C-12,3 -8,-5 0,-18 Z" fill="#9fd8ff" stroke={TINTA} strokeWidth={3} />;
      })}
      {/* tabique */}
      <rect x={512} y={360} width={56} height={1420} rx={24} fill="#f4b0b8" {...st} />
      {/* fosas: la salida hacia la luz */}
      {[-1, 1].map((sg) => <ellipse key={sg} cx={540 + sg * 190} cy={1790} rx={140} ry={44} fill="#ffe8b0" {...st} />)}
      {children}
    </g>
  );
};

/** Flecha gruesa hacia abajo (gravedad) */
const FlechaAbajo: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <path transform={`translate(${x},${y}) scale(${s})`} d="M-40,-140 L40,-140 L40,0 L100,0 L0,120 L-100,0 L-40,0 Z" fill="#ffd23f" {...st} />
);

/** Reloj de pared */
const RelojP: React.FC<{ x: number; y: number; min: number; s?: number }> = ({ x, y, min, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <circle r={110} fill="#f4f0e6" {...st} strokeWidth={8} />
    {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={0} y1={-92} x2={0} y2={-78} stroke={TINTA} strokeWidth={6} transform={`rotate(${i * 30})`} />)}
    <line x1={0} y1={0} x2={0} y2={-80} stroke={TINTA} strokeWidth={8} strokeLinecap="round" transform={`rotate(${min * 6})`} />
    <line x1={0} y1={0} x2={0} y2={-50} stroke={TINTA} strokeWidth={10} strokeLinecap="round" transform={`rotate(${min * 0.5})`} />
    <circle r={10} fill={TINTA} />
  </g>
);

/** Globo sobre tubo */
const Globo: React.FC<{ x: number; y: number; a: number }> = ({ x, y, a }) => (
  <g transform={`translate(${x},${y})`}>
    <rect x={-14} y={0} width={28} height={260} fill="#8a96a8" {...st} />
    <ellipse cx={0} cy={-60 * a - 30} rx={40 + 70 * a} ry={46 + 80 * a} fill={ROSA} {...st} strokeWidth={7} />
    <ellipse cx={-16 - 20 * a} cy={-80 * a - 40} rx={10 + 8 * a} ry={16 + 12 * a} fill="#fff" opacity={0.45} />
  </g>
);

/** Flechas que giran (ciclo) sobre una cabeza */
const Ciclo: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s}) rotate(${f * 6})`}>
      <path d="M-40,0 A40,40 0 0 1 40,0" fill="none" stroke="#2a9d8f" strokeWidth={12} strokeLinecap="round" />
      <path d="M40,0 A40,40 0 0 1 -40,0" fill="none" stroke="#e76f51" strokeWidth={12} strokeLinecap="round" />
      <path d="M28,-10 L54,-10 L40,14 Z" fill="#2a9d8f" stroke={TINTA} strokeWidth={3} />
      <path d="M-28,10 L-54,10 L-40,-14 Z" fill="#e76f51" stroke={TINTA} strokeWidth={3} />
    </g>
  );
};

// =============== planos ===============
const P1: React.FC = () => { // Ahora mismo respiras casi solo por un lado de la nariz.
  const f = useCurrentFrame();
  const z = ip(f, [0, 8, 115], [0.9, 1.25, 1.12]);
  const X = 540, Y = 1050, S = 4.2;
  const [l, r] = fosas(X, Y, S);
  return (
    <PStage>
      <PCam cx={540} cy={1150} s={z} ruido={f < 14 ? 3 : 1}>
        <Pasillo vy={760} fluo={1} />
        <CabezaNariz x={X} y={Y} s={S} expr="alerta" eyeSize={ip(f, [0, 20], [1, 1.25])} mirada={[0, 0.6]} />
        <Aire x={l[0]} y={l[1]} dir={110} fuerza={1} s={2.2} />
        <Aire x={r[0]} y={r[1]} dir={70} fuerza={0.15} s={2.2} seed={3} />
        <Oscuridad luces={[{ tipo: 'punto', x: 540, y: 1100, r: 700, fuerza: 0.9 }]} />
      </PCam>
    </PStage>
  );
};

const P2: React.FC = () => { // Tápate un orificio y luego el otro: uno deja pasar más aire.
  const f = useCurrentFrame();
  const cambia = f > 45;
  const X = 540, Y = 1000, S = 3.4;
  const [l, r] = fosas(X, Y, S);
  return (
    <PStage>
      <PCam cx={540} cy={1120} s={ip(f, [0, 132], [1.05, 1.15])}>
        <Pasillo vy={760} fluo={1} />
        <CabezaNariz x={X} y={Y} s={S} expr={cambia ? 'alerta' : 'neutral'} mirada={[0, 0.8]} />
        {!cambia ? <><Dedo x0={820} y0={1950} x={r[0]} y={r[1] - 20} s={1.4} /><Aire x={l[0]} y={l[1]} dir={110} fuerza={1} s={1.8} /></>
          : <><Dedo x0={260} y0={1950} x={l[0]} y={l[1] - 20} s={1.4} /><Aire x={r[0]} y={r[1]} dir={70} fuerza={0.2} s={1.8} /></>}
        {cambia && f > 70 && <Alerta x={760} y={720} s={1.2 * pop(f, 70)} />}
        <Oscuridad luces={[{ tipo: 'punto', x: 540, y: 1100, r: 700, fuerza: 0.9 }]} />
      </PCam>
    </PStage>
  );
};

const P3: React.FC = () => { // Se llama ciclo nasal, y le pasa a cuatro de cada cinco adultos.
  const f = useCurrentFrame();
  return (
    <PStage>
      <PCam cx={540} cy={1180} s={ip(f, [0, 144], [1.0, 1.08])}>
        <Pasillo vy={760} fluo={1} />
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <Palito x={140 + i * 200} y={1700} s={0.7} turn={(i - 2) * 0.2} expr={i === 2 ? 'neutral' : 'alerta'} phase={0} />
            {i !== 2 && f > 60 + i * 8 && <Ciclo x={140 + i * 200} y={1700 - 0.7 * 414 - 110} s={0.9 * pop(f, 60 + i * 8)} />}
          </g>
        ))}
        <Oscuridad luces={[{ tipo: 'punto', x: 540, y: 1450, r: 800, fuerza: 0.9 }]} />
        {f > 70 && <Cifra x={540} y={1020} texto="4 / 5" s={0.7 * pop(f, 70)} />}
      </PCam>
    </PStage>
  );
};

const P4: React.FC = () => { // Dentro de tu nariz hay unas almohadillas que se llenan de sangre.
  const f = useCurrentFrame();
  const p = { x: 540, y: 1740, s: 0.62, aim: -60 - Math.sin(f / 20) * 30, torch: true, mochila: true, expr: (f > 40 ? 'alerta' : 'neutral') as Expr, eyeSize: f > 40 ? 1.3 : 1, phase: f / 46, walk: f < 40 ? 1 : 0 };
  const [lx, ly] = puntaLinterna(p);
  return (
    <PStage bg="#2a0814">
      <PCam cx={540} cy={ip(f, [0, 111], [1300, 1180])} s={ip(f, [0, 111], [1.1, 1.0])}>
        <Cueva l={ip(f, [20, 90], [0.3, 0.9])} r={0.3} sangre={f > 30} />
        <Palito {...p} />
        <Oscuridad luces={[{ tipo: 'cono', x: lx, y: ly, ang: p.aim, largo: 1100, abre: 22 }, { tipo: 'punto', x: 540, y: 1790, r: 420, fuerza: 0.8 }]} opacidad={0.55} forzar />
        <Polvo x0={200} y0={700} w={700} h={900} n={30} />
      </PCam>
    </PStage>
  );
};

const P5: React.FC = () => { // Tu cerebro infla una y desinfla la otra, como dos globos.
  const f = useCurrentFrame();
  const a = ip(f, [20, 70], [1, 0]);
  const palanca = ip(f, [14, 24], [0, 1]);
  return (
    <PStage>
      <PCam cx={540} cy={1180} s={ip(f, [0, 124], [1.0, 1.08])}>
        {/* sala de máquinas dentro de la cabeza */}
        <rect x={-400} y={-400} width={1880} height={2800} fill="#8ecae6" />
        <path d="M-200,520 Q540,380 1280,520 L1280,1500 L-200,1500 Z" fill="#a9d6ec" {...st} />
        {Array.from({ length: 6 }).map((_, i) => <circle key={i} cx={60 + i * 190} cy={600} r={14} fill={i % 2 ? '#e76f51' : '#ffd23f'} {...st} strokeWidth={4} />)}
        <rect x={-400} y={1500} width={1880} height={900} fill="#ffb703" {...st} />
        <Globo x={700} y={1180} a={a} />
        <Globo x={920} y={1180} a={1 - a} />
        <path d="M700,1440 L700,1500 M920,1440 L920,1500 M560,1500 L1000,1500" stroke="#8a96a8" strokeWidth={22} />
        {/* consola y palanca */}
        <rect x={200} y={1380} width={300} height={140} rx={14} fill="#5a6a7a" {...st} />
        <g transform={`translate(450,1390) rotate(${-40 + palanca * 80})`}><line x1={0} y1={0} x2={0} y2={-130} stroke={TINTA} strokeWidth={12} strokeLinecap="round" /><circle cx={0} cy={-130} r={22} fill="#e63946" {...st} /></g>
        <Palito x={260} y={1700} s={0.8} aim={-20 + palanca * 30} expr="alerta" turn={0.4} />
        <Oscuridad luces={[{ tipo: 'punto', x: 600, y: 1250, r: 800, fuerza: 0.9 }]} />
      </PCam>
    </PStage>
  );
};

const P6: React.FC = () => { // Cada dos a seis horas, cambian de turno.
  const f = useCurrentFrame();
  const t = ip(f, [10, 70], [0, 1]);
  return (
    <PStage bg="#2a0814">
      <PCam cx={540} cy={1180} s={ip(f, [0, 89], [0.95, 1.0])}>
        <Cueva l={0.9 - 0.75 * t} r={0.15 + 0.75 * t} casco />
        <RelojP x={540} y={720} min={lin(f, [0, 89], [0, 240])} s={0.9} />
        <Oscuridad luces={[{ tipo: 'punto', x: 540, y: 1000, r: 900, fuerza: 0.9 }]} />
        {f > 20 && <Cifra x={830} y={760} texto="2-6" s={0.42 * pop(f, 20)} />}
      </PCam>
    </PStage>
  );
};

const P7: React.FC = () => { // Así, el lado que descansa recupera humedad, y tu nariz no se reseca.
  const f = useCurrentFrame();
  const p = { x: 700, y: 1740, s: 0.55, aim: -120, torch: true, mochila: true, expr: 'alivio' as Expr, turn: -0.4 };
  const [lx, ly] = puntaLinterna(p);
  return (
    <PStage bg="#2a0814">
      <PCam cx={ip(f, [0, 135], [540, 420])} cy={1200} s={ip(f, [0, 135], [1.0, 1.2])}>
        <Cueva l={0.15} r={0.9} duerme="l" humedad={pop(f, 20)} />
        <Palito {...p} />
        {[0, 1, 2].map((k) => { const q = ((f + k * 20) % 60) / 60; return <path key={k} transform={`translate(${300 + q * 60},${820 - q * 120}) scale(${0.6 + q})`} d="M0,0 h26 l-26,26 h26" fill="none" stroke="#fff" strokeWidth={6} opacity={1 - q} strokeLinejoin="round" />; })}
        <Oscuridad luces={[{ tipo: 'cono', x: lx, y: ly, ang: p.aim, largo: 1100, abre: 22 }, { tipo: 'punto', x: 540, y: 1790, r: 420, fuerza: 0.8 }]} opacidad={0.55} forzar />
      </PCam>
    </PStage>
  );
};

const P8: React.FC = () => { // Y al acostarte de lado, la gravedad tapa justo el orificio de abajo.
  const f = useCurrentFrame();
  const burb = pop(f, 40);
  return (
    <PStage>
      <PCam cx={540} cy={1150} s={ip(f, [0, 129], [1.0, 1.08])}>
        <RecamaraOscura>
          <CamaAcostado hx={300} hy={1300} expr="dormido" />
        </RecamaraOscura>
        <Oscuridad luces={[{ tipo: 'punto', x: 790, y: 480, r: 500, fuerza: 0.8 }, { tipo: 'punto', x: 400, y: 1250, r: 500, fuerza: 0.7 }]} />
        {burb > 0 && (
          <g transform={`translate(560,780) scale(${burb})`}>
            {[[-200, 330, 14], [-140, 250, 22]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill="#fff" {...st} strokeWidth={4} />)}
            <circle r={210} fill="#fff" {...st} />
            <clipPath id="burbNariz"><circle r={200} /></clipPath>
            <g clipPath="url(#burbNariz)"><g transform="rotate(-90) scale(0.26) translate(-540,-1080)"><Cueva l={0.2} r={ip(f, [50, 100], [0.3, 1])} /></g></g>
          </g>
        )}
        {f > 70 && <FlechaAbajo x={900} y={900} s={0.8 * pop(f, 70)} />}
      </PCam>
    </PStage>
  );
};

const P9: React.FC = () => { // No estás enfermo: es tu nariz trabajando por turnos.
  const f = useCurrentFrame();
  return (
    <PStage>
      <PCam cx={540} cy={1200} s={ip(f, [0, 113], [1.1, 1.18])}>
        <Pasillo vy={760} fluo={1} />
        <Palito x={420} y={1720} s={1.1} expr="alivio" turn={0.3} armUp={1} />
        <g transform={`translate(800,1250) rotate(20) scale(${pop(f, 6)})`}>
          <rect x={-26} y={-200} width={52} height={330} rx={26} fill="#f4f6f8" {...st} />
          <rect x={-10} y={-60} width={20} height={170} rx={10} fill="#e63946" />
          <circle cx={0} cy={150} r={44} fill="#e63946" {...st} />
        </g>
        {f > 40 && <g transform={`translate(800,930) scale(${pop(f, 40)})`}><circle r={70} fill="#2a9d8f" {...st} /><path d="M-30,0 l20,24 l40,-46" fill="none" stroke={TINTA} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" /></g>}
        <Oscuridad luces={[{ tipo: 'punto', x: 540, y: 1350, r: 800, fuerza: 0.9 }]} />
      </PCam>
    </PStage>
  );
};

const P10: React.FC = () => { // Pero si un lado vive tapado siempre, ahí sí, ve al médico.
  const f = useCurrentFrame();
  const walk = f > 40 ? 1 : 0;
  const ph = Math.max(0, f - 40) / 46;
  const x = 300 + ph * 150;
  return (
    <PStage>
      <PCam cx={ip(f, [0, 132], [500, 640])} cy={1200} s={ip(f, [0, 132], [1.05, 1.12])}>
        <Pasillo vy={760} fluo={1} />
        {/* puerta del consultorio con cruz */}
        <rect x={720} y={980} width={260} height={720} fill="#f4f0e6" {...st} />
        <circle cx={940} cy={1360} r={12} fill="#c8a040" stroke={TINTA} strokeWidth={3} />
        <g transform="translate(850,1120)"><rect x={-60} y={-60} width={120} height={120} rx={14} fill="#fff" {...st} /><path d="M-36,0 L36,0 M0,-36 L0,36" stroke="#e63946" strokeWidth={22} /></g>
        <Palito x={x} y={1720} s={0.95} phase={ph} walk={walk} expr="alerta" sudor turn={0.6} />
        {f < 40 && <Ondas x={x + 10} y={1720 - 0.95 * 394} s={0.9} c="#fff" />}
        <Oscuridad luces={[{ tipo: 'punto', x: 600, y: 1350, r: 800, fuerza: 0.9 }]} />
      </PCam>
    </PStage>
  );
};

const P11: React.FC = () => { // Así que tu nariz no está fallando... solo está haciendo su cambio de turno.
  const f = useCurrentFrame();
  const choca = ip(f, [70, 95], [0, 1]);
  const burb = pop(f, 30);
  return (
    <PStage>
      <PCam cx={540} cy={ip(f, [0, 172], [1250, 1180])} s={ip(f, [0, 172], [1.2, 1.1])}>
        <Pasillo vy={760} fluo={1} />
        <CabezaNariz x={400} y={1320} s={2.2} expr="alivio" mirada={[0.8, -0.6]} />
        {burb > 0 && (
          <g transform={`translate(780,860) scale(${burb})`}>
            {[[-150, 250, 14], [-110, 180, 22]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill="#fff" {...st} strokeWidth={4} />)}
            <ellipse rx={220} ry={170} fill="#fff" {...st} />
            {[-1, 1].map((sg) => (
              <g key={sg} transform={`translate(${sg * (80 - choca * 26)},10) rotate(${sg * (10 - choca * 25)}) scale(0.4)`}>
                <Almohadilla x={0} y={0} inf={0.6} casco />
              </g>
            ))}
            {choca > 0.9 && [0, 1, 2, 3].map((k) => <line key={k} x1={0} y1={-90} x2={Math.cos(k * 1.2 - 2.6) * 80} y2={-90 + Math.sin(k * 1.2 - 2.6) * 80} stroke="#ffd23f" strokeWidth={9} strokeLinecap="round" />)}
          </g>
        )}
        <Oscuridad luces={[{ tipo: 'punto', x: 540, y: 1150, r: 800, fuerza: 0.9 }]} />
      </PCam>
    </PStage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [115, P2, 'barrido'], [247, P3, 'iris'], [391, P4, 'zoom'], [502, P5, 'destello'], [626, P6, 'zoom'],
  [715, P7, 'fundido'], [850, P8, 'barrido'], [979, P9, 'destello'], [1092, P10, 'empuje'], [1224, P11, 'zoom'],
];
const CLAVES = ['lado', 'aire.', 'ciclo', 'cuatro', 'almohadillas', 'globos.', 'turno.', 'humedad,', 'gravedad', 'enfermo:', 'turnos.', 'médico.', 'fallando...', 'cambio'];

export const Componente: React.FC = () => <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />;
