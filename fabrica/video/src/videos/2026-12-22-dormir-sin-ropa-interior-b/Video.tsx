/**
 * ¿Es mejor dormir sin calzones? (2026-12-22, tarea diaria; tema íntimo, pregunta de la gente).
 * Protagonista: Memo. Secundarias: Mariana, la Dra. Lupe y Doña Rosa (remate). Mascota: «Pielcita», un pedacito de piel.
 * Todo con metáforas; nadie aparece sin ropa a la vista (en la cama, cobija hasta el cuello).
 * Ciencia: Mayo Clinic/MedlinePlus/Cleveland Clinic sugieren dormir sin ropa interior o con algodón holgado si hay candidiasis repetida;
 * no hay ensayos que lo prueben («no es magia»). Mínguez-Alarcón 2018 (656 hombres): bóxer = +25 % de concentración, observacional.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, rnd, mix, INK, SW, Video, PlanoDef, Zzz, Gota } from '../../lib/base';
import { Persona, REPARTO, Realce, Rasgos, pose, susto, rebote, salto } from '../../lib/Reparto';
import { Consultorio, Playa, CalleNavidad, Sala, Sillon, CasaNevada, TejidoCuerpo } from '../../lib/Invierno';
import { Recamara, Reloj, Ventana } from '../../lib/Escenarios';
import { Laboratorio, Gimnasio, CalendarioPared } from '../../lib/Lugares';
import { Parque, Bano, Bacilo, RayoDolor, Lupa } from '../../lib/Escenas2';
import { Cobija, Cifra, Gas } from '../../lib/Utileria';
import { Ojitos, Boquita, Ojos } from '../../lib/Cuerpo';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { Palomita, Tache } from '../../lib/Cancer';
import { LaminaDoc, Escala, PielReal } from '../../lib/Anatomia';
import { Ejes, Etiq } from '../../lib/Ciencia';
import { Nadador } from '../../lib/Nadador';
import tiempos from './tiempos.json';

export const TOTAL = 1905;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const MEMO: Rasgos = { ...REPARTO.memo, lentes: false };
const MEMO_CASA: Rasgos = { ...MEMO, ropa: 'playera', color: '#3fb8a8', colorS: '#2a948a' };
const MEMO_GYM: Rasgos = { ...MEMO, ropa: 'tirantes', color: '#ff7a3c', colorS: '#d85a20', manga: 'ninguna' };
const MARIANA: Rasgos = { ...REPARTO.mariana, ropa: 'albornoz', color: '#ff9ac8', colorS: '#e07aa8' };
const LUPE: Rasgos = REPARTO.doctora, ROSA: Rasgos = REPARTO.abuela;
const AMARILLO = '#ffd23f';
type Br = { e: [number, number]; m: [number, number]; mano?: any; rot?: number };
type BocaN = 'sonrisa' | 'o' | 'bostezo' | 'plana' | 'triste' | 'grande';
const reposo: { brazoI: Br; brazoD: Br } = { brazoI: { e: [-220, 210], m: [-70, 300], mano: 'puño' }, brazoD: { e: [220, 210], m: [70, 300], mano: 'puño' } };

// =============== utilería ===============
/** Bóxer/calzón con carita. flojo 0-1 = holgado */
const Calzon: React.FC<{ x: number; y: number; s?: number; c?: string; r?: number; flojo?: number; ojos?: Ojos; boca?: BocaN; corazones?: boolean; cara?: boolean }> = ({ x, y, s = 1, c = '#fff', r = 0, flojo = 1, ojos = 'feliz', boca = 'sonrisa', corazones = true, cara = true }) => {
  const f = useCurrentFrame();
  const v = Math.sin(f / 6) * 10 * flojo, w = 1 - 0.3 * (1 - flojo);
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${s * w},${s})`}>
      <path d={`M-150,-110 L150,-110 L${190 + v},130 L${30 + v * 0.5},140 L0,40 L${-30 + v * 0.5},140 L${-190 + v},130 Z`} fill={c} {...P} strokeWidth={7} />
      <path d={`M70,-70 L150,-70 L${190 + v},130 L${110 + v},136 Z`} fill="#000" opacity={0.08} />
      <rect x={-154} y={-126} width={308} height={44} rx={14} fill={mix(c, '#ff4a5a', 0.75)} {...P} />
      {[-120, -80, -40, 0, 40, 80, 120].map((dx) => <line key={dx} x1={dx} x2={dx} y1={-118} y2={-92} stroke={INK} strokeWidth={3} opacity={0.35} />)}
      {corazones && [[-110, 60], [112, 70], [-70, 104], [90, -30], [-118, -30]].map(([hx, hy], i) => <path key={i} transform={`translate(${hx},${hy}) scale(0.9)`} d="M0,12 C-26,-6 -14,-24 0,-10 C14,-24 26,-6 0,12 Z" fill="#ff5a7a" stroke={INK} strokeWidth={2.5} />)}
      {cara && <><Ojitos y={-30} sep={36} r={24} tipo={ojos} piel={c} /><Boquita y={14} tipo={boca} w={18} /></>}
    </g>
  );
};
/** «Pielcita»: bloque de piel por capas (epidermis, dermis, grasa) con cara. sudor 0-1, rojo 0-1 */
const Pielcita: React.FC<{ x: number; y: number; s?: number; r?: number; ojos?: Ojos; boca?: BocaN; sudor?: number; rojo?: number; brazos?: boolean; lentes?: boolean }> = ({ x, y, s = 1, r = 0, ojos = 'feliz', boca = 'sonrisa', sudor = 0, rojo = 0, brazos = false, lentes = false }) => {
  const f = useCurrentFrame();
  const q = 1 + Math.sin(f / 8) * 0.02;
  const epi = mix('#f6c8a0', '#ff6a5a', rojo * 0.7), der = mix('#f79aa4', '#f0404e', rojo * 0.6);
  const linea = 'M-170,-90 Q-130,-116 -85,-92 Q-40,-116 0,-92 Q42,-116 85,-92 Q130,-116 170,-90';
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${s * q},${s / q})`}>
      <ellipse cx={0} cy={170} rx={180} ry={22} fill="#000" opacity={0.25} />
      {brazos && [-1, 1].map((k) => <g key={k}><path d={`M${k * 160},20 Q${k * 230},10 ${k * 220},${-70 + Math.sin(f / 5 + k) * 16}`} stroke={INK} strokeWidth={34} fill="none" strokeLinecap="round" /><path d={`M${k * 160},20 Q${k * 230},10 ${k * 220},${-70 + Math.sin(f / 5 + k) * 16}`} stroke={der} strokeWidth={22} fill="none" strokeLinecap="round" /></g>)}
      <path d={`${linea} L170,150 Q170,166 150,166 L-150,166 Q-170,166 -170,150 Z`} fill="#ffe08a" {...P} strokeWidth={7} />
      {Array.from({ length: 9 }).map((_, i) => <circle key={i} cx={-146 + i * 37} cy={134 + (i % 2) * 8} r={20} fill="#ffd05a" stroke="#d89a20" strokeWidth={3} />)}
      <path d={`${linea} L170,104 Q85,120 0,104 Q-85,90 -170,104 Z`} fill={der} {...P} strokeWidth={5} />
      <path d={`${linea} L170,-46 Q130,-30 85,-46 Q42,-30 0,-46 Q-42,-30 -85,-46 Q-130,-30 -170,-46 Z`} fill={epi} {...P} strokeWidth={5} />
      <path d="M-150,-84 Q-120,-98 -92,-84" fill="none" stroke="#fff" strokeWidth={8} opacity={0.7} strokeLinecap="round" />
      {[-120, 128].map((hx) => <path key={hx} d={`M${hx},40 q-12,-90 6,-190`} fill="none" stroke="#6a3a1e" strokeWidth={7} strokeLinecap="round" />)}
      <path d="M140,96 q-10,-30 8,-50 q-16,-24 4,-60" fill="none" stroke="#7ab8f0" strokeWidth={6} strokeLinecap="round" />
      <circle cx={-92} cy={52} r={16} fill="#ff6a7a" opacity={0.55} /><circle cx={92} cy={52} r={16} fill="#ff6a7a" opacity={0.55} />
      <Ojitos y={14} sep={52} r={32} tipo={ojos} piel={der} /><Boquita y={68} tipo={boca} w={24} />
      {lentes && <g><rect x={-94} y={-14} width={82} height={52} rx={20} fill="#1a1a28" {...P} strokeWidth={5} /><rect x={12} y={-14} width={82} height={52} rx={20} fill="#1a1a28" {...P} strokeWidth={5} /><path d="M-14,4 L14,4" stroke={INK} strokeWidth={9} /><path d="M-80,0 l20,20 M28,0 l20,20" stroke="#fff" strokeWidth={6} opacity={0.6} strokeLinecap="round" /></g>}
      {sudor > 0 && [-130, -50, 40, 120].map((gx, i) => <Gota key={gx} x={gx} y={-104 + ((f * 2.4 + i * 34) % 130)} s={0.9} o={sudor} />)}
    </g>
  );
};
/** Levadura (Candida): célula ovalada con yema, cicatriz y pseudohifa. lentes/flotador para el balneario */
const Levadura: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string; ojos?: Ojos; boca?: BocaN; seed?: number; lentes?: boolean; flota?: boolean; maleta?: boolean; hifa?: boolean; baila?: number }> = ({ x, y, s = 1, r = 0, c = '#e8dcff', ojos = 'feliz', boca = 'grande', seed = 0, lentes, flota, maleta, hifa, baila = 1 }) => {
  const f = useCurrentFrame();
  const b = Math.abs(Math.sin(f / 5 + seed)) * 16 * baila;
  return (
    <g transform={`translate(${x},${y - b}) rotate(${r + Math.sin(f / 7 + seed) * 7 * baila}) scale(${s})`}>
      {hifa && [[INK, 58], [c, 44]].map(([k, w], i) => <path key={i} d="M40,60 Q100,130 190,120 Q270,116 320,190" fill="none" stroke={k as string} strokeWidth={w as number} strokeLinecap="round" />)}
      {hifa && [[120, 122], [212, 122], [278, 150]].map(([a, d]) => <path key={a} d={`M${a - 4},${d - 24} l10,46`} stroke="#8a6ac8" strokeWidth={5} />)}
      <circle cx={62} cy={-82} r={40} fill={c} {...P} /><circle cx={54} cy={-94} r={10} fill="#fff" opacity={0.8} />
      <ellipse rx={84} ry={102} fill={c} {...P} strokeWidth={7} />
      <path d="M40,-78 Q86,0 40,82 Q66,0 40,-78 Z" fill="#8a6ac8" opacity={0.5} /><ellipse cx={-34} cy={-56} rx={20} ry={13} fill="#fff" opacity={0.85} />
      <circle cx={24} cy={56} r={18} fill="#b08ae8" opacity={0.7} stroke="#7a50b8" strokeWidth={3} />
      <Ojitos y={-10} sep={32} r={21} tipo={ojos} piel={c} /><Boquita y={34} tipo={boca} w={19} />
      {lentes && <g><rect x={-62} y={-32} width={54} height={38} rx={14} fill="#1a1a28" {...P} strokeWidth={5} /><rect x={8} y={-32} width={54} height={38} rx={14} fill="#1a1a28" {...P} strokeWidth={5} /><path d="M-10,-18 L10,-18" stroke={INK} strokeWidth={8} /></g>}
      {flota && <g><ellipse cx={0} cy={66} rx={122} ry={40} fill="#ff5a7a" {...P} />{[-80, -20, 44, 96].map((q) => <path key={q} d={`M${q - 14},40 q6,26 0,56 l22,2 q6,-30 0,-60 Z`} fill="#fff" />)}</g>}
      {maleta && <g transform="translate(-96,56)"><path d="M-20,-34 q20,-24 40,0" fill="none" stroke={INK} strokeWidth={9} /><rect x={-42} y={-34} width={84} height={64} rx={10} fill="#c8884a" {...P} strokeWidth={5} /><path d="M-18,-34 v64 M18,-34 v64" stroke="#8a5a2a" strokeWidth={6} /></g>}
    </g>
  );
};
const Ventilador: React.FC<{ x: number; y: number; s?: number; on?: number }> = ({ x, y, s = 1, on = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={0} cy={330} rx={130} ry={30} fill="#3a4a68" {...P} /><rect x={-16} y={130} width={32} height={200} fill="#8a9ab8" {...P} />
      <circle r={170} fill="#bfe8ff" opacity={0.35} />
      <g transform={`rotate(${f * 27 * on})`}>{[0, 120, 240].map((a) => <path key={a} transform={`rotate(${a})`} d="M0,0 Q-70,-70 -20,-140 Q50,-150 0,0 Z" fill="#6ec8ff" {...P} strokeWidth={5} />)}</g>
      {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={Math.cos(i * 0.524) * 34} y1={Math.sin(i * 0.524) * 34} x2={Math.cos(i * 0.524) * 168} y2={Math.sin(i * 0.524) * 168} stroke={INK} strokeWidth={3} opacity={0.4} />)}
      <circle r={170} fill="none" stroke={INK} strokeWidth={14} /><circle r={170} fill="none" stroke="#dfe8f4" strokeWidth={6} /><circle r={40} fill="#ff7a5a" {...P} /><Ojitos sep={14} r={9} tipo={on ? 'feliz' : 'cerrados'} piel="#ff7a5a" />
    </g>
  );
};
/** Rachas de viento que se mueven hacia la derecha (dir 1) o izquierda */
const Viento: React.FC<{ y: number; x0?: number; x1?: number; dir?: number; n?: number; dy?: number; o?: number }> = ({ y, x0 = -100, x1 = 1180, dir = 1, n = 5, dy = 90, o = 0.8 }) => {
  const f = useCurrentFrame();
  return <g opacity={o}>{Array.from({ length: n }).map((_, i) => { const w = x1 - x0, u = (f * 9 + rnd(i) * w) % w, x = dir > 0 ? x0 + u : x1 - u; return <path key={i} d={`M${x},${y + i * dy} q${dir * 60},-26 ${dir * 120},0 q${dir * 50},24 ${dir * 90},-10`} fill="none" stroke="#e8fbff" strokeWidth={12} strokeLinecap="round" opacity={Math.sin((u / w) * Math.PI)} />; })}</g>;
};
const Vapor: React.FC<{ x: number; y: number; n?: number; w?: number }> = ({ x, y, n = 5, w = 300 }) => {
  const f = useCurrentFrame();
  return <g>{Array.from({ length: n }).map((_, k) => { const u = (f / 50 + k / n) % 1; return <circle key={k} cx={x + (rnd(k) - 0.5) * w + Math.sin(f / 10 + k) * 14} cy={y - u * 330} r={30 + u * 60} fill="#fff" opacity={0.28 * (1 - u)} />; })}</g>;
};
const Tarj: React.FC<{ x: number; y: number; s: number; c?: string; children: React.ReactNode }> = ({ x, y, s, c = '#fff7ea', children }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-190} y={-190} width={380} height={380} rx={48} fill="#000" opacity={0.25} transform="translate(10,14)" />
    <rect x={-190} y={-190} width={380} height={380} rx={48} fill={c} {...P} strokeWidth={8} /><rect x={-166} y={-172} width={332} height={24} rx={12} fill="#fff" opacity={0.6} />{children}
  </g>
);
/** Tejido visto de cerca (trama y urdimbre). hueco = separación entre hilos */
const Tela: React.FC<{ x: number; y: number; w: number; h: number; paso: number; grosor: number; c: string }> = ({ x, y, w, h, paso, grosor, c }) => {
  const nx = Math.floor(w / paso), ny = Math.floor(h / paso);
  return (
    <g>
      {Array.from({ length: nx }).map((_, i) => <g key={'v' + i}><rect x={x + i * paso + (paso - grosor) / 2} y={y} width={grosor} height={h} rx={grosor / 3} fill={c} stroke={INK} strokeWidth={4} /><rect x={x + i * paso + (paso - grosor) / 2 + 5} y={y} width={grosor * 0.2} height={h} fill="#fff" opacity={0.4} /></g>)}
      {Array.from({ length: ny }).map((_, j) => Array.from({ length: nx }).map((_, i) => (i + j) % 2 === 0 && <rect key={i + '-' + j} x={x + i * paso - 2} y={y + j * paso + (paso - grosor) / 2} width={paso + 4} height={grosor} rx={grosor / 3} fill={mix(c, '#000', 0.12)} stroke={INK} strokeWidth={4} />))}
    </g>
  );
};
/** Memo en la cama con la cobija hasta el cuello */
const EnCama: React.FC<{ cabeza: any; mov?: any; cobijaY?: number; children?: React.ReactNode; manos?: boolean; c?: string }> = ({ cabeza, mov, cobijaY = 1040, children, manos = false, c = '#7a5ad0' }) => {
  const f = useCurrentFrame();
  return (
    <Recamara hora={2} camaY={1250}>
      <path d="M230,1060 Q210,820 330,800 L750,800 Q870,820 850,1060 Z" fill="#f4f1ea" {...P} /><path d="M280,860 Q540,820 800,860" fill="none" stroke="#c8d0e0" strokeWidth={9} strokeLinecap="round" />
      <Persona r={MEMO_CASA} x={540} y={1060} s={0.95} mov={mov} cabeza={cabeza} />
      <Cobija y={cobijaY} c={c} />
      {[[260, 1300], [460, 1420], [690, 1300], [840, 1480], [330, 1560], [600, 1600]].map(([x, y], i) => <path key={i} transform={`translate(${x},${y}) rotate(${i * 40}) scale(1.4)`} d="M0,-22 L6,-7 L22,-7 L9,3 L14,19 L0,9 L-14,19 L-9,3 L-22,-7 L-6,-7 Z" fill={AMARILLO} stroke={INK} strokeWidth={3} />)}
      <rect x={74} y={1770} width={932} height={400} fill={c} />
      {manos && [420, 660].map((x) => <g key={x} transform={`translate(${x},${cobijaY + 24 + Math.sin(f / 3) * 2})`}>{[-36, -12, 12, 36].map((d) => <rect key={d} x={d - 13} y={-22} width={26} height={56} rx={13} fill={MEMO.piel} {...P} strokeWidth={5} />)}</g>)}
      {children}
    </Recamara>
  );
};

// =============== planos ===============
const P1: React.FC = () => { // ¿Es mejor dormir sin calzones?  (Memo sostiene un bóxer; zoom extremo a la tela)
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 40, 60], [960, 990, 1270])} s={f < 42 ? ip(f, [0, 42], [1.05, 1.22]) : ip(f, [42, 60], [1.22, 8], (t) => t * t)}>
        <Recamara hora={2} camaY={1330}>
          <Persona r={MEMO_CASA} x={540} y={1040} s={0.95} cabeza={{ boca: 'ondulada', cejas: 'picaro', mira: [0, 1] }} brazoI={{ e: [-250, 190], m: [-190, 190], mano: 'puño' }} brazoD={{ e: [250, 190], m: [190, 190], mano: 'puño' }} />
        </Recamara>
        <rect x={-200} y={1470} width={1500} height={700} fill="#3f6fae" {...P} /><path d="M-200,1470 L1300,1470 L1300,1540 Q540,1510 -200,1540 Z" fill="#f4f1ea" {...P} />
        <Calzon x={540} y={1330} s={1.05} r={Math.sin(f / 5) * 4} ojos="susto" boca="o" />
      </Cam>
      <rect width={1080} height={1920} fill="#fff" opacity={lin(f, [52, 60], [0, 0.9])} />
    </Stage>
  );
};
const P2: React.FC = () => { // Para tu zona íntima puede ser un descanso…
  const f = useCurrentFrame();
  const sw = Math.sin(f / 18) * 16;
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={1020} s={ip(f, [0, 14, 86], [1.7, 1.05, 1.14])}>
        <Playa horizonte={1060}>
          {[110, 970].map((x) => <g key={x}><path d={`M${x},1720 L${x},760`} stroke={INK} strokeWidth={44} strokeLinecap="round" /><path d={`M${x},1720 L${x},760`} stroke="#a8743a" strokeWidth={32} strokeLinecap="round" /></g>)}
          <g transform={`translate(${sw},0)`}>
            <path d="M110,850 Q300,1180 540,1200 Q780,1180 970,850" fill="none" stroke={INK} strokeWidth={8} />
            <Pielcita x={540} y={1090} s={1.35} r={-6 + sw * 0.3} ojos="feliz" boca="grande" lentes brazos />
            <path d="M190,960 Q300,1330 540,1350 Q780,1330 890,960 Q770,1240 540,1262 Q310,1240 190,960 Z" fill="#ff7a5a" {...P} strokeWidth={8} />
            {[[330, 1220], [460, 1296], [620, 1296], [750, 1220]].map(([x, y]) => <path key={x} d={`M${x},${y} l10,44`} stroke="#ffe0a0" strokeWidth={16} strokeLinecap="round" />)}
          </g>
          <Viento y={700} n={4} dy={110} />
        </Playa>
      </Cam>
      {f < 14 && <Impacto x={540} y={1020} t={(f + 1) / 15} r={330} c="#fff6a0" />}
    </Stage>
  );
};
const P3: React.FC = () => { // pero no es magia.
  const f = useCurrentFrame();
  return (
    <Stage colores={['#7a1a4a', '#1a0410']} bokeh={false}>
      {[-1, 1].map((k) => <g key={k} transform={`translate(540,0) scale(${k},1)`}>{[0, 1, 2].map((i) => <path key={i} d={`M${330 + i * 80},-20 L${430 + i * 80},-20 Q${470 + i * 80 + Math.sin(f / 14 + i) * 8},900 ${430 + i * 80},1920 L${330 + i * 80},1920 Q${290 + i * 80},900 ${330 + i * 80},-20 Z`} fill={i % 2 ? '#c01e3a' : '#e0304a'} {...P} />)}</g>)}
      <path d="M300,460 L780,460 L1000,1700 L80,1700 Z" fill="#fff6c0" opacity={0.13} /><rect x={-20} y={1560} width={1120} height={400} fill="#8a5230" {...P} />
      <Calzon x={540} y={ip(f, [0, 16], [1240, 860])} s={1.25 * pop(f, 0)} ojos="feliz" boca="grande" r={Math.sin(f / 5) * 5} />
      <path d="M330,1190 L750,1190 L700,1560 L380,1560 Z" fill="#22222e" {...P} strokeWidth={8} /><path d="M338,1230 L742,1230 L734,1290 L346,1290 Z" fill="#e8303a" /><ellipse cx={540} cy={1190} rx={280} ry={50} fill="#2e2e3c" {...P} strokeWidth={8} /><ellipse cx={540} cy={1186} rx={196} ry={26} fill="#0c0c14" />
      {Array.from({ length: 10 }).map((_, i) => <path key={i} transform={`translate(${540 + Math.cos(i * 0.63) * (340 + Math.sin(f / 5 + i) * 30)},${880 + Math.sin(i * 0.63) * 290}) rotate(${f * 4}) scale(${0.8 + 0.5 * Math.abs(Math.sin(f / 5 + i))})`} d="M0,-26 L6,-6 L26,0 L6,6 L0,26 L-6,6 L-26,0 L-6,-6 Z" fill={AMARILLO} stroke={INK} strokeWidth={3} />)}
      <Tache x={800} y={1080} s={2.3 * pop(f, 20)} />
    </Stage>
  );
};
const P4: React.FC = () => { // Piénsalo:
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={950} s={ip(f, [0, 26], [1.1, 1.25])}>
        <Parque camino={1450}>
          <Persona r={REPARTO.memo} x={540} y={1060} s={0.98} cabeza={{ boca: 'plana', cejas: 'picaro' }} {...pose('piensa', f)} />
          <path d="M-300,2000 L-300,1470 Q0,1390 200,1450 Q420,1380 640,1450 Q880,1380 1080,1450 Q1240,1420 1400,1480 L1400,2000 Z" fill="#3fa850" {...P} />
        </Parque>
      </Cam>
    </Stage>
  );
};
const P5: React.FC = () => { // todo el día va encerrada, (celda de tela con cierre)
  const f = useCurrentFrame();
  return (
    <Stage colores={['#3a5a9a', '#0a1228']} bokeh={false}>
      <Tela x={-60} y={-40} w={1260} h={2060} paso={90} grosor={78} c="#4a72b8" />
      <Cam cx={540} cy={1040} s={ip(f, [0, 48], [1.0, 1.1])}>
        <rect x={170} y={740} width={740} height={760} rx={60} fill="#141c34" {...P} strokeWidth={14} />
        <path d="M190,1440 Q540,1360 890,1440 L890,1480 L190,1480 Z" fill="#2a3a5a" />
        <Pielcita x={540} y={1160} s={1.45} ojos="susto" boca="triste" sudor={1} rojo={0.4} />
        {[250, 395, 540, 685, 830].map((x) => <g key={x}><rect x={x - 17} y={740} width={34} height={760} fill="#8ab0e8" {...P} strokeWidth={6} /><rect x={x - 10} y={746} width={8} height={748} fill="#fff" opacity={0.5} /></g>)}
        <rect x={150} y={720} width={780} height={46} rx={16} fill="#ff5a6a" {...P} strokeWidth={7} /><rect x={150} y={1480} width={780} height={46} rx={16} fill="#ff5a6a" {...P} strokeWidth={7} />
      </Cam>
      <Reloj x={540} y={580} r={92} hora={8 + f / 4} ojos="sueño" />
    </Stage>
  );
};
const P6: React.FC = () => { // como un pie dentro de una bota.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 54], [1.0, 1.1])}>
        <CalleNavidad suelo={1440}>
          <g transform="translate(500,1080)">
            <ellipse cx={60} cy={430} rx={470} ry={40} fill="#000" opacity={0.25} />
            <path d="M-300,-470 L130,-470 L140,60 Q330,80 460,180 Q520,240 510,340 L-300,340 Z" fill="#8a5230" {...P} strokeWidth={11} />
            <path d="M-240,-440 L74,-440 L84,110 Q290,130 400,220 Q446,260 440,300 L-240,300 Z" fill="#3a1c10" {...P} strokeWidth={6} />
            <path d="M-310,330 L520,330 L520,410 L-310,410 Z" fill="#2a2a36" {...P} strokeWidth={9} />{Array.from({ length: 10 }).map((_, i) => <rect key={i} x={-296 + i * 82} y={396} width={48} height={30} rx={6} fill="#2a2a36" stroke={INK} strokeWidth={4} />)}
            {[-380, -300, -220, -140, -60].map((yy) => <g key={yy}><circle cx={108} cy={yy} r={13} fill="#ffd23f" {...P} strokeWidth={4} /></g>)}
            <path d="M-320,-500 L150,-500 Q180,-450 150,-410 L-320,-410 Q-350,-450 -320,-500 Z" fill="#f4e4c8" {...P} strokeWidth={8} />
            {/* pie */}
            <path d="M-190,-410 L20,-410 Q34,-60 50,110 Q230,130 340,210 Q400,262 340,286 L-170,286 Q-230,200 -200,40 Z" fill="#f4d0b0" {...P} strokeWidth={8} /><path d="M-170,-400 Q-180,-100 -176,60 Q-200,190 -160,270" fill="none" stroke="#dcb090" strokeWidth={24} strokeLinecap="round" />
            {[[366, 262, 34], [330, 226, 28], [292, 200, 25], [256, 182, 22]].map(([a, b, r], i) => <circle key={i} cx={a} cy={b} r={r} fill="#f4d0b0" {...P} strokeWidth={5} />)}
            <Ojitos x={-70} y={-30} sep={54} r={38} tipo="susto" piel="#f4d0b0" /><Boquita x={-70} y={54} tipo="triste" w={34} />
            {[-160, -20, 90, 220].map((gx, i) => <Gota key={gx} x={gx} y={(i > 1 ? 130 : -260) + ((f * 3 + i * 40) % 130)} s={1.3} />)}
          </g>
          <Vapor x={420} y={600} n={5} w={260} />
        </CalleNavidad>
      </Cam>
    </Stage>
  );
};
const P7: React.FC = () => { // Calor, sudor (corte de piel real bajo la tela)
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="vino">
      <Cam cx={540} cy={1060} s={ip(f, [0, 12, 46], [2.0, 1.0, 1.08])}>
        <PielReal S={840} resalta="sudoripara" />
        <Tela x={-100} y={690} w={1300} h={104} paso={52} grosor={48} c="#4a72b8" />
        {Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M${110 + i * 210},${670 - ((f * 2 + i * 30) % 70)} q26,-22 0,-46 q-26,-22 0,-46`} fill="none" stroke="#ff8a3c" strokeWidth={14} strokeLinecap="round" opacity={0.85} />)}
        {f > 18 && Array.from({ length: 9 }).map((_, i) => <Gota key={i} x={70 + i * 118} y={826 - Math.min(16, (f - 18)) + Math.sin(f / 5 + i) * 4} s={1.25 * pop(f, 18 + i * 2)} />)}
      </Cam>
      <Callout x={200} y={800} tx={250} ty={560} t="Tela pegada" o={lin(f, [4, 10], [0, 1])} s={1.1} />
      <Callout x={660} y={836} tx={690} ty={600} t="Sudor atrapado" o={lin(f, [22, 28], [0, 1])} s={0.95} />
      <Escala texto="1 mm" o={lin(f, [0, 8], [0, 1])} />
    </LaminaDoc>
  );
};
const P8: React.FC = () => { // y cero ventilación.
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={1040} s={ip(f, [0, 38], [1.0, 1.1])}>
        <Sala piso={1480}>
          <Ventilador x={540} y={1050} s={1.45} on={0} />
          <g transform="translate(300,810)" stroke="#fff" strokeWidth={5} fill="none" opacity={0.85}>{[0, 1, 2, 3, 4].map((k) => <line key={k} x1={0} y1={0} x2={Math.cos(k * 0.4) * 210} y2={Math.sin(k * 0.4) * 210} />)}{[70, 130, 190].map((r) => <path key={r} d={Array.from({ length: 5 }).map((_, k) => `${k ? 'L' : 'M'}${Math.cos(k * 0.4) * r},${Math.sin(k * 0.4) * r}`).join(' ')} />)}</g>
          <Cifra x={820} y={840} texto="0" s={0.95 * pop(f, 6)} />
        </Sala>
      </Cam>
    </Stage>
  );
};
const P9: React.FC = () => { // Y a los hongos eso les encanta:
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="noche">
      <Cam cx={540} cy={1060} s={ip(f, [0, 14, 70], [2.4, 1.0, 1.08])}>
        <Levadura x={330} y={850} s={1.35} hifa seed={0} /><Levadura x={790} y={960} s={1.1} seed={2} c="#ffe0f0" boca="sonrisa" />
        <Levadura x={260} y={1300} s={1.0} seed={4} c="#e0f0ff" /><Levadura x={600} y={1360} s={1.4} seed={5} hifa boca="sonrisa" /><Levadura x={880} y={660} s={0.7} seed={7} c="#e0f0ff" /><Levadura x={900} y={1290} s={0.7} seed={8} />
      </Cam>
      {f < 14 && <Impacto x={540} y={1040} t={(f + 1) / 15} r={330} c="#fff" />}
      <Callout x={330} y={800} tx={560} ty={590} t="Levadura Candida" o={lin(f, [16, 24], [0, 1])} s={1.1} />
      <Escala texto="5 µm" o={lin(f, [6, 14], [0, 1])} />
    </LaminaDoc>
  );
};
const P10: React.FC = () => { // lo calientito y húmedo es su balneario.
  const f = useCurrentFrame();
  return (
    <Stage colores={['#ff9a6a', '#7a2050']} bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 86], [1.0, 1.1])}>
        <circle cx={820} cy={680} r={110} fill={AMARILLO} {...P} strokeWidth={8} />{Array.from({ length: 10 }).map((_, i) => <line key={i} x1={820 + Math.cos(i * 0.628 + f / 40) * 134} y1={680 + Math.sin(i * 0.628 + f / 40) * 134} x2={820 + Math.cos(i * 0.628 + f / 40) * 172} y2={680 + Math.sin(i * 0.628 + f / 40) * 172} stroke={AMARILLO} strokeWidth={15} strokeLinecap="round" />)}
        <path d="M-200,1100 Q100,1000 300,1060 Q560,980 800,1050 Q1000,1000 1300,1080 L1300,2100 L-200,2100 Z" fill="#f79aa4" {...P} strokeWidth={8} />
        {/* palmeras de vello */}
        {[90, 980].map((x, i) => <g key={x}><path d={`M${x},1240 Q${x + (i ? -40 : 40)},980 ${x + (i ? -20 : 20)},740`} fill="none" stroke={INK} strokeWidth={34} strokeLinecap="round" /><path d={`M${x},1240 Q${x + (i ? -40 : 40)},980 ${x + (i ? -20 : 20)},740`} fill="none" stroke="#6a3a1e" strokeWidth={22} strokeLinecap="round" />{[0, 60, 120, 180, 240, 300].map((a) => <path key={a} transform={`translate(${x + (i ? -20 : 20)},740) rotate(${a + Math.sin(f / 16) * 5})`} d="M0,0 Q70,-46 150,20 Q70,4 0,0 Z" fill="#4cba6a" {...P} strokeWidth={5} />)}</g>)}
        <ellipse cx={540} cy={1360} rx={470} ry={190} fill="#c8506a" {...P} strokeWidth={9} /><ellipse cx={540} cy={1344} rx={430} ry={160} fill="#4ab4e8" {...P} strokeWidth={6} />
        {[0, 1, 2].map((k) => <ellipse key={k} cx={540} cy={1344} rx={150 + ((f * 2 + k * 90) % 270)} ry={50 + ((f * 2 + k * 90) % 270) * 0.38} fill="none" stroke="#dff6ff" strokeWidth={6} opacity={0.5} />)}
        <Levadura x={320} y={1290} s={1.05} lentes flota seed={0} baila={0.4} /><Levadura x={740} y={1310} s={1.15} lentes flota seed={3} c="#ffe0f0" baila={0.4} /><Levadura x={530} y={1400} s={0.95} flota seed={5} c="#e0f0ff" baila={0.4} />
        <Vapor x={540} y={1240} n={8} w={760} />
        <Levadura x={540} y={ip(f % 60, [0, 14, 30], [900, 780, 1180])} s={0.8} r={(f % 60) * 12} seed={8} baila={0} boca="grande" />
      </Cam>
    </Stage>
  );
};
const P11: React.FC = () => { // Por eso, de noche,
  const f = useCurrentFrame();
  return (
    <Stage colores={['#2a3a7a', '#060a20']} bokeh={false}>
      {Array.from({ length: 50 }).map((_, i) => <circle key={i} cx={rnd(i) * 1080} cy={rnd(i + 60) * 1300} r={2 + rnd(i + 3) * 5} fill="#fff" opacity={0.4 + 0.5 * Math.abs(Math.sin(f / 9 + i))} />)}
      <Cam cx={540} cy={1040} s={ip(f, [0, 40], [1.0, 1.12])}>
        <g transform={`translate(760,${ip(f, [0, 24], [1000, 720])})`}><circle r={210} fill="#fff6c0" opacity={0.15} /><circle r={140} fill="#fff2b0" {...P} strokeWidth={8} /><circle cx={-50} cy={-60} r={22} fill="#e8d48a" /><circle cx={66} cy={56} r={28} fill="#e8d48a" /><circle cx={60} cy={-70} r={14} fill="#e8d48a" /><Ojitos y={-4} sep={42} r={24} tipo="sueño" piel="#fff2b0" /><Boquita y={48} w={20} /></g>
        <path d="M-300,1520 Q540,1400 1400,1520 L1400,2200 L-300,2200 Z" fill="#dfe8fa" {...P} />
        <CasaNevada x={150} y={1060} w={620} c="#4a5a9a" />
        <Zzz x={330} y={800} s={1.6} />
      </Cam>
    </Stage>
  );
};
const P12: React.FC = () => { // la ropa floja deja pasar el aire (apretada vs. floja)
  const f = useCurrentFrame();
  const Lado: React.FC<{ y: number; flojo: boolean; o: number }> = ({ y, flojo, o }) => (
    <g opacity={o}>
      <clipPath id={'lado' + (flojo ? 1 : 0)}><rect x={60} y={y - 230} width={960} height={460} rx={44} /></clipPath>
      <rect x={60} y={y - 230} width={960} height={460} rx={44} fill={flojo ? '#1f7a6a' : '#8a2a3a'} {...P} strokeWidth={9} />
      <g clipPath={`url(#lado${flojo ? 1 : 0})`}>
        <path d={`M40,${y + 120} ${Array.from({ length: 13 }).map((_, i) => `q40,-34 80,0`).join(' ')} L1080,${y + 260} L40,${y + 260} Z`} fill="#f6c8a0" {...P} /><path d={`M40,${y + 178} L1080,${y + 178} L1080,${y + 260} L40,${y + 260} Z`} fill="#f79aa4" {...P} strokeWidth={4} />
        {flojo ? Array.from({ length: 8 }).map((_, i) => <ellipse key={i} cx={120 + i * 124} cy={y - 40 + Math.sin(f / 7 + i * 0.7) * 16} rx={34} ry={20} fill="#f4f1ea" {...P} />) : Array.from({ length: 17 }).map((_, i) => <ellipse key={i} cx={80 + i * 58} cy={y + 88} rx={32} ry={20} fill="#4a72b8" {...P} />)}
        {Array.from({ length: 6 }).map((_, i) => { const u = (f * 0.035 + i / 6) % 1; const yy = flojo ? y - 220 + u * 320 : y - 220 + Math.min(u * 420, 240) - Math.max(0, u * 420 - 240) * 0.8; const xx = 182 + i * 124 + (flojo ? 0 : Math.max(0, u * 420 - 240) * 0.5); return <g key={'a' + i} transform={`translate(${xx},${yy}) rotate(90)`} opacity={Math.min(1, (1 - u) * 4)}><path d="M-40,-9 L8,-9 L8,-26 L42,0 L8,26 L8,9 L-40,9 Z" fill="#9af0ff" {...P} strokeWidth={5} /></g>; })}
        {!flojo && [140, 380, 620, 860].map((x, i) => <Gota key={x} x={x} y={y + 128 + Math.sin(f / 4 + i) * 4} s={1.1} />)}
      </g>
      {flojo ? <Palomita x={960} y={y - 190} s={1.3} /> : <Tache x={960} y={y - 190} s={1.3} />}
    </g>
  );
  return (
    <LaminaDoc tono="petroleo">
      <g transform={`translate(0,${ip(f, [0, 10], [60, 0])})`}><Lado y={810} flojo={false} o={lin(f, [0, 6], [0, 1])} /><Lado y={1370} flojo o={lin(f, [6, 14], [0, 1])} /></g>
      <Callout x={250} y={890} tx={300} ty={640} t="Apretada" o={lin(f, [6, 12], [0, 1])} s={1.2} /><Callout x={250} y={1330} tx={300} ty={1200} t="Floja" o={lin(f, [14, 20], [0, 1])} s={1.2} />
    </LaminaDoc>
  );
};
const P13: React.FC = () => { // y la piel se seca. (los hongos hacen maletas)
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <TejidoCuerpo frio={0.6}>
        <Cam cx={540} cy={1060} s={ip(f, [0, 46], [1.0, 1.08])}>
          <Pielcita x={390} y={1120} s={1.55} ojos="feliz" boca="grande" brazos sudor={lin(f, [0, 18], [1, 0])} />
          {Array.from({ length: 6 }).map((_, i) => { const u = (f / 30 + i / 6) % 1; return <Gota key={i} x={200 + i * 78} y={900 - u * 300} s={1 - u * 0.8} o={1 - u} />; })}
          <Levadura x={ip(f, [0, 46], [760, 930], (t) => t)} y={1190} s={0.95} ojos="susto" boca="triste" maleta seed={1} /><Levadura x={ip(f, [0, 46], [860, 1080], (t) => t)} y={1420} s={0.8} ojos="susto" boca="triste" maleta seed={3} c="#ffe0f0" />
          <Viento y={760} n={6} dy={130} />
        </Cam>
      </TejidoCuerpo>
    </Stage>
  );
};
const P14: React.FC = () => { // En ellas, puede ayudar
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={980} s={ip(f, [0, 34], [1.0, 1.12])}>
        <Bano lavaboY={1440} vapor={false}>
          <Persona r={MARIANA} x={540} y={1050} s={0.98} mov={rebote(f, 0.5, 0.3)} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0, 0] }} {...pose('pulgar', f)} />
        </Bano>
      </Cam>
    </Stage>
  );
};
const P15: React.FC = () => { // si los hongos vuelven seguido. (calendario y hongos con boleto de regreso)
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="vino">
      <Cam cx={540} cy={1040} s={ip(f, [0, 58], [1.0, 1.06])}>
        <CalendarioPared x={540} y={880} s={1.35} cara mira={Math.sin(f / 6)} hojas={1} />
        <path d="M-100,1560 L1200,1560 L1200,2000 L-100,2000 Z" fill="#f79aa4" {...P} /><path d="M-100,1560 L1200,1560 L1200,1610 L-100,1610 Z" fill="#f6c8a0" {...P} strokeWidth={4} />
        {[0, 1, 2].map((k) => <Levadura key={k} x={ip(f, [k * 12, k * 12 + 30], [-160, 820 - k * 270])} y={1440} s={1.05} maleta seed={k * 2} c={['#e8dcff', '#ffe0f0', '#e0f0ff'][k]} boca="grande" />)}
        <g transform={`translate(860,680) rotate(${f * 7}) scale(${pop(f, 12)})`}>{[0, 180].map((a) => <g key={a} transform={`rotate(${a})`}><path d="M-70,0 A70,70 0 0 1 56,-42" fill="none" stroke={INK} strokeWidth={34} /><path d="M-70,0 A70,70 0 0 1 56,-42" fill="none" stroke={AMARILLO} strokeWidth={20} /><path d="M34,-76 L92,-40 L36,-6 Z" fill={AMARILLO} {...P} strokeWidth={6} /></g>)}</g>
      </Cam>
    </LaminaDoc>
  );
};
const P16: React.FC = () => { // Ojo: lo que se ventila
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={960} s={ip(f, [0, 12, 44], [1.5, 1.05, 1.12])}>
        <Consultorio piso={1420}>
          <Persona r={LUPE} x={500} y={1050} s={0.98} mov={susto(f, 0)} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [0, 0] }} brazoI={reposo.brazoI} brazoD={{ e: [290, 110], m: [240, -130], mano: 'señala' }} />
          <rect x={-200} y={1440} width={1500} height={600} fill="#2a6a60" {...P} /><rect x={-200} y={1420} width={1500} height={40} fill="#f4f6f8" {...P} />
        </Consultorio>
      </Cam>
      <g transform={`translate(860,760) scale(${pop(f, 4)})`}><path d="M-130,0 Q0,-110 130,0 Q0,110 -130,0 Z" fill="#fff" {...P} strokeWidth={9} /><circle r={48} fill="#3a9a6a" {...P} /><circle r={22} fill={INK} /><circle cx={-14} cy={-16} r={11} fill="#fff" /></g>
    </Stage>
  );
};
/** Casa-metáfora: dentro = 0 fachada con viento, 1 = corte con el interior limpio */
const P17: React.FC = () => { // es la piel de afuera.
  const f = useCurrentFrame();
  return (
    <Stage colores={['#5ab8e8', '#1a4a7a']} bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 50], [1.05, 1.15])}>
        <path d="M-200,1500 L1300,1500 L1300,2200 L-200,2200 Z" fill="#5ab85a" {...P} />
        <path d="M200,860 L880,860 L880,1500 L200,1500 Z" fill="#f6c8a0" {...P} strokeWidth={12} />
        {Array.from({ length: 5 }).map((_, r) => Array.from({ length: 6 }).map((_, c) => <path key={r + '-' + c} d={`M${215 + c * 112 + (r % 2) * 30},${900 + r * 124} h80 v70 h-80 Z`} fill="none" stroke="#dc9a70" strokeWidth={5} opacity={0.6} />))}
        <path d="M130,880 L540,560 L950,880 Z" fill="#f08a7a" {...P} strokeWidth={12} />
        <rect x={470} y={1220} width={150} height={280} rx={70} fill="#8a4a3a" {...P} strokeWidth={8} /><circle cx={590} cy={1370} r={11} fill={AMARILLO} {...P} strokeWidth={3} />
        <g transform="translate(540,1040)"><Ojitos sep={130} r={62} tipo="feliz" piel="#f6c8a0" /></g>
        <path d="M150,850 L540,545 L930,850" fill="none" stroke={AMARILLO} strokeWidth={16} opacity={0.5 + 0.4 * Math.sin(f / 4)} /><path d="M186,870 L186,1494 M894,870 L894,1494" stroke={AMARILLO} strokeWidth={16} opacity={0.5 + 0.4 * Math.sin(f / 4)} />
        <Viento y={700} n={7} dy={120} />
      </Cam>
      <Callout x={850} y={1000} tx={640} ty={1575} t="Vulva: piel externa" o={lin(f, [6, 14], [0, 1])} s={0.95} />
    </Stage>
  );
};
const P18: React.FC = () => { // Lo de adentro se limpia solito. (lactobacilos con trapeador)
  const f = useCurrentFrame();
  const Trapeador: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => <g transform={`translate(${x},${y}) rotate(${r})`}><rect x={-9} y={-230} width={18} height={240} rx={9} fill="#a8703a" {...P} strokeWidth={5} /><path d="M-60,6 L60,6 L84,70 L-84,70 Z" fill="#fff" {...P} strokeWidth={5} />{[-44, -14, 16, 46].map((d) => <line key={d} x1={d} y1={16} x2={d * 1.3} y2={66} stroke="#9ab8d0" strokeWidth={6} />)}</g>;
  return (
    <Stage colores={['#ff9ab8', '#7a1a44']} bokeh={false}>
      <TejidoCuerpo tono={0.1}>
        <Cam cx={540} cy={1060} s={ip(f, [0, 14, 64], [1.6, 1.0, 1.08])}>
          <path d="M-200,1440 Q540,1380 1300,1440 L1300,2100 L-200,2100 Z" fill="#ffb8cc" {...P} strokeWidth={8} /><path d="M-200,1470 Q540,1410 1300,1470" fill="none" stroke="#fff" strokeWidth={16} opacity={0.7} strokeDasharray="120 60" />
          {[[230, '#7ed957', 0], [540, '#5ac8e8', 2], [850, '#ffd23f', 4]].map(([x, c, sd], i) => <g key={i}>
            <Bacilo x={(x as number) + Math.sin(f / 5 + i) * 26} y={1180} s={1.35} c={c as string} ojos="feliz" boca="grande" baila={0.8} seed={sd as number} />
            <Trapeador x={(x as number) + 116 + Math.sin(f / 5 + i) * 50} y={1370} r={Math.sin(f / 5 + i) * 16} /></g>)}
          {Array.from({ length: 12 }).map((_, i) => <path key={i} transform={`translate(${90 + rnd(i) * 900},${700 + rnd(i + 4) * 640}) scale(${0.9 * Math.abs(Math.sin(f / 7 + i))})`} d="M0,-26 L6,-6 L26,0 L6,6 L0,26 L-6,6 L-26,0 L-6,-6 Z" fill="#fff" stroke={INK} strokeWidth={3} />)}
        </Cam>
      </TejidoCuerpo>
      <Callout x={540} y={1060} tx={600} ty={680} t="Lactobacilos" o={lin(f, [14, 22], [0, 1])} s={1.2} />
    </Stage>
  );
};
/** Fábrica de los «gemelos»: dos calderas redondas con cara, banda y nadadores. fresco 0-1 */
const Fabrica: React.FC<{ fresco: number; vel?: number }> = ({ fresco, vel = 1 }) => {
  const f = useCurrentFrame();
  const c = mix('#ff9a7a', '#8ad0ff', fresco);
  return (
    <g>
      <rect x={-300} y={-200} width={1700} height={2400} fill={mix('#5a2a3a', '#20466a', fresco)} />
      {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={-300 + i * 150} y={-200} width={70} height={2400} fill="#fff" opacity={0.04} />)}
      {[330, 750].map((x) => <g key={'t' + x}><path d={`M${x},760 L${x},520 L540,520 L540,400`} fill="none" stroke={INK} strokeWidth={58} strokeLinejoin="round" /><path d={`M${x},760 L${x},520 L540,520 L540,400`} fill="none" stroke="#c8d0dc" strokeWidth={42} strokeLinejoin="round" /></g>)}
      {[330, 750].map((x, i) => <g key={x} transform={`translate(${x},${930 + Math.sin(f / 5 + i) * 6})`}>
        <ellipse rx={196} ry={208} fill={c} {...P} strokeWidth={11} /><path d="M70,-186 Q230,0 70,190 Q160,0 70,-186 Z" fill="#000" opacity={0.13} /><ellipse cx={-76} cy={-104} rx={50} ry={30} fill="#fff" opacity={0.6} />
        {[0, 1, 2, 3, 4, 5].map((k) => <circle key={k} cx={Math.cos(k * 1.047) * 172} cy={Math.sin(k * 1.047) * 184} r={10} fill="#dfe6ee" stroke={INK} strokeWidth={4} />)}
        <Ojitos y={-20} sep={60} r={42} tipo={fresco > 0.5 ? 'feliz' : 'normal'} piel={c} /><Boquita y={60} tipo={fresco > 0.5 ? 'grande' : 'sonrisa'} w={36} />
        <path d="M-150,-120 Q-150,-240 0,-240 Q150,-240 150,-120 Q0,-160 -150,-120 Z" fill={AMARILLO} {...P} strokeWidth={8} /><rect x={-170} y={-140} width={340} height={26} rx={13} fill="#e8a820" {...P} strokeWidth={5} />
      </g>)}
      {[330, 750].map((x) => <path key={'s' + x} d={`M${x - 50},1120 L${x + 50},1120 L${x + 36},1230 L${x - 36},1230 Z`} fill="#8a9ab0" {...P} strokeWidth={7} />)}
      <rect x={-300} y={1400} width={1700} height={70} rx={20} fill="#3a3a4c" {...P} strokeWidth={8} />{Array.from({ length: 16 }).map((_, i) => <circle key={i} cx={-260 + ((i * 110 + f * 4 * vel) % 1700)} cy={1436} r={17} fill="#8a9ab0" stroke={INK} strokeWidth={4} />)}
      <rect x={-300} y={1470} width={1700} height={800} fill="#22222e" {...P} />
      {Array.from({ length: 8 }).map((_, i) => <Nadador key={i} x={-200 + ((i * 215 + f * 4 * vel) % 1700)} y={1340} s={0.62} seed={i} gorro={['#ff5a7a', '#3f9fff', '#ffd23f', '#7ed957'][i % 4]} ojos="feliz" vel={vel} />)}
    </g>
  );
};
const P19: React.FC = () => { // En ellos, los testículos son una fábrica
  const f = useCurrentFrame();
  return <Stage fondo="calor" bokeh={false}><Cam cx={540} cy={1040} s={ip(f, [0, 16, 70], [1.5, 0.98, 1.04])}><Fabrica fresco={0.1} /></Cam></Stage>;
};
const P20: React.FC = () => { // que trabaja mejor en fresco.
  const f = useCurrentFrame();
  const fr = lin(f, [4, 22], [0.1, 1]);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1040} s={1.04}><Fabrica fresco={fr} vel={2.2} /><Viento y={720} n={6} dy={110} o={fr} /></Cam>
      {/* termómetro */}
      <g transform={`translate(540,1610) scale(${pop(f, 6)})`}><rect x={-330} y={-52} width={660} height={104} rx={52} fill="#fff" {...P} strokeWidth={8} /><rect x={-230} y={-18} width={530} height={36} rx={18} fill="#dfe6ee" stroke={INK} strokeWidth={4} /><rect x={-230} y={-18} width={ip(f, [6, 26], [440, 220])} height={36} rx={18} fill={mix('#ff4a4a', '#3f9fff', fr)} /><circle cx={-262} r={46} fill={mix('#ff4a4a', '#3f9fff', fr)} {...P} /><Ojitos x={-262} y={-2} sep={15} r={10} tipo="feliz" piel="#3f9fff" /></g>
      <Callout x={330} y={1060} tx={440} ty={560} t="2-4 °C menos que el cuerpo" o={lin(f, [14, 22], [0, 1])} s={0.95} />
    </Stage>
  );
};
const P21: React.FC = () => { // En un estudio con más de seiscientos hombres,
  const f = useCurrentFrame();
  const n = Math.round(ip(f, [6, 56], [0, 656]));
  const pieles = ['#f4d0b0', '#c8885a', '#8a5636', '#e8b088', '#6a3e26'], pelos = ['#3a2a1e', '#1d1416', '#d8a03a', '#c8402a', '#8a8a92'];
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1040} s={ip(f, [0, 76], [1.12, 1.0])}>
        <Laboratorio mesa={false}>
          {Array.from({ length: 35 }).map((_, i) => { const r = Math.floor(i / 7), c = i % 7, k = pop(f, 4 + i); const px = 90 + c * 150 + (r % 2) * 40 - 20, py = 960 + r * 150;
            return <g key={i} transform={`translate(${px},${py + Math.sin(f / 5 + i) * 5}) scale(${k * 0.95})`}><path d="M-60,110 Q-60,44 0,44 Q60,44 60,110 Z" fill={['#ff7a5a', '#3f9fff', '#7ed957', '#ffd23f', '#b07aff'][(i * 3) % 5]} {...P} strokeWidth={5} /><circle r={48} fill={pieles[(i * 2) % 5]} {...P} strokeWidth={5} /><path d="M-48,-6 Q-50,-56 0,-58 Q50,-56 48,-6 Q20,-34 -48,-6 Z" fill={pelos[(i * 3) % 5]} {...P} strokeWidth={4} /><Ojitos y={2} sep={18} r={9} tipo={i % 4 ? 'feliz' : 'normal'} piel="#e8b088" /><Boquita y={24} w={9} /></g>; })}
        </Laboratorio>
      </Cam>
      <Cifra x={540} y={760} texto={`${n}`} s={1.2} />
    </Stage>
  );
};
const P22: React.FC = () => { // los de bóxer flojo tenían (tendedero)
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Parque camino={1500}>
        <path d="M-20,740 Q540,830 1100,740" fill="none" stroke={INK} strokeWidth={12} /><path d="M-20,740 Q540,830 1100,740" fill="none" stroke="#f4f1ea" strokeWidth={5} />
        <Calzon x={320} y={940} s={1.12 * pop(f, 0)} r={Math.sin(f / 7) * 6} c="#8ad0ff" corazones={false} ojos="feliz" boca="grande" />
        <Calzon x={810} y={920} s={0.95 * pop(f, 6)} flojo={0} c="#ff8a7a" corazones={false} ojos="susto" boca="triste" r={Math.sin(f / 9) * 2} />
        {[200, 440, 730, 890].map((x) => <rect key={x} x={x - 9} y={(x < 500 ? 756 : 762)} width={18} height={64} rx={6} fill="#e8b86a" {...P} strokeWidth={4} />)}
        <Palomita x={300} y={1260} s={1.7 * pop(f, 10)} /><Viento y={860} n={3} dy={150} />
      </Parque>
    </Stage>
  );
};
const P23: React.FC = () => { // veinticinco por ciento (barras)
  const f = useCurrentFrame();
  const k = ip(f, [4, 26], [0, 1]);
  const x0 = 210, y0 = 1420, h = 640;
  return (
    <LaminaDoc tono="noche">
      <rect x={60} y={560} width={960} height={1020} rx={44} fill="#000" opacity={0.3} transform="translate(12,18)" /><rect x={60} y={560} width={960} height={1020} rx={44} fill="#fffaf0" {...P} strokeWidth={8} />
      <Ejes x={x0} y={y0} w={700} h={h} yl="concentración" />
      <rect x={290} y={y0 - 420 * k} width={210} height={420 * k} rx={14} fill="#ff8a7a" {...P} strokeWidth={8} /><rect x={620} y={y0 - 525 * k} width={210} height={525 * k} rx={14} fill="#5ab8ff" {...P} strokeWidth={8} />
      <rect x={620} y={y0 - 525 * k} width={210} height={105 * k} rx={14} fill={AMARILLO} {...P} strokeWidth={8} /><path d={`M500,${y0 - 420 * k} L870,${y0 - 420 * k}`} stroke={INK} strokeWidth={6} strokeDasharray="16 12" />
      <Etiq x={395} y={1500} t="Ajustada" s={1.1} /><Etiq x={725} y={1500} t="Bóxer flojo" s={1.1} />
      <Cifra x={700} y={820} texto="+25%" s={0.85 * pop(f, 18)} />
    </LaminaDoc>
  );
};
const P24: React.FC = () => { // más concentración de espermatozoides. (microscopio)
  const f = useCurrentFrame();
  const Campo: React.FC<{ y: number; n: number; c: string; id: string }> = ({ y, n, c, id }) => (
    <g><clipPath id={id}><circle cx={540} cy={y} r={236} /></clipPath><circle cx={540} cy={y} r={258} fill="#2a2a36" {...P} strokeWidth={9} /><circle cx={540} cy={y} r={236} fill={c} />
      <g clipPath={`url(#${id})`}>{Array.from({ length: n }).map((_, i) => <Nadador key={i} x={300 + ((rnd(i + n) * 520 + f * (2.4 + rnd(i))) % 580)} y={y - 200 + ((i * 97) % 400)} s={0.42} seed={i} rot={(rnd(i + 4) - 0.5) * 40} ojos="feliz" vel={1.5} />)}</g>
      <circle cx={540} cy={y} r={236} fill="none" stroke={INK} strokeWidth={8} /><path d={`M376,${y - 134} A212,212 0 0 1 474,${y - 200}`} fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.7} /></g>
  );
  return (
    <LaminaDoc tono="petroleo">
      <Campo y={850} n={8} c="#ffd8d0" id="cm1" /><Campo y={1385} n={10} c="#d0ecff" id="cm2" />
      <Etiq x={150} y={890} t="8" s={3.2} c="#ffb0a0" /><Etiq x={150} y={1425} t="10" s={3.2} c="#9ad8ff" />
      <Callout x={720} y={690} tx={800} ty={620} t="Ajustada" o={lin(f, [2, 8], [0, 1])} s={0.95} /><Callout x={740} y={1510} tx={820} ty={1600} t="Bóxer" o={lin(f, [6, 12], [0, 1])} s={0.95} />
    </LaminaDoc>
  );
};
const P25: React.FC = () => { // Pero ojo: eso no prueba (Lupe frena con la tabla)
  const f = useCurrentFrame();
  return (
    <Stage colores={['#a87a2a', '#2a1a06']} bokeh={false}>
      <Cam cx={540} cy={960} s={ip(f, [0, 10, 58], [1.4, 1.05, 1.12])}>
        <Laboratorio>
          <Persona r={LUPE} x={420} y={1000} s={0.98} cabeza={{ boca: 'plana', cejas: 'picaro', mira: [0.4, 0] }} brazoI={{ e: [-250, 110], m: [-190, -110], mano: 'señala' }} brazoD={{ e: [260, 200], m: [330, 170], mano: 'puño' }} />
          <g transform={`translate(810,1080) rotate(8) scale(${pop(f, 4)})`}><rect x={-160} y={-210} width={320} height={430} rx={22} fill="#a8703a" {...P} strokeWidth={8} /><rect x={-132} y={-170} width={264} height={364} rx={8} fill="#fff" {...P} strokeWidth={4} /><rect x={-60} y={-232} width={120} height={46} rx={14} fill="#c8ccd8" {...P} strokeWidth={5} />{[-110, -70, -30].map((y, i) => <rect key={y} x={-104} y={y} width={200 - i * 40} height={16} rx={8} fill="#c8d0dc" />)}</g>
          <g transform="translate(810,1180)"><Tache x={0} y={0} s={2.2 * pop(f, 28)} /></g>
        </Laboratorio>
      </Cam>
    </Stage>
  );
};
const P26: React.FC = () => { // que dormir sin nada te haga más fértil. (Memo en el podio… no)
  const f = useCurrentFrame();
  const no = f > 44;
  return (
    <Stage colores={['#6a4ac8', '#140a34']} bokeh={false}>
      {Array.from({ length: 26 }).map((_, i) => <rect key={i} x={rnd(i) * 1080} y={(rnd(i + 5) * 1500 + f * (6 + rnd(i) * 5)) % 1700 + 440} width={20} height={30} rx={4} fill={['#ff5a7a', AMARILLO, '#7ed957', '#6ec8ff'][i % 4]} transform={`rotate(${f * 8 + i * 30},${rnd(i) * 1080 + 10},${(rnd(i + 5) * 1500 + f * (6 + rnd(i) * 5)) % 1700 + 455})`} opacity={no ? 0.25 : 1} />)}
      <Cam cx={540} cy={1000} s={ip(f, [0, 68], [1.0, 1.1])}>
        <Persona r={{ ...MEMO, ropa: 'saco', color: '#3f6fd0', colorS: '#2a50a0', color2: AMARILLO, accesorio: '#e8453a', manga: 'larga' }} x={540} y={1045} s={0.92} mov={no ? susto(f, 45) : rebote(f, 0.8, 0.5)} cabeza={no ? { boca: 'triste', cejas: 'preocupado', mira: [0, 1] } : { boca: 'grande', cejas: 'arriba' }} {...(no ? pose('encoge', f) : pose('celebra', f))} />
        <g transform="translate(540,1235)"><path d="M-50,-90 L0,0 L50,-90" fill="none" stroke="#ff5a7a" strokeWidth={20} /><circle cy={40} r={60} fill={AMARILLO} {...P} strokeWidth={7} /><g transform="translate(14,40) scale(0.36)"><Nadador x={0} y={0} ojos="feliz" /></g></g>
        <rect x={310} y={1390} width={460} height={600} fill="#f4f1ea" {...P} strokeWidth={9} /><rect x={290} y={1370} width={500} height={40} rx={10} fill="#fff" {...P} strokeWidth={7} /><rect x={-60} y={1520} width={370} height={500} fill="#dfe6ee" {...P} strokeWidth={9} /><rect x={770} y={1560} width={370} height={500} fill="#dfe6ee" {...P} strokeWidth={9} />
        <text x={540} y={1570} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={130} fill={AMARILLO} stroke={INK} strokeWidth={14} paintOrder="stroke">1</text>
      </Cam>
      <Tache x={860} y={1180} s={2.6 * pop(f, 44)} />
    </Stage>
  );
};
const P27: React.FC = () => { // ¿No te acomoda?
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={960} s={ip(f, [0, 28], [1.05, 1.18])}>
        <Sala piso={1500}>
          <Sillon x={540} y={1100} w={820} c="#3f7ad0" />
          <Persona r={MEMO_CASA} x={540} y={1060} s={0.92} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [Math.sin(f / 5), 0] }} {...pose('encoge', f)} />
          <rect x={150} y={1420} width={780} height={150} rx={40} fill="#5a94e8" {...P} />
        </Sala>
      </Cam>
    </Stage>
  );
};
const P28: React.FC = () => { // Usa algodón, flojito y limpio.
  const f = useCurrentFrame();
  return (
    <Stage colores={['#2f9a8a', '#062a28']}>
      <Tarj x={290} y={800} s={pop(f, 8)} c="#e0f4ff"><g transform="translate(0,30) scale(0.9)"><path d="M0,150 L0,-20 M0,60 Q-60,30 -84,-30 M0,30 Q60,10 84,-50" fill="none" stroke="#6a4a2a" strokeWidth={14} strokeLinecap="round" />{[[0, -70], [-94, -60], [94, -84]].map(([cx, cy], i) => <g key={i} transform={`translate(${cx},${cy + Math.sin(f / 7 + i) * 4})`}><path d="M-40,30 L0,52 L40,30" fill="#4a8a3a" {...P} strokeWidth={4} />{[[-24, 0], [24, 0], [0, -24], [0, 14]].map(([a, b], j) => <circle key={j} cx={a} cy={b} r={31} fill="#fff" {...P} strokeWidth={5} />)}<circle r={34} fill="#fff" />{i === 0 && <><Ojitos y={-4} sep={16} r={11} tipo="feliz" piel="#fff" /><Boquita y={16} w={9} /></>}</g>)}</g></Tarj>
      <Tarj x={790} y={800} s={pop(f, 32)} c="#fff0dc"><Calzon x={0} y={20} s={0.82} flojo={1} /><path d="M-170,-120 L-120,-120 M170,-120 L120,-120" stroke="#3fb85a" strokeWidth={16} strokeLinecap="round" /></Tarj>
      <Tarj x={540} y={1330} s={pop(f, 54)} c="#f0e8ff"><rect x={-130} y={-130} width={260} height={270} rx={26} fill="#fff" {...P} strokeWidth={7} /><circle cx={-90} cy={-100} r={10} fill="#ff5a7a" /><circle cx={-60} cy={-100} r={10} fill="#7ed957" /><circle cy={24} r={92} fill="#c8ccd8" {...P} strokeWidth={7} /><circle cy={24} r={74} fill="#6ec8ff" {...P} strokeWidth={5} /><g transform={`translate(0,24) rotate(${f * 14})`}><Calzon x={0} y={0} s={0.3} cara={false} /></g>{[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={-100 + k * 50} cy={-60 - ((f * 2 + k * 30) % 110)} r={14 + (k % 3) * 6} fill="#fff" opacity={0.85} stroke="#8ad0ff" strokeWidth={4} />)}</Tarj>
    </Stage>
  );
};
const P29: React.FC = () => { // Y nunca te duermas con ropa sudada
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={980} s={ip(f, [0, 44], [1.0, 1.12])}>
        <Gimnasio piso={1460}>
          <Persona r={MEMO_GYM} x={540} y={1060} s={0.98} inclina={13 + Math.sin(f / 13) * 4} cabeza={{ boca: 'o', dormido: true, sudor: 1, rubor: 1 }} {...reposo} />
          <rect x={-300} y={1440} width={1700} height={90} rx={26} fill="#e8453a" {...P} strokeWidth={8} /><rect x={-300} y={1530} width={1700} height={600} fill="#2a2030" {...P} />
          <Zzz x={720} y={760} s={1.4} />
          {[380, 470, 610, 700].map((x, i) => <Gota key={x} x={x} y={1090 + ((f * 4 + i * 60) % 340)} s={1.4} />)}
          <Gas x={250} y={1240 + Math.sin(f / 6) * 14} s={0.8} c="#c8e07a" /><Gas x={850} y={1180 - Math.sin(f / 6) * 14} s={0.65} c="#c8e07a" />
        </Gimnasio>
      </Cam>
    </Stage>
  );
};
const P30: React.FC = () => { // o mojada. (traje de baño que gotea + hongo encantado)
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 44], [1.0, 1.08])}>
        <Playa horizonte={1000}>
          <path d="M90,1700 L90,700 M990,1700 L990,700" stroke={INK} strokeWidth={36} /><path d="M90,1700 L90,700 M990,1700 L990,700" stroke="#a8743a" strokeWidth={24} /><path d="M90,740 Q540,820 990,740" fill="none" stroke={INK} strokeWidth={10} />
          <Calzon x={540} y={950} s={1.45} r={Math.sin(f / 9) * 4} c="#3fb8e8" corazones={false} ojos="susto" boca="triste" />
          {[330, 420, 640, 750].map((x, i) => <Gota key={x} x={x} y={1130 + ((f * 7 + i * 70) % 300)} s={1.7} />)}
          <ellipse cx={540} cy={1480} rx={330 + Math.sin(f / 5) * 10} ry={54} fill="#4ab4e8" {...P} />
          <Levadura x={320} y={1420} s={0.9} flota lentes seed={1} /><Levadura x={750} y={1420} s={0.9} flota seed={3} c="#ffe0f0" />
        </Playa>
      </Cam>
      <Tache x={860} y={680} s={2.0 * pop(f, 12)} />
    </Stage>
  );
};
const P31: React.FC = () => { // Si hay comezón, ardor o mal olor,
  const f = useCurrentFrame();
  return (
    <Stage colores={['#8a2a3a', '#1e0810']}>
      <Tarj x={290} y={800} s={pop(f, 10)}><Pielcita x={0} y={20} s={0.78} ojos="susto" boca="triste" rojo={0.6} />{[0, 1, 2].map((k) => <path key={k} d={`M${-70 + k * 60 + Math.sin(f / 2 + k) * 10},-150 q14,26 -6,52`} stroke="#e8303a" strokeWidth={12} fill="none" strokeLinecap="round" />)}</Tarj>
      <Tarj x={790} y={800} s={pop(f, 31)}><g transform={`scale(${1 + 0.05 * Math.sin(f / 2)})`}><path d="M0,-150 Q90,-60 96,30 Q100,140 0,146 Q-100,140 -96,30 Q-92,-20 -50,-60 Q-40,-20 -14,-14 Q-34,-90 0,-150 Z" fill="#ff7a2a" {...P} strokeWidth={7} /><path d="M6,-40 Q54,20 50,70 Q44,124 0,126 Q-48,122 -48,66 Q-30,40 6,-40 Z" fill={AMARILLO} /><Ojitos y={50} sep={28} r={19} tipo="enojo" piel={AMARILLO} /><Boquita y={92} tipo="plana" w={16} /></g></Tarj>
      <Tarj x={540} y={1330} s={pop(f, 48)} c="#f0ffe0"><Gas x={0} y={30} s={1.35} c="#b8d84a" />{[-90, 0, 90].map((x, k) => <path key={x} d={`M${x},-70 q18,-22 0,-44 q-18,-22 0,-44`} fill="none" stroke="#8ab020" strokeWidth={12} strokeLinecap="round" opacity={0.6 + 0.4 * Math.sin(f / 4 + k)} />)}</Tarj>
    </Stage>
  );
};
const P32: React.FC = () => { // ve al médico.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1000} s={1.0}>
        <Consultorio piso={1420}>
          <Persona r={LUPE} x={760} y={1030} s={0.88} mov={rebote(f, 0.4, 0.3)} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-1, 0] }} {...pose('saluda', f)} />
          <Persona r={{ ...REPARTO.mariana }} x={ip(f, [0, 14], [80, 310])} y={1050} s={0.86} cabeza={{ boca: 'sonrisa', cejas: 'preocupado', mira: [1, 0] }} {...reposo} />
          <rect x={-200} y={1440} width={1500} height={600} fill="#2a6a60" {...P} /><rect x={-200} y={1420} width={1500} height={40} fill="#f4f6f8" {...P} />
        </Consultorio>
      </Cam>
    </Stage>
  );
};
const P33: React.FC = () => { // Y si vas a dormir al natural…
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1000} s={ip(f, [0, 60], [1.0, 1.15])}>
        <EnCama cabeza={{ boca: 'sonrisa', cejas: 'picaro', mira: [0.8, -0.6] }}>
          <Calzon x={ip(f, [0, 26], [420, 840], (t) => t)} y={f < 26 ? 1000 - Math.sin((f / 26) * Math.PI) * 330 : 1000 + Math.sin(f / 6) * 3} s={0.55} r={f < 26 ? f * 16 : 12} cara={f >= 26} />
        </EnCama>
      </Cam>
    </Stage>
  );
};
const P34: React.FC = () => { // ponle seguro a la puerta. (¡Doña Rosa entra con el desayuno!)
  const f = useCurrentFrame();
  const ab = ip(f, [6, 14], [0, 1]);
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1000} s={ip(f, [0, 8, 40], [1.2, 1.0, 1.05])}>
        <rect x={-400} y={-300} width={1900} height={2600} fill="#5a3a7a" />{Array.from({ length: 12 }).map((_, i) => <rect key={i} x={-400 + i * 160} y={-300} width={80} height={1800} fill="#52346e" />)}
        <rect x={-400} y={1500} width={1900} height={900} fill="#4a2e26" {...P} />
        <rect x={190} y={470} width={700} height={1040} fill="#3a2010" {...P} strokeWidth={12} /><rect x={226} y={506} width={628} height={1004} fill="#fff0b0" />
        {ab > 0 && <g opacity={ab}><Persona r={ROSA} x={560} y={1090} s={0.98} mov={susto(f, 16)} cabeza={{ boca: f > 16 ? 'o' : 'grande', cejas: 'arriba', mira: [0, 0.4] }} brazoI={{ e: [-250, 200], m: [-130, 210], mano: 'abierta' }} brazoD={{ e: [250, 200], m: [130, 210], mano: 'abierta' }} />
          <g transform={`translate(560,${1300 + (f > 16 && f < 30 ? Math.sin(f * 2) * 8 : 0)})`}><rect x={-230} y={0} width={460} height={34} rx={16} fill="#c8ccd8" {...P} strokeWidth={7} /><path d="M-170,-70 L-70,-70 L-80,0 L-160,0 Z" fill="#fff" {...P} /><path d="M-10,0 Q80,-90 180,0 Z" fill="#ffb04a" {...P} /><circle cx={84} cy={-30} r={20} fill="#ff5a5a" stroke={INK} strokeWidth={4} /></g></g>}
        {/* puerta que se abre */}
        <g transform={`translate(226,0) scale(${1 - ab * 0.8},1) skewY(${-ab * 5})`}><rect x={0} y={506} width={628} height={1004} fill="#a8683a" {...P} strokeWidth={10} />{[[70, 570], [350, 570], [70, 1010], [350, 1010]].map(([a, b]) => <rect key={a + '-' + b} x={a} y={b} width={210} height={b < 800 ? 370 : 420} rx={14} fill="#8a5028" {...P} strokeWidth={6} />)}
          <circle cx={576} cy={1020} r={32} fill={AMARILLO} {...P} strokeWidth={7} /><g transform="translate(576,930)"><rect x={-34} y={-24} width={68} height={48} rx={12} fill="#c8ccd8" {...P} strokeWidth={5} /><rect x={-26} y={-10} width={30} height={20} rx={8} fill="#5a6474" /></g></g>
        {f > 7 && <Impacto x={540} y={900} t={(f - 7) / 14} r={430} c={AMARILLO} />}
      </Cam>
    </Stage>
  );
};
const P35: React.FC = () => { // remate: Memo rojo, se tapa hasta la nariz
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 60], [940, 920])} s={ip(f, [0, 10, 60], [1.6, 1.3, 1.45])}>
        <EnCama cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [0, 0], rubor: 1, sudor: 1 }} mov={susto(f, 0)} cobijaY={ip(f, [2, 12], [1060, 950])} manos />
      </Cam>
      <Tache x={860} y={1530} s={0} />
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [60, P2, 'destello'], [146, P3, 'iris'], [195, P4, 'barrido'], [221, P5, 'zoom'], [269, P6, 'barrido'], [324, P7, 'zoom'], [370, P8, 'destello'], [408, P9, 'zoom'], [478, P10, 'iris'],
  [564, P11, 'fundido'], [604, P12, 'barrido'], [660, P13, 'destello'], [706, P14, 'barrido'], [740, P15, 'empuje'], [797, P16, 'zoom'], [842, P17, 'barrido'], [889, P18, 'zoom'], [955, P19, 'iris'], [1022, P20, 'fundido'],
  [1080, P21, 'barrido'], [1157, P22, 'empuje'], [1198, P23, 'zoom'], [1240, P24, 'iris'], [1305, P25, 'destello'], [1363, P26, 'barrido'], [1432, P27, 'empuje'], [1462, P28, 'iris'], [1541, P29, 'barrido'], [1590, P30, 'fundido'],
  [1632, P31, 'destello'], [1702, P32, 'barrido'], [1734, P33, 'fundido'], [1796, P34, 'zoom'], [1846, P35, 'destello'],
];
const CLAVES = ['calzones?', 'descanso…', 'magia.', 'encerrada,', 'bota.', 'sudor', 'ventilación.', 'hongos', 'balneario.', 'noche,', 'aire', 'seca.', 'seguido.', 'afuera.', 'solito.', 'fábrica', 'fresco.', 'seiscientos',
  'veinticinco', 'prueba', 'algodón,', 'limpio.', 'sudada', 'mojada.', 'comezón,', 'médico.', 'natural…', 'puerta.'];

export const Componente: React.FC = () => (
  <Realce>
    <Caricatura>
      <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />
    </Caricatura>
  </Realce>
);
