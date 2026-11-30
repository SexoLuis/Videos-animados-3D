/**
 * ¿Por qué nos huele la boca en la mañana aunque nos lavemos los dientes? (2026-11-30)
 * 14 planos sincronizados con narracion.mp3 (44,7 s) + remate cómico sin voz hasta los 50 s.
 * Protagonista: el barbudo. Secundarias: Sofi (su pareja, nueva) y la Dra. Lupe como dentista.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, mix, INK, SW, Zzz, Gota, Video, PlanoDef } from '../../lib/base';
import { Barbudo } from '../../lib/Barbudo';
import { Persona, REPARTO, Rasgos } from '../../lib/Reparto';
import { Recamara, Ventana, Piso, Tapiz } from '../../lib/Escenarios';
import { Ojitos, Boquita } from '../../lib/Cuerpo';
import tiempos from './tiempos.json';

export const TOTAL = 1500;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const SOFI: Rasgos = { ...REPARTO.deportista, nombre: 'Sofi', piel: '#c8885a', pielS: '#aa6c42', cachete: '#e0707a', pelo: '#1d1416', peloBrillo: '#3e2c30',
  color: '#8a7ae0', colorS: '#6a5ac0', accesorio: '#f59ac0', labios: '#c0506a', ropa: 'playera', manga: 'corta' };
const LUPE = REPARTO.doctora;

// =============== utilería y personajes propios ===============
/** Bacteria: gotita gelatinosa con pelitos, ojitos y boca. */
const Bacteria: React.FC<{ x: number; y: number; s?: number; c?: string; gorro?: boolean; ojos?: 'normal' | 'feliz' | 'susto' | 'cerrados'; boca?: 'sonrisa' | 'grande' | 'o' | 'plana'; baila?: number; seed?: number }> = ({ x, y, s = 1, c = '#7ed957', gorro = false, ojos = 'feliz', boca = 'grande', baila = 0, seed = 0 }) => {
  const f = useCurrentFrame();
  const b = Math.abs(Math.sin(f / 4 + seed)) * 26 * baila;
  const sq = 1 + Math.sin(f / 4 + seed) * 0.08 * baila;
  return (
    <g transform={`translate(${x},${y - b}) scale(${s * sq},${s / sq}) rotate(${Math.sin(f / 6 + seed) * 8 * baila})`}>
      {Array.from({ length: 10 }).map((_, i) => {
        const a = (i / 10) * Math.PI * 2 + seed;
        return <path key={i} d={`M${Math.cos(a) * 62},${Math.sin(a) * 52} q${Math.cos(a + 0.6) * 18},${Math.sin(a + 0.6) * 18} ${Math.cos(a) * 34},${Math.sin(a) * 30}`} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />;
      })}
      <ellipse rx={70} ry={58} fill={c} {...P} />
      <ellipse cx={-24} cy={-26} rx={22} ry={11} fill="#fff" opacity={0.4} />
      {[[30, 22], [-36, 24], [10, -34]].map(([dx, dy], i) => <circle key={i} cx={dx} cy={dy} r={7} fill={mix(c, '#000', 0.25)} />)}
      <Ojitos y={-6} sep={22} r={15} tipo={ojos} piel={c} />
      <Boquita y={26} tipo={boca} w={18} />
      {gorro && (
        <g transform="translate(14,-58) rotate(14)">
          <path d="M-26,0 L0,-62 L26,0 Z" fill={['#ff5aa0', '#ffd23f', '#6ec8ff'][seed % 3]} {...P} strokeWidth={4} />
          <circle cx={0} cy={-64} r={9} fill="#fff" {...P} strokeWidth={3} />
          {[-12, 0, 12].map((dx) => <circle key={dx} cx={dx} cy={-14 - Math.abs(dx)} r={4} fill="#fff" />)}
        </g>
      )}
    </g>
  );
};

/** Interior de la boca: paladar, dientes arriba y abajo, úvula, garganta y lengua. seca 0-1, noche 0-1 */
const Boca: React.FC<{ seca?: number; noche?: number; children?: React.ReactNode; dientesBrillan?: number }> = ({ seca = 0, noche = 0, children, dientesBrillan = 0 }) => {
  const f = useCurrentFrame();
  const lengua = mix('#f07a8a', '#c8a090', seca);
  const lenguaS = mix('#d0506a', '#a87a6a', seca);
  return (
    <g>
      <defs>
        <radialGradient id="garganta" cx="50%" cy="38%" r="60%"><stop offset="0" stopColor="#1a0408" /><stop offset=".45" stopColor="#5a0f22" /><stop offset="1" stopColor="#8a2a3a" /></radialGradient>
        <linearGradient id="lenguaG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={mix(lengua, '#000', 0.25)} /><stop offset=".4" stopColor={lengua} /><stop offset="1" stopColor={mix(lengua, '#fff', 0.1)} /></linearGradient>
      </defs>
      <rect x={-400} y={-300} width={1880} height={2600} fill="url(#garganta)" />
      <g transform="translate(0,260)">
      {/* úvula */}
      <path d={`M500,520 Q540,${700 + Math.sin(f / 8) * 8} 580,520 Z`} fill="#c0405a" {...P} />
      <ellipse cx={540} cy={705 + Math.sin(f / 8) * 8} rx={30} ry={36} fill="#c0405a" {...P} />
      {/* paladar y encía de arriba */}
      <path d="M-200,-300 L1280,-300 L1280,560 Q540,380 -200,560 Z" fill="#d85a72" {...P} />
      {Array.from({ length: 9 }).map((_, i) => {
        const x = -40 + i * 145, y = 500 - Math.sin((i / 8) * Math.PI) * 90;
        return <path key={i} d={`M${x - 60},${y - 30} L${x + 60},${y - 30} L${x + 54},${y + 90} Q${x},${y + 116} ${x - 54},${y + 90} Z`} fill="#f8f6ee" {...P} />;
      })}
      </g>
      {/* lengua */}
      <path d="M40,1950 C10,1350 230,960 540,960 C850,960 1070,1350 1040,1950 Z" fill="url(#lenguaG)" {...P} />
      <path d="M540,1010 Q520,1400 540,1900" fill="none" stroke={lenguaS} strokeWidth={14} strokeLinecap="round" />
      {Array.from({ length: 60 }).map((_, i) => {
        const x = 140 + rnd(i) * 800, y = 1040 + rnd(i + 7) * 820;
        const dentro = Math.abs(x - 540) < 420 * Math.min(1, (y - 960) / 360);
        return dentro ? <circle key={i} cx={x} cy={y} r={6 + rnd(i + 3) * 5} fill={lenguaS} opacity={0.6} /> : null;
      })}
      {/* grietas de sequedad */}
      {seca > 0.05 && [[300, 1300], [700, 1250], [520, 1550], [400, 1700], [760, 1620]].map(([x, y], i) => (
        <path key={i} d={`M${x},${y} l30,26 l-12,30 l34,24 M${x + 30},${y + 26} l40,-10`} fill="none" stroke="#7a4a3a" strokeWidth={6} strokeLinecap="round" opacity={seca} />
      ))}
      {children}
      {/* dientes de abajo (adelante) */}
      <path d="M-200,1960 Q540,1700 1280,1960 L1280,2300 L-200,2300 Z" fill="#d85a72" {...P} />
      {Array.from({ length: 9 }).map((_, i) => {
        const x = -40 + i * 145, y = 1830 - Math.sin((i / 8) * Math.PI) * 80;
        return <path key={i} d={`M${x - 58},${y + 40} L${x + 58},${y + 40} L${x + 52},${y - 70} Q${x},${y - 94} ${x - 52},${y - 70} Z`} fill="#f8f6ee" {...P} />;
      })}
      {dientesBrillan > 0 && [[160, 730], [450, 660], [760, 690], [300, 1760], [800, 1760]].map(([x, y], i) => (
        <path key={i} transform={`translate(${x},${y}) scale(${0.8 + 0.3 * Math.sin(f / 5 + i)})`} opacity={dientesBrillan} d="M0,-26 C3,-8 8,-3 26,0 C8,3 3,8 0,26 C-3,8 -8,3 -26,0 C-8,-3 -3,-8 0,-26 Z" fill="#fff" />
      ))}
      <rect x={-400} y={-300} width={1880} height={2600} fill="#0a0820" opacity={noche * 0.45} />
    </g>
  );
};

/** Saliva bombera: gotita azul con casco, manguera y chorro. chorro 0-1; tose = la manguera escupe gotitas */
const Bombera: React.FC<{ x: number; y: number; s?: number; chorro?: number; dormida?: boolean; dir?: number }> = ({ x, y, s = 1, chorro = 1, dormida = false, dir = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s * dir},${s})`}>
      {chorro > 0.02 && (
        <g>
          {Array.from({ length: 7 }).map((_, k) => {
            const p = ((f * 3 + k * 14) % 100) / 100;
            return <path key={k} d={`M${120 + p * 600},${-40 + Math.sin(p * 6 + f / 3) * 20 * chorro} q60,-30 120,0`} fill="none" stroke="#9fe4ff" strokeWidth={30 * chorro} strokeLinecap="round" opacity={0.85} />;
          })}
          <path d={`M120,-40 Q420,${-80 - 40 * chorro} ${120 + 620 * chorro},${40 + 60 * (1 - chorro)}`} fill="none" stroke="#6ec8ff" strokeWidth={44 * chorro} strokeLinecap="round" opacity={0.7} />
        </g>
      )}
      <path d="M-60,40 C-160,80 -200,200 -340,220" fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" />
      <path d="M-60,40 C-160,80 -200,200 -340,220" fill="none" stroke="#e85a4a" strokeWidth={20} strokeLinecap="round" />
      <path d="M0,-120 C60,-50 90,0 90,40 A90,90 0 0 1 -90,40 C-90,0 -60,-50 0,-120 Z" fill="#6ec8ff" {...P} />
      <ellipse cx={-30} cy={-30} rx={20} ry={12} fill="#fff" opacity={0.5} />
      <Ojitos y={30} sep={28} r={18} tipo={dormida ? 'cerrados' : 'feliz'} piel="#6ec8ff" />
      <Boquita y={66} tipo={dormida ? 'o' : 'sonrisa'} w={16} />
      <g transform="translate(0,-96)">
        <path d="M-70,10 Q-70,-56 0,-56 Q70,-56 70,10 Z" fill="#e8453a" {...P} />
        <rect x={-92} y={4} width={184} height={20} rx={10} fill="#c8352a" {...P} strokeWidth={4} />
        <circle cx={0} cy={-26} r={14} fill="#ffd23f" {...P} strokeWidth={4} />
      </g>
      <rect x={40} y={-60} width={90} height={34} rx={10} fill="#c0c4d0" {...P} strokeWidth={4} />
      {dormida && <Zzz x={60} y={-120} s={0.8} />}
    </g>
  );
};

/** Nube de gas de azufre con líneas de olor */
const Gas: React.FC<{ x: number; y: number; s?: number; o?: number; cara?: boolean }> = ({ x, y, s = 1, o = 1, cara = true }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      {[[-60, 0, 60], [0, -30, 70], [60, 0, 60], [-20, 30, 55], [40, 34, 50]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill="#c8d84a" {...P} />)}
      {[[-60, 0, 54], [0, -30, 64], [60, 0, 54], [-20, 30, 49], [40, 34, 44]].map(([cx, cy, r], i) => <circle key={'i' + i} cx={cx} cy={cy} r={r} fill="#c8d84a" />)}
      {cara && <Ojitos y={0} sep={26} r={14} tipo="feliz" piel="#c8d84a" />}
      {cara && <Boquita y={30} tipo="sonrisa" w={16} />}
      {[-50, 0, 50].map((dx, i) => (
        <path key={i} d={`M${dx},-90 q-14,-20 0,-40 q14,-20 0,-40`} fill="none" stroke="#a8c030" strokeWidth={8} strokeLinecap="round" transform={`translate(0,${-((f * 2 + i * 15) % 30)})`} opacity={0.8} />
      ))}
    </g>
  );
};

/** Huevo podrido con ojos en espiral */
const Huevo: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s}) rotate(${Math.sin(f / 5) * 10})`}>
      <path d="M0,-130 C80,-130 110,0 110,40 C110,110 60,140 0,140 C-60,140 -110,110 -110,40 C-110,0 -80,-130 0,-130 Z" fill="#d8e0b0" {...P} />
      <path d="M-100,-10 L-60,-40 L-20,0 L20,-44 L60,-4 L100,-36" fill="none" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      {[[-60, 60], [40, 90], [70, 20]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={12} fill="#a8b870" />)}
      {[-34, 34].map((ex) => (
        <g key={ex} transform={`translate(${ex},40) rotate(${f * 12})`}>
          <circle r={22} fill="#fff" {...P} strokeWidth={4} />
          <path d="M0,0 m-10,0 a10,10 0 1,0 20,0 a6,6 0 1,0 -12,0" fill="none" stroke={INK} strokeWidth={4} />
        </g>
      ))}
      <path d="M-24,96 Q0,80 24,96" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
      {[-60, 0, 60].map((dx, i) => <path key={i} d={`M${dx},-150 q-14,-20 0,-40 q14,-20 0,-40`} fill="none" stroke="#a8c030" strokeWidth={8} strokeLinecap="round" transform={`translate(0,${-((f * 2 + i * 15) % 30)})`} />)}
    </g>
  );
};

/** Cepillo de dientes con ojitos; estira = 0-1 se alarga y se esfuerza */
const Cepillo: React.FC<{ x: number; y: number; s?: number; r?: number; estira?: number; ojos?: 'normal' | 'feliz' | 'susto' | 'enojo'; espuma?: number }> = ({ x, y, s = 1, r = 0, estira = 0, ojos = 'normal', espuma = 0 }) => {
  const f = useCurrentFrame();
  const L = 420 + estira * 160;
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
      <rect x={-L / 2} y={-34} width={L} height={68} rx={34} fill="#3f7fe0" {...P} />
      <rect x={-L / 2 + 30} y={-22} width={L * 0.5} height={16} rx={8} fill="#fff" opacity={0.3} />
      <rect x={L / 2 - 20} y={-30} width={150} height={60} rx={18} fill="#e8eef8" {...P} />
      {Array.from({ length: 9 }).map((_, i) => <rect key={i} x={L / 2 - 6 + i * 15} y={-96} width={11} height={70} rx={5} fill={i % 2 ? '#ffffff' : '#9fe4ff'} {...P} strokeWidth={3} />)}
      {espuma > 0 && [[L / 2 + 40, -110, 26], [L / 2 + 90, -120, 20], [L / 2 + 130, -100, 24], [L / 2 + 60, -140, 16]].map(([cx, cy, rr], i) => (
        <circle key={i} cx={cx + Math.sin(f / 3 + i) * 6} cy={cy} r={rr * espuma} fill="#fff" {...P} strokeWidth={3} />
      ))}
      <Ojitos x={-L / 4} y={0} sep={26} r={18} tipo={ojos} piel="#3f7fe0" />
      {estira > 0.3 && [0, 1, 2].map((k) => <path key={k} d={`M${-L / 2 - 30 - k * 24},${-20 + k * 20} l-30,0`} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.7} />)}
    </g>
  );
};

/** Baño de noche: azulejos, espejo, lavabo con llave, vaso con cepillos y ventana con luna */
const Baño: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <g>
    <rect x={-400} y={-300} width={1880} height={2600} fill="#24425a" />
    {Array.from({ length: 22 }).map((_, r) => Array.from({ length: 16 }).map((_, c) => (
      <rect key={r + '-' + c} x={-400 + c * 120 + (r % 2) * 60} y={-300 + r * 120} width={116} height={116} rx={6} fill={(r + c) % 3 ? '#2c4e68' : '#305672'} />
    )))}
    <Ventana x={780} y={430} w={200} h={220} hora={2} cortina="#3f8f8a" />
    <rect x={180} y={450} width={460} height={560} rx={30} fill="#c8a060" {...P} />
    <rect x={204} y={474} width={412} height={512} rx={20} fill="#9fd0e8" {...P} strokeWidth={4} />
    <path d="M240,520 L330,520 L250,620 Z" fill="#fff" opacity={0.35} />
    {children}
    {/* lavabo */}
    <path d="M60,1380 L1020,1380 L960,1520 Q540,1600 120,1520 Z" fill="#f4f6f8" {...P} />
    <ellipse cx={540} cy={1400} rx={300} ry={40} fill="#cfd8e0" {...P} strokeWidth={4} />
    <rect x={520} y={1300} width={40} height={90} rx={10} fill="#c8ccd8" {...P} strokeWidth={4} />
    <path d="M540,1310 L540,1270 L640,1270 L640,1300" fill="none" stroke={INK} strokeWidth={28} strokeLinecap="round" />
    <path d="M540,1310 L540,1270 L640,1270 L640,1300" fill="none" stroke="#c8ccd8" strokeWidth={18} strokeLinecap="round" />
    <rect x={820} y={1270} width={90} height={110} rx={14} fill="#7ed957" {...P} strokeWidth={5} />
    {[840, 870].map((x, i) => <rect key={x} x={x} y={1170} width={16} height={120} rx={8} fill={['#ff5aa0', '#ffd23f'][i]} {...P} strokeWidth={3} />)}
    <rect x={150} y={1310} width={130} height={56} rx={14} fill="#f4f6f8" {...P} strokeWidth={4} transform="rotate(-8,215,1338)" />
    <rect x={260} y={1316} width={30} height={40} rx={6} fill="#3f7fe0" {...P} strokeWidth={3} transform="rotate(-8,275,1336)" />
    <rect x={-400} y={1520} width={1880} height={800} fill="#1b3044" />
  </g>
);

/** Cobija sobre la cama (cubre de y en adelante) */
const Cobija: React.FC<{ y?: number; c?: string }> = ({ y = 1240, c = '#3f6fae' }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <path d={`M90,${y + 30} Q300,${y - 30 + Math.sin(f / 20) * 6} 540,${y} Q780,${y - 30} 990,${y + 30} L1010,1820 L70,1820 Z`} fill={c} {...P} />
      <path d={`M90,${y + 30} Q300,${y - 30} 540,${y} Q780,${y - 30} 990,${y + 30} L990,${y + 90} Q540,${y + 50} 90,${y + 90} Z`} fill="#f4f1ea" {...P} strokeWidth={5} />
      {[300, 540, 780].map((x) => <path key={x} d={`M${x},${y + 140} q-20,120 10,260`} fill="none" stroke="#000" strokeOpacity={0.18} strokeWidth={14} strokeLinecap="round" />)}
    </g>
  );
};

/** Barbudo sentado en su cama (con o sin Sofi a su lado) */
const EnCama: React.FC<{ cabeza: any; brazoI?: any; brazoD?: any; inclina?: number; cabezaDy?: number; x?: number; sofi?: React.ReactNode; hora?: number; children?: React.ReactNode }> = ({ cabeza, brazoI, brazoD, inclina = 0, cabezaDy = 0, x = 540, sofi, hora = 1, children }) => (
  <Recamara hora={hora}>
    {sofi}
    <Barbudo x={x} y={1060} s={0.95} cabeza={cabeza} inclina={inclina} cabezaDy={cabezaDy}
      brazoI={brazoI ?? { e: [-250, 220], m: [-170, 300] }} brazoD={brazoD ?? { e: [250, 220], m: [170, 300] }} />
    <Cobija />
    {children}
  </Recamara>
);

// =============== planos ===============
const P1: React.FC = () => { // Ese aliento mañanero lo fabrican bacterias en tu lengua.
  const f = useCurrentFrame();
  if (f < 50) {
    const g = pop(f, 6);
    return (
      <Stage fondo="noche" bokeh={false}>
        <Cam cx={540} cy={ip(f, [0, 50], [900, 820])} s={ip(f, [0, 50], [1.1, 1.5])}>
          <EnCama hora={0.2} cabeza={{ boca: 'bostezo', cejas: 'cansado', parpado: 0.6 }} brazoI={{ e: [-260, 40], m: [-200, -150], mano: 'puño' }} brazoD={{ e: [260, 40], m: [200, -150], mano: 'puño' }} />
          <Gas x={ip(f, [6, 50], [600, 820])} y={ip(f, [6, 50], [960, 640])} s={g * ip(f, [6, 50], [0.5, 1.1])} />
        </Cam>
      </Stage>
    );
  }
  const g = f - 50;
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={ip(g, [0, 50], [1250, 1150])} s={ip(g, [0, 50], [1.4, 1.0])}>
        <Boca>
          {[[330, 1180, '#7ed957'], [540, 1110, '#b07aff'], [740, 1190, '#6ad0c0'], [440, 1340, '#ffb04a'], [650, 1360, '#7ed957']].map(([x, y, c], i) => (
            <Bacteria key={i} x={x as number} y={y as number} c={c as string} s={pop(g, 2 + i * 3) * 0.9} baila={0.6} seed={i} ojos="feliz" boca="sonrisa" />
          ))}
        </Boca>
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // Y aparece aunque te laves los dientes antes de dormir.
  const f = useCurrentFrame();
  const cep = Math.sin(f / 1.6) * 26;
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 100], [1000, 930])} s={ip(f, [0, 100], [1.0, 1.15])}>
        <Baño>
          <Barbudo x={540} y={1120} s={0.95} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [0, 0] }}
            brazoD={{ e: [250, 160], m: [70 + cep * 0.6, -60], mano: 'puño', rot: -20 }} brazoI={{ e: [-250, 220], m: [-170, 300] }} />
          {[[460, 1040], [610, 1030], [520, 1070], [580, 1080]].map(([x, y], i) => <circle key={i} cx={x + Math.sin(f / 3 + i) * 6} cy={y} r={16 + (i % 2) * 6} fill="#fff" {...P} strokeWidth={3} />)}
        </Baño>
        <Cepillo x={490 + cep} y={1035} s={0.45} r={180} espuma={0.8} ojos="feliz" />
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // De día, tu saliva es una manguera que arrastra restos de comida y bacterias.
  const f = useCurrentFrame();
  const arrastre = ip(f, [30, 140], [0, 1]);
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={ip(f, [0, 140], [470, 600])} cy={1250} s={0.95}>
        <Boca>
          {/* luz de día que entra */}
          <ellipse cx={540} cy={1300} rx={520} ry={420} fill="#fff6c0" opacity={0.12} />
          <Bombera x={210} y={1340} s={0.9} chorro={lin(f, [6, 20], [0, 1])} />
          {[[560, 1240, '#7ed957'], [720, 1360, '#b07aff'], [640, 1480, '#6ad0c0']].map(([x, y, c], i) => (
            <Bacteria key={i} x={(x as number) + arrastre * (700 + i * 80)} y={(y as number) - arrastre * 120} c={c as string} s={0.75} ojos="susto" boca="o" seed={i} />
          ))}
          {[[620, 1300], [800, 1270], [700, 1430], [880, 1400]].map(([x, y], i) => (
            <g key={'c' + i} transform={`translate(${x + arrastre * (760 + i * 60)},${y - arrastre * 100}) rotate(${f * 6 + i * 40})`}>
              <rect x={-18} y={-14} width={36} height={28} rx={8} fill={['#e8c27a', '#8bc34a', '#c2703d', '#ffcf4a'][i]} {...P} strokeWidth={4} />
            </g>
          ))}
        </Boca>
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // Pero al dormir, casi deja de salir y tu boca se seca.
  const f = useCurrentFrame();
  const chorro = ip(f, [20, 55], [1, 0]);
  const seca = ip(f, [60, 105], [0, 1]);
  const tw = lin(f, [70, 115], [-200, 1300]);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 115], [1250, 1300])} s={ip(f, [0, 115], [0.95, 1.05])}>
        <Boca seca={seca} noche={0.8}>
          <Bombera x={240} y={1360} s={0.9} chorro={chorro * (f > 30 ? 0.3 + 0.7 * Math.abs(Math.sin(f / 2)) : 1)} dormida={f > 55} />
          {/* bola de paja rodando por el desierto de la lengua */}
          {seca > 0.3 && (
            <g transform={`translate(${tw},${1500 - Math.abs(Math.sin(f / 4)) * 50}) rotate(${f * 14})`}>
              <circle r={56} fill="none" stroke="#b08a50" strokeWidth={8} />
              {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M0,0 L${Math.cos(i) * 56},${Math.sin(i) * 56} M${Math.cos(i + 0.5) * 30},${Math.sin(i + 0.5) * 30} L${Math.cos(i + 2) * 50},${Math.sin(i + 2) * 50}`} stroke="#b08a50" strokeWidth={5} />)}
            </g>
          )}
        </Boca>
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // Sin manguera, las bacterias del fondo de la lengua hacen fiesta:
  const f = useCurrentFrame();
  const luces = ['#ff5aa0', '#ffd23f', '#6ec8ff', '#7ed957'];
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 120], [1100, 1180])} s={ip(f, [0, 120], [1.15, 1.0])} r={Math.sin(f / 10) * 1.5}>
        <Boca seca={0.6} noche={0.6}>
          {/* bola disco colgada de la úvula */}
          <g transform={`translate(540,${1040}) rotate(${Math.sin(f / 9) * 8})`}>
            <line x1={0} y1={-60} x2={0} y2={0} stroke={INK} strokeWidth={5} />
            <circle cy={50} r={56} fill="#c8ccd8" {...P} />
            {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={-40 + (i % 4) * 22} y={14 + Math.floor(i / 4) * 24} width={16} height={18} fill={luces[(i + Math.floor(f / 4)) % 4]} opacity={0.8} />)}
          </g>
          {Array.from({ length: 6 }).map((_, i) => (
            <path key={'l' + i} d={`M540,1090 L${100 + i * 180},1900 L${180 + i * 180},1900 Z`} fill={luces[(i + Math.floor(f / 6)) % 4]} opacity={0.12} />
          ))}
          {[[300, 1150, '#7ed957'], [460, 1080, '#b07aff'], [640, 1090, '#6ad0c0'], [790, 1170, '#ffb04a'], [380, 1300, '#ff8ab0'], [560, 1260, '#7ed957'], [720, 1320, '#b07aff']].map(([x, y, c], i) => (
            <Bacteria key={i} x={x as number} y={y as number} c={c as string} s={0.8 * pop(f, i * 3)} gorro baila={1} seed={i} ojos={i % 3 ? 'feliz' : 'normal'} boca="grande" />
          ))}
          {Array.from({ length: 30 }).map((_, i) => {
            const y = 800 + ((f * (3 + rnd(i) * 3) + rnd(i + 2) * 900) % 900);
            return <rect key={'k' + i} x={140 + rnd(i + 5) * 800} y={y} width={14} height={8} fill={luces[i % 4]} transform={`rotate(${f * 8 + i * 30},${140 + rnd(i + 5) * 800},${y})`} />;
          })}
        </Boca>
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // se comen los restitos y sueltan gases de azufre, con olor a huevo podrido.
  const f = useCurrentFrame();
  const come = f < 55;
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 155], [1250, 1050])} s={ip(f, [0, 60, 155], [1.25, 1.1, 0.95])}>
        <Boca seca={0.6} noche={0.6}>
          {[[330, 1250, '#7ed957'], [540, 1200, '#b07aff'], [750, 1260, '#6ad0c0']].map(([x, y, c], i) => (
            <g key={i}>
              <Bacteria x={x as number} y={y as number} c={c as string} s={0.95} ojos={come ? 'feliz' : 'cerrados'} boca={come ? 'grande' : 'o'} baila={come ? 0.3 : 0.1} seed={i} />
              {come && <rect x={(x as number) - 16 + 40} y={(y as number) + 10 - (f % 18)} width={30} height={22} rx={6} fill="#e8c27a" {...P} strokeWidth={4} opacity={1 - (f % 18) / 18} />}
            </g>
          ))}
          {!come && [[330, 1150], [540, 1100], [750, 1160]].map(([x, y], i) => {
            const p = lin(f - 55, [i * 8, i * 8 + 60], [0, 1]);
            return <Gas key={'g' + i} x={x + Math.sin(f / 7 + i) * 20} y={y - p * 380} s={0.4 + p * 0.7} o={p > 0 ? 1 : 0} />;
          })}
        </Boca>
        {f > 105 && <Huevo x={ip(f, [105, 125], [1300, 820])} y={ip(f, [105, 125], [700, 760])} s={0.9} />}
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // Y el cepillo casi no llega ahí:
  const f = useCurrentFrame();
  const estira = Math.abs(Math.sin(f / 7));
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1200} s={ip(f, [0, 65], [0.95, 1.05])}>
        <Boca seca={0.5} noche={0.4}>
          {[[420, 1080, '#7ed957'], [600, 1060, '#b07aff']].map(([x, y, c], i) => (
            <Bacteria key={i} x={x as number} y={y as number} c={c as string} s={0.75} ojos="feliz" boca="grande" baila={0.5} seed={i} />
          ))}
          <Cepillo x={ip(f, [0, 20], [1500, 1000]) - estira * 60} y={1500} s={0.9} r={-160} estira={estira} ojos="enojo" />
        </Boca>
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // muchas viven en la lengua, no en los dientes.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 40, 90], [1150, 1150, 840])} s={ip(f, [0, 40, 90], [0.9, 0.9, 1.3])}>
        <Boca seca={0.4} noche={0.3} dientesBrillan={lin(f, [50, 70], [0, 1])}>
          {Array.from({ length: 14 }).map((_, i) => (
            <Bacteria key={i} x={230 + (i % 5) * 150 + (Math.floor(i / 5) % 2) * 70} y={1100 + Math.floor(i / 5) * 160} c={['#7ed957', '#b07aff', '#6ad0c0', '#ffb04a'][i % 4]} s={0.6 * pop(f, i * 2)} baila={0.4} seed={i} ojos="feliz" boca="sonrisa" />
          ))}
        </Boca>
      </Cam>
    </Stage>
  );
};

const P9: React.FC = () => { // Si roncas o duermes con la boca abierta, todo empeora.
  const f = useCurrentFrame();
  const r = Math.sin(f / 9);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={ip(f, [0, 110], [470, 560])} cy={950} s={ip(f, [0, 110], [1.05, 1.2])}>
        <EnCama hora={2} x={420} inclina={-12} cabezaDy={40} cabeza={{ boca: 'bostezo', dormido: true }}
          sofi={<Persona r={SOFI} x={790} y={1080} s={0.82} cabeza={{ boca: 'ondulada', cejas: 'enojo', mira: [-1, 0], parpado: 0.2 }}
            brazoI={{ e: [-220, 0], m: [-150, -170] }} brazoD={{ e: [220, 0], m: [150, -170] }} />}>
          <Zzz x={460} y={720} s={1 + r * 0.1} />
          {[0, 1, 2].map((k) => <path key={k} d={`M${300 - k * 30},${880 + k * 30} q-40,-10 -80,0`} fill="none" stroke="#bfe6ff" strokeWidth={8} strokeLinecap="round" opacity={0.5 + 0.5 * Math.sin(f / 4 + k)} />)}
        </EnCama>
      </Cam>
    </Stage>
  );
};

const P10: React.FC = () => { // Para despertar mejor, cepilla también tu lengua
  const f = useCurrentFrame();
  const cep = Math.sin(f / 1.8) * 24;
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 85], [960, 900])} s={ip(f, [0, 85], [1.05, 1.35])}>
        <Baño>
          <Barbudo x={540} y={1120} s={0.95} cabeza={{ boca: 'abierta', cejas: 'preocupado', mira: [0, 0.6] }}
            brazoD={{ e: [250, 160], m: [70 + cep * 0.5, -40], mano: 'puño', rot: -20 }} brazoI={{ e: [-250, 220], m: [-170, 300] }} />
        </Baño>
        {/* lengua afuera y bacterias saliendo despedidas */}
        <path d="M500,1030 Q540,1120 580,1030 Z" fill="#f07a8a" {...P} strokeWidth={5} />
        <Cepillo x={520 + cep} y={1060} s={0.42} r={180} espuma={0.7} ojos="feliz" />
        {[0, 1, 2].map((k) => {
          const p = ((f + k * 20) % 50) / 50;
          return <Bacteria key={k} x={600 + p * 400} y={1050 - p * 260 + p * p * 300} c={['#7ed957', '#b07aff', '#6ad0c0'][k]} s={0.4} ojos="susto" boca="o" seed={k} />;
        })}
      </Cam>
    </Stage>
  );
};

const P11: React.FC = () => { // y toma agua al levantarte.
  const f = useCurrentFrame();
  const bebe = ip(f, [0, 20], [0, 1]);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={900} s={1.2}>
        <EnCama hora={0.3} cabeza={{ boca: 'plana', cejas: 'normal', parpado: 0.1, mira: [0, -0.4] }} inclina={-10 * bebe}
          brazoD={{ e: [240, 160], m: [90, -60], mano: 'puño', rot: -30 }}>
          <g transform={`translate(${590},${760}) rotate(${-40 * bebe})`}>
            <path d="M-40,-120 L40,-120 L32,40 L-32,40 Z" fill="#bfe6ff" opacity={0.6} {...P} strokeWidth={5} />
            <path d={`M-38,${-120 + 160 * (1 - (1 - f / 50))} L38,${-120 + 160 * (1 - (1 - f / 50))} L32,40 L-32,40 Z`} fill="#6ec8ff" opacity={0.7} />
          </g>
          {Array.from({ length: 4 }).map((_, k) => <circle key={k} cx={500 + k * 30} cy={860 + Math.sin(f / 3 + k) * 6} r={8} fill="#9fe4ff" opacity={lin(f, [15, 25], [0, 1])} />)}
        </EnCama>
      </Cam>
    </Stage>
  );
};

const P12: React.FC = () => { // Si te dura todo el día, ve al dentista.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso">
      <Cam cx={540} cy={ip(f, [0, 85], [1100, 1050])} s={ip(f, [0, 85], [0.95, 1.1])}>
        {/* consultorio: lámpara de dentista y sillón */}
        <rect x={-400} y={-300} width={1880} height={1700} fill="#2a5a5a" />
        <Tapiz y0={-300} y1={1400} color="#3a7070" />
        <Piso y={1500} color="#1f3a3a" />
        <g transform={`rotate(${Math.sin(f / 20) * 3},860,380)`}>
          <line x1={860} y1={380} x2={700} y2={620} stroke={INK} strokeWidth={14} strokeLinecap="round" />
          <ellipse cx={690} cy={640} rx={90} ry={50} fill="#e8eef8" {...P} />
          <ellipse cx={690} cy={660} rx={60} ry={26} fill="#fff6c0" {...P} strokeWidth={4} />
          <path d="M620,680 L380,1200 L1000,1200 L760,680 Z" fill="#fff6c0" opacity={0.12} />
        </g>
        <Persona r={LUPE} x={300} y={1150} s={0.9} cabeza={{ boca: 'sonrisa', mira: [0.8, 0.2] }}
          brazoD={{ e: [220, 100], m: [330, -10], mano: 'puño', rot: 30 }} />
        <g transform="translate(640,1000) rotate(-30)">
          <rect x={-8} y={-10} width={16} height={140} rx={6} fill="#c8ccd8" {...P} strokeWidth={4} />
          <circle cx={0} cy={-26} r={22} fill="#bfe6ff" {...P} strokeWidth={4} />
        </g>
        <Barbudo x={820} y={1250} s={0.75} cabeza={{ boca: 'abierta', cejas: 'arriba', mira: [-1, -0.3] }} inclina={-10} />
        <rect x={560} y={1450} width={560} height={260} rx={40} fill="#6ac0b0" {...P} />
      </Cam>
    </Stage>
  );
};

const P13: React.FC = () => { // Y mientras tanto... dale los buenos días a tu pareja desde lejos. (+ remate)
  const f = useCurrentFrame();
  // 0-25 se voltea · 25-65 saluda y sale el gas · 65-140 Sofi se tapa y se aleja · 140-200 se huele la mano · 200-285 mira a cámara
  const saluda = Math.sin(f / 3) * 25;
  const gas = lin(f, [30, 60], [0, 1]);
  const aleja = ip(f, [55, 95], [0, 1]);
  const huele = ip(f, [140, 160], [0, 1]);
  const mareo = f > 170 && f < 205;
  const camara = f >= 205;
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={ip(f, [0, 60, 140, 205, 285], [540, 600, 560, 440, 420])} cy={ip(f, [0, 205, 285], [960, 900, 830])} s={ip(f, [0, 140, 205, 285], [1.0, 1.05, 1.35, 1.55])}>
        <EnCama hora={0.2} x={400}
          cabeza={{
            boca: camara ? 'culpable' : mareo ? 'ondulada' : f < 140 ? 'sonrisa' : 'o',
            cejas: camara ? 'picaro' : mareo ? 'preocupado' : 'arriba',
            mira: camara ? [0, 0] : [1, 0], ojoGuino: camara && f > 240, sudor: mareo ? 1 : 0,
          }}
          inclina={mareo ? Math.sin(f / 3) * 8 : 0}
          brazoD={f < 140 ? { e: [250, 60], m: [230 + saluda, -150], mano: 'abierta' } : { e: [200, 120], m: [60 * huele + 140 * (1 - huele), -120 * huele + 100 * (1 - huele)], mano: 'abierta', rot: -40 }}
          sofi={
            <g transform={`translate(${aleja * 140},0) rotate(${aleja * 12},800,1300)`}>
              <Persona r={SOFI} x={790} y={1080} s={0.82} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [-1, 0], parpado: f < 25 ? 0.6 : 0 }}
                brazoI={aleja > 0.2 ? { e: [-180, -20], m: [-30, -150], mano: 'puño' } : { e: [-220, 220], m: [-150, 300] }}
                brazoD={aleja > 0.2 ? { e: [220, 60], m: [290, -60] } : { e: [220, 220], m: [150, 300] }} />
              {/* pinza en la nariz */}
              {aleja > 0.3 && <g transform="translate(790,906)"><rect x={-30} y={-14} width={60} height={28} rx={8} fill="#ffd23f" {...P} strokeWidth={4} /><circle cx={0} cy={0} r={6} fill={INK} /></g>}
            </g>
          }>
          {gas > 0 && <Gas x={460 + gas * 230} y={850 - gas * 60} s={gas * 0.9} o={1 - lin(f, [120, 140], [0, 1])} />}
          {huele > 0.5 && f < 205 && <Gas x={470} y={760} s={0.5} cara={false} />}
          {mareo && [0, 1, 2].map((k) => <circle key={k} cx={400 + Math.cos(f / 4 + k * 2) * 120} cy={600 + Math.sin(f / 4 + k * 2) * 30} r={14} fill="#ffd23f" {...P} strokeWidth={3} />)}
        </EnCama>
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [100, P2, 'barrido'], [200, P3, 'zoom'], [340, P4, 'fundido'], [455, P5, 'destello'], [575, P6, 'barrido'],
  [730, P7, 'empuje'], [795, P8, 'iris'], [885, P9, 'zoom'], [995, P10, 'barrido'], [1080, P11, 'fundido'], [1130, P12, 'iris'], [1215, P13, 'destello'],
];
const CLAVES = ['bacterias', 'dormir', 'manguera', 'seca', 'fiesta', 'azufre', 'podrido', 'cepillo', 'lengua', 'abierta', 'agua', 'dentista', 'lejos'];

export const Componente: React.FC = () => <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />;
