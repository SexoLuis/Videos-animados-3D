/**
 * Cómo crece el bambú (2026-12-03) — video SIN AUDIO (pedido del usuario), 35 s.
 * Sin narración: los textos en pantalla usan el estilo de subtítulos de la fábrica, con tiempos de lectura fijos
 * (palabras_elevenlabs.json generado a mano; narracion.mp3 es silencio solo para que la fábrica funcione; el MP4 final va sin pista de audio).
 * Protagonista: Tito. Bambú = pasto gigante; rizoma bajo tierra; brote con su grosor final; meristemo intercalar en cada nudo;
 * todos los entrenudos se alargan a la vez; altura completa en 1-2 meses; luego solo se endurece.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Video, PlanoDef, mix } from '../../lib/base';
import { Persona, REPARTO } from '../../lib/Reparto';
import { Ojitos, Boquita } from '../../lib/Cuerpo';
import { Cifra } from '../../lib/Utileria';
import tiempos from './tiempos.json';

export const TOTAL = 1050;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const TITO = REPARTO.nino;
const VERDE = '#5fbf4a', VERDE_S = '#3f9a36', VERDE_L = '#9fe07a';

// ---------- escenario ----------
/** Jardín con cielo, sol que se mueve (dia 0-1 = posición), cerros, cerca, pasto. corte = muestra el suelo por dentro */
const Jardin: React.FC<{ suelo?: number; corte?: boolean; dia?: number; children?: React.ReactNode; bajo?: React.ReactNode }> = ({ suelo = 1450, corte = false, dia = 0.35, children, bajo }) => {
  const f = useCurrentFrame();
  const noche = Math.max(0, Math.sin(dia * Math.PI * 2 - Math.PI / 2)) ** 0.5 * 0.0 + (dia % 1 > 0.75 || dia % 1 < 0.05 ? 0.6 : 0);
  const cielo = mix('#8ad4ff', '#1b2a55', noche);
  const sx = -200 + (dia % 1) * 1480, sy = 700 - Math.sin((dia % 1) * Math.PI) * 340;
  return (
    <g>
      <defs><linearGradient id="cieloB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={mix(cielo, '#000000', 0.15)} /><stop offset="1" stopColor={mix(cielo, '#ffffff', 0.35)} /></linearGradient></defs>
      <rect x={-600} y={-2400} width={2280} height={suelo + 2500} fill={mix(cielo, '#000000', 0.08)} />
      <rect x={-600} y={suelo - 700} width={2280} height={700} fill={mix(cielo, '#ffffff', 0.3)} opacity={0.6} />
      <circle cx={sx} cy={sy} r={70} fill="#ffd23f" {...P} />
      <circle cx={sx} cy={sy} r={110} fill="#ffd23f" opacity={0.2} />
      {[0, 1, 2].map((k) => <g key={k} transform={`translate(${((f * (0.6 + k * 0.3) + k * 400) % 1600) - 300},${560 + k * 90})`}><ellipse rx={90} ry={34} fill="#fff" {...P} strokeWidth={4} /><ellipse cx={50} cy={-20} rx={56} ry={30} fill="#fff" stroke={INK} strokeWidth={4} /><ellipse cx={30} cy={2} rx={80} ry={26} fill="#fff" /></g>)}
      {/* cerros */}
      <path d={`M-600,${suelo - 160} Q-200,${suelo - 420} 200,${suelo - 200} Q520,${suelo - 380} 860,${suelo - 220} Q1200,${suelo - 400} 1680,${suelo - 180} L1680,${suelo} L-600,${suelo} Z`} fill="#7ac0a0" {...P} />
      <path d={`M-600,${suelo - 60} Q0,${suelo - 200} 540,${suelo - 90} Q1000,${suelo - 180} 1680,${suelo - 70} L1680,${suelo} L-600,${suelo} Z`} fill="#5aa880" {...P} />
      {/* cerca */}
      {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${-300 + i * 140},${suelo - 10} l0,-150 l22,-26 l22,26 l0,150 Z`} fill="#f4e0c0" stroke={INK} strokeWidth={4} />)}
      <rect x={-600} y={suelo - 130} width={2280} height={20} fill="#e8d0a8" stroke={INK} strokeWidth={4} />
      <rect x={-600} y={suelo - 60} width={2280} height={20} fill="#e8d0a8" stroke={INK} strokeWidth={4} />
      {/* suelo */}
      {corte ? (
        <g>
          <rect x={-600} y={suelo} width={2280} height={1400} fill="#8a5a3a" {...P} />
          <rect x={-600} y={suelo + 420} width={2280} height={1000} fill="#6a4228" />
          {Array.from({ length: 22 }).map((_, i) => <ellipse key={i} cx={-500 + rnd(i) * 2100} cy={suelo + 60 + rnd(i + 4) * 800} rx={14 + rnd(i + 2) * 22} ry={10 + rnd(i + 3) * 14} fill="#a8a0a0" stroke={INK} strokeWidth={3} />)}
          {/* lombriz */}
          <path d={`M${200 + Math.sin(f / 20) * 30},${suelo + 640} q30,-24 60,0 q30,24 60,0 q30,-24 60,0`} fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" />
          <path d={`M${200 + Math.sin(f / 20) * 30},${suelo + 640} q30,-24 60,0 q30,24 60,0 q30,-24 60,0`} fill="none" stroke="#ff8ab0" strokeWidth={13} strokeLinecap="round" />
          {bajo}
        </g>
      ) : (
        <rect x={-600} y={suelo} width={2280} height={1400} fill="#4caf50" {...P} />
      )}
      <rect x={-600} y={suelo - 6} width={2280} height={26} fill="#6ccf5a" {...P} strokeWidth={4} />
      {Array.from({ length: 40 }).map((_, i) => <path key={'p' + i} d={`M${-500 + i * 56},${suelo + 4} l8,-30 l6,26 l8,-22 l4,26`} fill="none" stroke="#3f9a36" strokeWidth={5} strokeLinecap="round" />)}
      {children}
    </g>
  );
};

// ---------- bambú ----------
/** Caña de bambú desde la base (x,y) hacia arriba. segs = altura de cada entrenudo. c = color. hojas en la punta. */
const Bambu: React.FC<{ x: number; y: number; segs: number[]; w?: number; c?: string; hojas?: number; zonas?: number; corte?: boolean }> = ({ x, y, segs, w = 70, c = VERDE, hojas = 1, zonas = 0, corte = false }) => {
  const f = useCurrentFrame();
  let yy = y;
  const partes = segs.map((h, i) => {
    const y0 = yy - h; const r = (
      <g key={i}>
        <rect x={x - w / 2} y={y0} width={w} height={h} fill={corte ? '#f4e8c8' : c} {...P} strokeWidth={5} />
        {!corte && <rect x={x - w / 2 + 10} y={y0 + 6} width={w * 0.16} height={Math.max(0, h - 12)} rx={4} fill="#fff" opacity={0.35} />}
        {!corte && <rect x={x + w / 2 - w * 0.25} y={y0 + 4} width={w * 0.2} height={Math.max(0, h - 8)} fill="#000" opacity={0.12} />}
        {corte && <rect x={x - w / 2 + 8} y={y0 + 6} width={w - 16} height={Math.max(0, h - 12)} fill="#fffaf0" />}
      </g>
    );
    yy = y0; return r;
  });
  // nudos
  let ny = y;
  const nudos = segs.map((h, i) => {
    ny -= h;
    const brillo = zonas > 0 ? (0.5 + 0.5 * Math.sin(f / 4 + i)) * zonas : 0;
    return (
      <g key={'n' + i}>
        {brillo > 0 && <ellipse cx={x} cy={ny + 10} rx={w * 0.9} ry={22} fill="#b8ff5a" opacity={0.45 * brillo} />}
        <rect x={x - w / 2 - 6} y={ny - 6} width={w + 12} height={14} rx={7} fill={zonas > 0 ? mix(mix(c, '#000000', 0.15), '#c8ff6a', brillo) : mix(c, '#000000', 0.15)} {...P} strokeWidth={4} />
      </g>
    );
  });
  const top = yy;
  return (
    <g>
      {partes}
      {nudos}
      {hojas > 0 && [[-1, 0], [1, 30], [-1, 70], [1, 110]].map(([sg, dy], i) => {
        const sw = Math.sin(f / 14 + i) * 5;
        return (
          <g key={'h' + i} transform={`translate(${x},${top + dy + 20}) rotate(${sw}) scale(${hojas})`}>
            <path d={`M0,0 L${sg * 90},-40`} stroke={INK} strokeWidth={9} strokeLinecap="round" />
            <path d={`M0,0 L${sg * 90},-40`} stroke={mix(c, '#000000', 0.1)} strokeWidth={4} strokeLinecap="round" />
            {[0, 1, 2].map((k) => <path key={k} transform={`translate(${sg * (40 + k * 24)},${-18 - k * 10}) rotate(${sg * (30 + k * 20)})`} d={`M0,0 Q${sg * 40},-16 ${sg * 110},0 Q${sg * 40},16 0,0 Z`} fill={k % 2 ? VERDE_L : '#7ed957'} stroke={INK} strokeWidth={4} />)}
          </g>
        );
      })}
    </g>
  );
};
const suma = (a: number[]) => a.reduce((s, v) => s + v, 0);

/** Brote: cono con vainas superpuestas. (x,y) base; h altura; w ancho de base */
const Brote: React.FC<{ x: number; y: number; h: number; w?: number; ojos?: boolean }> = ({ x, y, h, w = 70, ojos = true }) => (
  <g>
    {[0, 1, 2, 3].map((k) => {
      const yb = y - (h * k) / 4.5, wb = w * (1 - k * 0.2) * 0.55;
      return <path key={k} d={`M${x - wb - 8},${yb} Q${x - wb * 0.6},${yb - h * 0.5} ${x},${y - h} Q${x + wb * 0.6},${yb - h * 0.5} ${x + wb + 8},${yb} Z`} fill={['#8a6a3a', '#a8804a', '#7ab04a', '#9ad06a'][k]} {...P} strokeWidth={5} />;
    })}
    {ojos && <g transform={`translate(${x},${y - h * 0.3})`}><Ojitos y={0} sep={14} r={10} tipo="feliz" piel="#8a6a3a" /></g>}
  </g>
);

/** Rizoma: tallo horizontal con nudos y raíces; prog 0-1 lo dibuja de izquierda a derecha */
const Rizoma: React.FC<{ x0: number; x1: number; y: number; prog?: number; grosor?: number; azucar?: number }> = ({ x0, x1, y, prog = 1, grosor = 34, azucar = 0 }) => {
  const f = useCurrentFrame();
  const xe = x0 + (x1 - x0) * prog;
  const n = Math.floor((xe - x0) / 120);
  return (
    <g>
      {Array.from({ length: n + 1 }).map((_, i) => {
        const nx = x0 + i * 120;
        return <g key={i}>{[-1, 0, 1].map((k) => <path key={k} d={`M${nx},${y + grosor / 2} q${k * 20},60 ${k * 40 + 10},${110 + rnd(i * 3 + k) * 60}`} fill="none" stroke="#e8d0a0" strokeWidth={5} strokeLinecap="round" />)}</g>;
      })}
      <path d={`M${x0},${y} L${xe},${y + Math.sin(prog * 3) * 6}`} stroke={INK} strokeWidth={grosor + 10} strokeLinecap="round" />
      <path d={`M${x0},${y} L${xe},${y + Math.sin(prog * 3) * 6}`} stroke="#e8c890" strokeWidth={grosor} strokeLinecap="round" />
      {Array.from({ length: n + 1 }).map((_, i) => <line key={'n' + i} x1={x0 + i * 120} x2={x0 + i * 120} y1={y - grosor / 2 - 4} y2={y + grosor / 2 + 4} stroke={INK} strokeWidth={6} />)}
      {azucar > 0 && Array.from({ length: 6 }).map((_, k) => {
        const p = ((f * 4 + k * 70) % Math.max(1, xe - x0));
        return <g key={'a' + k} transform={`translate(${x0 + p},${y}) scale(${azucar})`}><rect x={-12} y={-12} width={24} height={24} rx={4} fill="#fff" stroke={INK} strokeWidth={3} /><circle cx={-4} cy={-2} r={2.5} fill={INK} /><circle cx={4} cy={-2} r={2.5} fill={INK} /></g>;
      })}
    </g>
  );
};

/** Batería con nivel */
const Bateria: React.FC<{ x: number; y: number; s?: number; n: number }> = ({ x, y, s = 1, n }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-150} y={-70} width={300} height={140} rx={20} fill="#2a2a36" {...P} />
    <rect x={150} y={-30} width={30} height={60} rx={8} fill="#2a2a36" {...P} />
    {[0, 1, 2, 3].map((k) => <rect key={k} x={-128 + k * 66} y={-48} width={54} height={96} rx={8} fill={k < Math.round(n * 4) ? '#7ed957' : '#3a3a4a'} stroke={INK} strokeWidth={3} />)}
  </g>
);

/** Equis roja */
const Equis: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {[45, -45].map((a) => <rect key={a} x={-110} y={-24} width={220} height={48} rx={20} fill="#ff4a4a" {...P} transform={`rotate(${a})`} />)}
  </g>
);

/** Árbol común */
const Arbol: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-30,0 L-20,-260 L20,-260 L30,0 Z" fill="#8a5a3a" {...P} />
    {[[-80, -300, 110], [70, -320, 120], [0, -420, 140]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill="#3f9a36" {...P} />)}
  </g>
);

/** Matita de pasto con ojitos */
const Pasto: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {[-30, -10, 10, 30].map((dx, i) => <path key={i} d={`M${dx},0 Q${dx + Math.sin(f / 10 + i) * 10},-90 ${dx * 2.2},-170`} fill="none" stroke={INK} strokeWidth={20} strokeLinecap="round" />)}
      {[-30, -10, 10, 30].map((dx, i) => <path key={'v' + i} d={`M${dx},0 Q${dx + Math.sin(f / 10 + i) * 10},-90 ${dx * 2.2},-170`} fill="none" stroke="#7ed957" strokeWidth={11} strokeLinecap="round" />)}
      <ellipse cx={0} cy={-30} rx={44} ry={34} fill="#7ed957" {...P} strokeWidth={4} />
      <Ojitos y={-34} sep={14} r={9} tipo="feliz" piel="#7ed957" />
    </g>
  );
};

/** Telescopio: L = 0 cerrado → 1 extendido */
const Telescopio: React.FC<{ x: number; y: number; s?: number; L: number }> = ({ x, y, s = 1, L }) => (
  <g transform={`translate(${x},${y}) rotate(-90) scale(${s})`}>
    {[0, 1, 2, 3].map((k) => <rect key={k} x={k * (20 + L * 80)} y={-40 + k * 6} width={110} height={80 - k * 12} rx={10} fill={['#c89a4a', '#d8aa5a', '#e8ba6a', '#f8ca7a'][k]} {...P} strokeWidth={5} />)}
  </g>
);

/** Calendario con días */
const Calendario: React.FC<{ x: number; y: number; s?: number; dias: number }> = ({ x, y, s = 1, dias }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-140} y={-150} width={280} height={300} rx={20} fill="#f4f1ea" {...P} />
    <path d="M-140,-80 L-140,-130 Q-140,-150 -120,-150 L120,-150 Q140,-150 140,-130 L140,-80 Z" fill="#e8453a" {...P} />
    {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={-110 + (i % 4) * 56} y={-60 + Math.floor(i / 4) * 64} width={44} height={50} rx={6} fill={i < (dias / 60) * 12 ? '#7ed957' : '#e4e0d4'} stroke={INK} strokeWidth={3} />)}
  </g>
);

// =============== planos ===============
const P1: React.FC = () => { // El bambú puede crecer casi un metro en un solo día.
  const f = useCurrentFrame() * 1.185;
  const t = ip(f, [10, 150], [0, 1], (x) => x);
  const segs = Array.from({ length: 8 }).map((_, i) => Math.max(0, Math.min(1, t * 8 - i)) * 110);
  const z = f < 8 ? ip(f, [0, 8], [0.9, 1.15]) : ip(f, [8, 160], [1.15, 1.0]);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={560} cy={ip(f, [0, 160], [1250, 1100])} s={z}>
        <Jardin dia={0.15 + t * 0.7}>
          {/* regla */}
          <g transform="translate(900,1450)">
            <rect x={-30} y={-880} width={60} height={880} fill="#ffd23f" {...P} />
            {Array.from({ length: 11 }).map((_, i) => <line key={i} x1={-30} x2={i % 5 === 0 ? 20 : 0} y1={-i * 80} y2={-i * 80} stroke={INK} strokeWidth={5} />)}
          </g>
          <Bambu x={700} y={1450} segs={segs} hojas={t > 0.15 ? 0.9 : 0} />
          {t < 0.15 && <Brote x={700} y={1450} h={60 + t * 300} />}
          <Persona r={TITO} x={330} y={1420} s={0.8} cabeza={{ boca: 'o', cejas: 'arriba', mira: [0.8, -1] }}
            brazoD={{ e: [220, 40], m: [300, -140], mano: 'señala' }} />
        </Jardin>
        {f > 100 && <Cifra x={720} y={800} texto="1 m" s={0.7 * pop(f, 100)} />}
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // Y no es un árbol: es un pasto gigante.
  const f = useCurrentFrame() * 1.123;
  const segs = Array(8).fill(110);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1150} s={ip(f, [0, 137], [1.0, 1.06])}>
        <Jardin dia={0.4}>
          <Arbol x={230} y={1450} s={0.9} />
          {f > 30 && <Equis x={230} y={1100} s={0.8 * pop(f, 30)} />}
          <Bambu x={820} y={1450} segs={segs.slice(0, 7)} />
          {f > 60 && <Pasto x={540} y={1450} s={1.2 * pop(f, 60)} />}
          {f > 70 && <g transform={`translate(660,1340) scale(${pop(f, 70)})`}><rect x={-34} y={-24} width={68} height={14} rx={7} fill="#fff" stroke={INK} strokeWidth={4} /><rect x={-34} y={10} width={68} height={14} rx={7} fill="#fff" stroke={INK} strokeWidth={4} /></g>}
        </Jardin>
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // Primero, bajo tierra, arma una red de tallos y raíces.
  const f = useCurrentFrame();
  const prog = ip(f, [10, 130], [0.05, 1]);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 147], [1100, 1400])} s={ip(f, [0, 147], [1.0, 1.1])}>
        <Jardin suelo={1250} corte dia={0.45} bajo={<>
          <Rizoma x0={-100} x1={1200} y={1600} prog={prog} />
          <Rizoma x0={300} x1={900} y={1820} prog={Math.max(0, prog * 1.4 - 0.4)} grosor={28} />
          <path d={`M${300},1600 L300,1820`} stroke={INK} strokeWidth={30} strokeLinecap="round" opacity={prog > 0.5 ? 1 : 0} />
          <path d={`M${300},1600 L300,1820`} stroke="#e8c890" strokeWidth={22} strokeLinecap="round" opacity={prog > 0.5 ? 1 : 0} />
        </>}>
          <Persona r={TITO} x={760} y={1220} s={0.7} cabeza={{ boca: 'o', cejas: 'arriba', mira: [-0.5, 1] }}
            brazoI={{ e: [-200, 120], m: [-140, 260], mano: 'señala' }} />
        </Jardin>
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // Esa red guarda azúcares, como una batería.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1500} s={ip(f, [0, 116], [1.3, 1.4])}>
        <Jardin suelo={1250} corte dia={0.5} bajo={<>
          <Rizoma x0={-100} x1={1200} y={1600} azucar={pop(f, 10)} />
          <Rizoma x0={300} x1={900} y={1820} grosor={28} azucar={pop(f, 20)} />
        </>} />
        <Bateria x={540} y={1380} s={0.8 * pop(f, 30)} n={ip(f, [30, 100], [0.25, 1])} />
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // Luego sale un brote que ya trae su grosor final.
  const f = useCurrentFrame() * 1.301;
  const sube = ip(f, [6, 40], [0, 1]);
  const mide = pop(f, 70);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1250} s={ip(f, [0, 147], [1.25, 1.35])}>
        <Jardin suelo={1450} corte dia={0.55} bajo={<Rizoma x0={-100} x1={1200} y={1650} />}>
          {/* silueta punteada del bambú adulto: mismo ancho */}
          <rect x={505} y={500} width={70} height={950} fill="none" stroke="#fff" strokeWidth={5} strokeDasharray="18 14" opacity={mide * 0.8} />
          <g transform={`translate(0,${(1 - sube) * 160})`}><Brote x={540} y={1450} h={220} w={90} /></g>
          <path d="M540,1460 L540,1650" stroke={INK} strokeWidth={24} />
          <path d="M540,1460 L540,1650" stroke="#e8c890" strokeWidth={16} />
          {/* vernier */}
          {mide > 0 && <g transform={`translate(540,1300) scale(${mide})`}>
            <rect x={-80} y={-14} width={160} height={28} fill="#c8ccd8" {...P} strokeWidth={4} />
            <rect x={-42} y={-14} width={10} height={70} fill="#c8ccd8" stroke={INK} strokeWidth={4} />
            <rect x={32} y={-14} width={10} height={70} fill="#c8ccd8" stroke={INK} strokeWidth={4} />
          </g>}
          <Persona r={TITO} x={250} y={1420} s={0.75} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [1, 0.3] }} />
        </Jardin>
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // Por dentro tiene muchos pisos, como un telescopio cerrado.
  const f = useCurrentFrame() * 1.223;
  const segs = Array(9).fill(22);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1250} s={ip(f, [0, 137], [1.4, 1.5])}>
        <Jardin suelo={1450} dia={0.6}>
          <Brote x={430} y={1450} h={300} w={120} ojos={false} />
          {/* corte: el interior con pisos apretados */}
          <g opacity={pop(f, 10)}>
            <clipPath id="corteBrote"><path d="M370,1450 Q390,1250 430,1150 Q470,1250 490,1450 Z" /></clipPath>
            <g clipPath="url(#corteBrote)"><Bambu x={430} y={1450} segs={segs} w={120} hojas={0} corte /></g>
          </g>
          <Telescopio x={720} y={1440} s={1.1} L={0} />
          {f > 60 && <path d="M560,1300 q40,-30 80,0" fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" />}
        </Jardin>
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // Cada nudo tiene su propia zona de crecimiento.
  const f = useCurrentFrame();
  const segs = Array(7).fill(120);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 126], [1300, 1050])} s={1.25}>
        <Jardin suelo={1450} dia={0.62}>
          <Bambu x={540} y={1450} segs={segs} w={110} hojas={0} zonas={pop(f, 10)} />
          {Array.from({ length: 7 }).map((_, i) => f > 20 + i * 8 && (
            <g key={i} transform={`translate(${540 + 110},${1450 - (i + 1) * 120 + 4}) scale(${pop(f, 20 + i * 8) * 0.8})`}>
              <path d="M0,0 L40,-10" stroke={INK} strokeWidth={5} />
              <path transform="translate(70,-14)" d="M0,-26 L7,-7 L26,0 L7,7 L0,26 L-7,7 L-26,0 L-7,-7 Z" fill="#c8ff6a" stroke={INK} strokeWidth={4} />
            </g>
          ))}
        </Jardin>
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // Todos los pisos se estiran casi a la vez.
  const f = useCurrentFrame();
  const t = ip(f, [10, 120], [0, 1]);
  const segs = Array.from({ length: 8 }).map((_, i) => 26 + t * (100 + i * 6) * Math.min(1, t * 1.4 + (7 - i) * 0.03));
  const top = 1450 - suma(segs);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={Math.min(1250, top + 450)} s={1.15}>
        <Jardin suelo={1450} dia={0.65}>
          <Bambu x={540} y={1450} segs={segs} w={90} hojas={t > 0.5 ? (t - 0.5) * 1.8 : 0} zonas={1 - t * 0.5} />
          <Telescopio x={820} y={1440} s={1.0} L={t} />
          <Persona r={TITO} x={250} y={1420} s={0.75} cabeza={{ boca: 'o', cejas: 'arriba', mira: [0.6, -1] }} />
        </Jardin>
      </Cam>
    </Stage>
  );
};

const P9: React.FC = () => { // En uno o dos meses alcanza toda su altura.
  const f = useCurrentFrame();
  const t = ip(f, [0, 110], [0, 1]);
  const dias = Math.round(t * 60);
  const segs = Array.from({ length: 14 }).map((_, i) => Math.max(0, Math.min(1, t * 14 - i)) * 110);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 137], [1150, 1000])} s={ip(f, [0, 137], [0.95, 0.8])}>
        <Jardin suelo={1450} dia={(f / 20) % 1}>
          {[180, 360, 900].map((bx, i) => <Bambu key={i} x={bx} y={1450} segs={Array(11 + i).fill(110)} w={60} c={mix(VERDE, '#8a9a3a', 0.4)} />)}
          <Bambu x={620} y={1450} segs={segs} w={70} hojas={t > 0.1 ? 1 : 0} />
          <Calendario x={300} y={1650} s={0.9} dias={dias} />
        </Jardin>
        {f > 10 && <Cifra x={760} y={1720} texto={`${dias}`} s={0.6} />}
      </Cam>
    </Stage>
  );
};

const P10: React.FC = () => { // Después ya no crece más: solo se endurece.
  const f = useCurrentFrame();
  const dura = ip(f, [20, 110], [0, 1]);
  const c = mix(VERDE, '#b8a84a', dura);
  const toc = f > 70 && f < 110 && (f % 12) < 6;
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1180} s={ip(f, [0, 127], [1.1, 1.2])}>
        <Jardin suelo={1450} dia={0.4}>
          <Bambu x={620} y={1450} segs={Array(10).fill(110)} w={90} c={c} />
          <Persona r={TITO} x={380} y={1420} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, -0.2] }}
            brazoD={{ e: [180, 40], m: [toc ? 175 : 150, -40], mano: 'puño' }} />
          {toc && [0, 1, 2].map((k) => <line key={k} x1={700} y1={1210 + k * 30 - 30} x2={760} y2={1190 + k * 40 - 40} stroke="#fff" strokeWidth={8} strokeLinecap="round" />)}
          {/* tope: línea que marca la altura final */}
          <line x1={480} x2={760} y1={1450 - 1100 - 20} y2={1450 - 1100 - 20} stroke="#ff4a4a" strokeWidth={6} strokeDasharray="20 12" opacity={pop(f, 10)} />
        </Jardin>
      </Cam>
    </Stage>
  );
};

const P11: React.FC = () => { // Y la red bajo tierra lanza el siguiente brote.
  const f = useCurrentFrame();
  const sube = ip(f, [20, 70], [0, 1]);
  const guino = f > 110;
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 189], [1400, 1250])} s={ip(f, [0, 189], [1.1, 1.0])}>
        <Jardin suelo={1450} corte dia={0.45} bajo={<>
          <Rizoma x0={-100} x1={1200} y={1650} azucar={0.8} />
          {[380, 780].map((bx) => <g key={bx}><path d={`M${bx},1460 L${bx},1650`} stroke={INK} strokeWidth={24} /><path d={`M${bx},1460 L${bx},1650`} stroke="#e8c890" strokeWidth={16} /></g>)}
        </>}>
          <Bambu x={380} y={1450} segs={Array(10).fill(110)} w={70} c={mix(VERDE, '#b8a84a', ip(f, [0, 50], [0, 0.7]))} />
          <g transform={`translate(0,${(1 - sube) * 200})`}><Brote x={780} y={1450} h={160} w={70} /></g>
          <Persona r={TITO} x={620} y={1420} s={0.8} cabeza={{ boca: 'sonrisa', cejas: guino ? 'picaro' : 'arriba', mira: guino ? [0, 0] : [0.8, 0.6], ojoGuino: guino && f < 140 }}
            brazoD={guino ? { e: [220, 40], m: [200, -110], mano: 'puño' } : undefined} />
        </Jardin>
      </Cam>
    </Stage>
  );
};

// Versión de 35 s: P3, P7 y P10 quedan fuera del montaje (la red, las zonas y el endurecimiento ya se ven en P4, P8 y P11).
const PLANOS: PlanoDef[] = [
  [0, P1], [135, P2, 'barrido'], [257, P4, 'empuje'], [370, P5, 'fundido'], [483, P6, 'iris'],
  [595, P8, 'zoom'], [727, P9, 'barrido'], [859, P11, 'destello'],
];
const CLAVES = ['metro', 'pasto', 'red', 'grosor', 'telescopio', 'nudo', 'meses', 'endurece,'];
void P3; void P7; void P10;

export const Componente: React.FC = () => <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />;
