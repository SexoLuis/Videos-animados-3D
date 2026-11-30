/**
 * ¿Sentiste que flotabas fuera de tu cuerpo al dormirte? (2026-11-30)
 * 16 planos sincronizados con narracion.mp3 (48,6 s) + 1,8 s de remate.
 * Protagonista: Vale (y su «doble fantasma»); secundaria: Dra. Lupe en el laboratorio del sueño.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, mix, INK, SW, Zzz, Video, PlanoDef } from '../../lib/base';
import { Persona, REPARTO, Rasgos } from '../../lib/Reparto';
import { Recamara, Planta } from '../../lib/Escenarios';
import tiempos from './tiempos.json';

export const TOTAL = 1511;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const VALE = REPARTO.deportista;
const LUPE = REPARTO.doctora;
const FANTASMA: Rasgos = { ...VALE, nombre: 'Doble', piel: '#dcefff', pielS: '#b4d6f2', cachete: '#a8c4f0', pelo: '#8fbbe6', peloBrillo: '#c8e2fa',
  color: '#bfe0ff', colorS: '#98c4ec', accesorio: '#eaf4ff' };

// ---------- personajes y utilería propios de este video ----------
/** Gorro de electrodos (coordenadas de la cabeza: centro de la cara en 0,0). cable = hacia dónde salen los cables */
const Electrodos: React.FC<{ cable?: [number, number] }> = ({ cable = [420, 260] }) => {
  const f = useCurrentFrame();
  const pts: [number, number][] = [[-120, -110], [-60, -160], [0, -178], [60, -160], [120, -110], [-150, -40], [150, -40]];
  const cols = ['#ff5a5a', '#ffd23f', '#7ed957', '#6ec8ff', '#c07aff', '#ff9a3a', '#ff5aa0'];
  return (
    <g>
      {pts.map(([x, y], i) => (
        <path key={'c' + i} d={`M${x},${y} Q${x * 0.4},-240 ${165 + i * 4},-170 C300,-120 ${cable[0] - 40},${cable[1] - 120} ${cable[0]},${cable[1] + i * 12}`}
          fill="none" stroke={cols[i]} strokeWidth={7} strokeLinecap="round" />
      ))}
      <path d="M-158,-50 Q-170,-196 0,-196 Q170,-196 158,-50" fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" />
      <path d="M-158,-50 Q-170,-196 0,-196 Q170,-196 158,-50" fill="none" stroke="#f2f0f6" strokeWidth={12} strokeLinecap="round" />
      <path d="M-120,-110 Q0,-200 120,-110" fill="none" stroke="#f2f0f6" strokeWidth={8} />
      {pts.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={20} fill="#e8e8f0" stroke={INK} strokeWidth={5} />
          <circle cx={x} cy={y} r={9} fill={(Math.floor(f / 6) + i) % 3 === 0 ? cols[i] : mix(cols[i], '#222', 0.5)} />
        </g>
      ))}
    </g>
  );
};

/** Doble fantasma de Vale: la misma persona, azul pálida, con cola ondulada y halo */
const Doble: React.FC<{ x: number; y: number; s?: number; o?: number; cabeza?: any; brazoI?: any; brazoD?: any; mochila?: boolean }> = ({ x, y, s = 1, o = 0.85, cabeza = {}, brazoI, brazoD, mochila }) => {
  const f = useCurrentFrame();
  const w = Math.sin(f / 6) * 20;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      {[260, 200, 150].map((r, i) => <ellipse key={i} cx={0} cy={60} rx={r * 1.15} ry={r * 1.5} fill="#bfe6ff" opacity={0.06 + i * 0.03} />)}
      <path d={`M-186,300 Q-200,460 -150,${560 + w} Q-100,${500 - w} -50,${580 + w} Q0,${510 - w} 50,${580 - w} Q100,${500 + w} 150,${560 - w} Q200,460 186,300 Z`} fill={FANTASMA.colorS} {...P} />
      {mochila && <g transform="translate(-210,120)"><rect x={-60} y={-90} width={120} height={200} rx={30} fill="#ff9a3a" {...P} /><rect x={-40} y={10} width={80} height={60} rx={14} fill="#e07a20" {...P} strokeWidth={4} /></g>}
      <Persona r={FANTASMA} x={0} y={0} alto={340} cabeza={{ boca: 'sonrisa', ...cabeza }}
        brazoI={brazoI ?? { e: [-250, 120 + w], m: [-330, 20 - w] }} brazoD={brazoD ?? { e: [250, 120 - w], m: [330, 20 + w] }} />
      {[0, 1, 2, 3].map((k) => {
        const p = ((f + k * 22) % 88) / 88;
        return <circle key={k} cx={-160 + k * 110 + Math.sin(f / 9 + k) * 20} cy={-260 - p * 120} r={8} fill="#fff" opacity={(1 - p) * 0.8} />;
      })}
    </g>
  );
};

/** Monitor de ondas cerebrales (sin texto). zig = 0..1 aparición del zigzag de los ojos */
const Monitor: React.FC<{ x: number; y: number; w?: number; h?: number; zig?: number; calma?: number }> = ({ x, y, w = 360, h = 260, zig = 0, calma = 0 }) => {
  const f = useCurrentFrame();
  const n = 40;
  const fila = (yy: number, amp: number, vel: number, col: string, k: number) => (
    <path d={Array.from({ length: n }).map((_, i) => {
      const px = x + 20 + (i * (w - 40)) / (n - 1);
      return `${i ? 'L' : 'M'}${px},${yy + Math.sin(i * vel + f / 4 + k) * amp * (0.6 + 0.4 * rnd(i + k * 7))}`;
    }).join(' ')} fill="none" stroke={col} strokeWidth={4} strokeLinecap="round" />
  );
  const zy = y + h * 0.78;
  const zw = (w - 40) * zig;
  return (
    <g>
      <rect x={x - 14} y={y - 14} width={w + 28} height={h + 28} rx={22} fill="#3a3f55" {...P} />
      <rect x={x} y={y} width={w} height={h} rx={12} fill="#0e1a24" {...P} strokeWidth={4} />
      {fila(y + h * 0.2, 16 * (1 - calma * 0.6), 0.9, '#7ed957', 0)}
      {fila(y + h * 0.42, 12 * (1 - calma * 0.6), 1.4, '#6ec8ff', 2)}
      {fila(y + h * 0.6, 10, 0.6 - calma * 0.3, '#ffd23f', 4)}
      {zig > 0 && (
        <path d={`M${x + 20},${zy} ` + Array.from({ length: 9 }).map((_, i) => `L${x + 20 + (zw * (i + 1)) / 9},${zy + (i % 2 ? 0 : (i % 4 === 0 ? -1 : 1) * 30)}`).join(' ')}
          fill="none" stroke="#ff5aa0" strokeWidth={7} strokeLinejoin="round" strokeLinecap="round" />
      )}
      <rect x={x + w / 2 - 50} y={y + h + 14} width={100} height={50} fill="#3a3f55" {...P} />
      <rect x={x + w / 2 - 110} y={y + h + 58} width={220} height={26} rx={10} fill="#2a2e40" {...P} />
    </g>
  );
};

/** Cama con almohada y cobija: Vale acostada (hombros en 540,1080) */
const Cama: React.FC<{ children?: React.ReactNode; cobija?: string }> = ({ children, cobija = '#3f6fae' }) => (
  <g>
    <rect x={260} y={780} width={560} height={200} rx={70} fill="#f4f1ea" {...P} />
    <path d="M330,820 Q540,780 750,820" fill="none" stroke="#d8d2c4" strokeWidth={8} strokeLinecap="round" />
    {children}
    <path d="M110,1130 Q540,1080 970,1130 L990,1500 L90,1500 Z" fill={cobija} {...P} />
    <path d="M110,1130 Q540,1080 970,1130 L975,1190 Q540,1140 105,1190 Z" fill="#f4f1ea" {...P} />
    {[260, 420, 580, 740].map((x) => <path key={x} d={`M${x},1220 l40,40 l-40,40 l-40,-40 Z`} fill={mix(cobija, '#ffffff', 0.25)} />)}
    <rect x={80} y={1490} width={920} height={60} rx={14} fill="#8a5a3a" {...P} />
  </g>
);

/** Vale acostada */
const ValeCama: React.FC<{ cabeza?: any; gorro?: boolean; cable?: [number, number] }> = ({ cabeza = {}, gorro = false, cable }) => (
  <g>
    <Persona r={VALE} x={540} y={1080} cabeza={{ boca: 'sonrisa', ...cabeza }} brazoI={{ e: [-200, 220], m: [-120, 300] }} brazoD={{ e: [200, 220], m: [120, 300] }} />
    {gorro && <g transform="translate(540,880)"><Electrodos cable={cable} /></g>}
  </g>
);

/** Personita mínima en flor de loto (para el grupo de 35) */
const Mini: React.FC<{ x: number; y: number; i: number; brilla?: number; dormida?: boolean }> = ({ x, y, i, brilla = 0, dormida = false }) => {
  const f = useCurrentFrame();
  const pieles = ['#f1b38a', '#a8673f', '#e8b088', '#c8885a', '#f5c49a', '#8a5030'];
  const ropas = ['#ed5446', '#4ccf6a', '#3f7fe0', '#ffc83d', '#9a5ab8', '#3fb8a8', '#ff9a3a'];
  const pelos = ['#1d191a', '#6a3a1e', '#3a2416', '#b8b8c0', '#2a1a14'];
  const piel = pieles[Math.floor(rnd(i) * 6)];
  const b = Math.sin(f / 12 + i) * 4;
  return (
    <g transform={`translate(${x},${y + b})`}>
      {brilla > 0 && <circle cx={0} cy={-20} r={70} fill="#bfe6ff" opacity={0.35 * brilla} />}
      {brilla > 0 && <g opacity={brilla} transform={`translate(0,${-90 - brilla * 20})`}><circle r={22} fill="#dcefff" stroke={INK} strokeWidth={4} /><path d="M-12,-2 q4,-6 8,0 M4,-2 q4,-6 8,0" stroke={INK} strokeWidth={3} fill="none" /></g>}
      <ellipse cx={0} cy={30} rx={48} ry={16} fill={dormida ? '#f4f1ea' : '#7a3a5a'} stroke={INK} strokeWidth={4} />
      <path d="M-40,26 Q0,6 40,26 Q0,40 -40,26 Z" fill={ropas[Math.floor(rnd(i + 3) * 7)]} stroke={INK} strokeWidth={4} />
      <path d="M-26,24 L-20,-14 L20,-14 L26,24 Z" fill={ropas[Math.floor(rnd(i + 3) * 7)]} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <circle cx={0} cy={-38} r={28} fill={piel} stroke={INK} strokeWidth={4} />
      <path d="M-28,-42 Q-26,-72 0,-70 Q26,-72 28,-42 Q14,-58 -28,-42 Z" fill={pelos[Math.floor(rnd(i + 5) * 5)]} stroke={INK} strokeWidth={4} />
      <path d="M-14,-36 q5,5 10,0 M4,-36 q5,5 10,0" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />
    </g>
  );
};

/** Cifra grande (solo números) */
const Cifra: React.FC<{ x: number; y: number; n: number | string; s?: number; color?: string }> = ({ x, y, n, s = 1, color = '#ffe08a' }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={150 * s} fill={color} stroke={INK} strokeWidth={14 * s}
    paintOrder="stroke" strokeLinejoin="round">{n}</text>
);

const Sol: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 90 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) rotate(${f})`}>
      {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M-14,${-r - 14} L0,${-r - 54} L14,${-r - 14} Z`} fill="#ffcf4a" {...P} strokeWidth={4} transform={`rotate(${i * 36})`} />)}
      <circle r={r} fill="#ffd23f" {...P} />
      <g transform={`rotate(${-f})`}><path d="M-34,-14 q10,-12 20,0 M14,-14 q10,-12 20,0" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" /><path d="M-26,20 Q0,44 26,20" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" /></g>
    </g>
  );
};
const Luna: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 90 }) => (
  <g transform={`translate(${x},${y})`}>
    <path d={`M${r * 0.2},${-r} A${r},${r} 0 1 0 ${r * 0.9},${r * 0.5} A${r * 0.8},${r * 0.8} 0 1 1 ${r * 0.2},${-r} Z`} fill="#fff2c0" {...P} />
    <path d={`M${-r * 0.5},${-r * 0.05} q10,10 20,0`} stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
    <circle cx={-r * 0.55} cy={r * 0.25} r={10} fill="#f0a0a0" opacity={0.7} />
  </g>
);

/** Estrellitas de fondo */
const Estrellas: React.FC<{ n?: number; y0?: number; y1?: number }> = ({ n = 24, y0 = 450, y1 = 1600 }) => {
  const f = useCurrentFrame();
  return <g>{Array.from({ length: n }).map((_, i) => <circle key={i} cx={rnd(i) * 1080} cy={y0 + rnd(i + 4) * (y1 - y0)} r={3 + rnd(i + 2) * 4} fill="#fff" opacity={0.25 + 0.5 * Math.abs(Math.sin(f / 14 + i))} />)}</g>;
};

/** Laboratorio del sueño: pared azul con azulejos, repisa y lámpara */
const Laboratorio: React.FC<{ children?: React.ReactNode; repisa?: boolean }> = ({ children, repisa = true }) => (
  <g>
    <rect x={-400} y={-300} width={1880} height={1900} fill="#24345a" />
    {Array.from({ length: 70 }).map((_, i) => <rect key={i} x={-380 + (i % 10) * 190} y={300 + Math.floor(i / 10) * 190} width={180} height={180} rx={8} fill="#2c3e68" />)}
    <rect x={-400} y={1500} width={1880} height={700} fill="#3a3346" {...P} />
    {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={-400 + i * 260} y1={1500} x2={-600 + i * 330} y2={2100} stroke="#2a2434" strokeWidth={6} />)}
    {repisa && <rect x={640} y={700} width={360} height={24} rx={8} fill="#8a5a3a" {...P} />}
    {repisa && ['#7ed957', '#ff5aa0', '#6ec8ff'].map((c, i) => <g key={c}><rect x={680 + i * 90} y={610} width={50} height={90} rx={10} fill={c} {...P} strokeWidth={4} /><rect x={690 + i * 90} y={590} width={30} height={24} fill="#e8e8f0" {...P} strokeWidth={4} /></g>)}
    <Planta x={980} y={1500} s={0.9} />
    {children}
  </g>
);

// =============== planos ===============
const P1: React.FC = () => { // ¿Alguna vez, justo al quedarte dormido,
  const f = useCurrentFrame();
  const par = ip(f, [10, 60], [0, 0.9]);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 79], [900, 880])} s={ip(f, [0, 79], [2.15, 2.4])}>
        <Recamara hora={2}>
          <Cama><ValeCama cabeza={{ boca: 'sonrisa', cejas: 'cansado', parpado: par, dormido: f > 62, mira: [0, 0.4] }} /></Cama>
        </Recamara>
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // sentiste que flotabas fuera de tu cuerpo?
  const f = useCurrentFrame();
  const sube = ip(f, [8, 80], [0, 1]);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 92], [1050, 980])} s={ip(f, [0, 92], [1.0, 0.9])}>
        <Recamara hora={2}>
          <Doble x={540 + sube * 250 + Math.sin(f / 14) * 15} y={1080 - sube * 380} s={0.55 + 0.1 * (1 - sube)} o={0.2 + sube * 0.7} cabeza={{ boca: f > 40 ? 'o' : 'sonrisa', cejas: 'arriba', mira: [-1, 1] }} />
          <Cama><ValeCama cabeza={{ dormido: true, boca: 'sonrisa' }} /></Cama>
          <Zzz x={720} y={780} o={1 - sube} />
        </Recamara>
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // Un estudio reciente intentó atrapar ese momento.
  const f = useCurrentFrame();
  const swing = Math.sin(f / 7) * 35;
  const gx = 760 + Math.sin(f / 9) * 120, gy = 860 + Math.cos(f / 11) * 60;
  return (
    <Stage fondo="noche">
      <Cam cx={ip(f, [0, 97], [520, 600])} cy={1080} s={ip(f, [0, 97], [1.0, 1.1])}>
        <Laboratorio>
          <Persona r={LUPE} x={380} y={1200} cabeza={{ boca: 'o', cejas: 'enojo', mira: [1, -0.6] }}
            brazoI={{ e: [-230, 200], m: [-160, 380] }} brazoD={{ e: [200, 40], m: [260, -80], mano: 'puño' }} />
          <g transform={`translate(${380 + 260},${1200 - 80}) rotate(${-30 + swing})`}>
            <line x1={0} y1={0} x2={0} y2={-420} stroke={INK} strokeWidth={22} strokeLinecap="round" />
            <line x1={0} y1={0} x2={0} y2={-420} stroke="#c8a060" strokeWidth={12} strokeLinecap="round" />
            <ellipse cx={0} cy={-500} rx={90} ry={80} fill="#ffffff" fillOpacity={0.25} {...P} />
            {[-50, 0, 50].map((k) => <line key={k} x1={k} y1={-575} x2={k * 0.6} y2={-430} stroke={INK} strokeWidth={3} opacity={0.6} />)}
          </g>
          <Doble x={gx} y={gy} s={0.38} o={0.9} cabeza={{ boca: 'sonrisa', cejas: 'picaro', ojoGuino: true }} />
        </Laboratorio>
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // Reunió a 35 personas con experiencia en meditación o en sueños lúcidos,
  const f = useCurrentFrame();
  const n = Math.min(35, Math.floor(lin(f, [5, 70], [0, 35])));
  return (
    <Stage fondo="ciruela">
      <Cam cx={540} cy={ip(f, [0, 146], [1080, 1040])} s={ip(f, [0, 146], [1.0, 1.08])}>
        <Cifra x={540} y={680} n={n} s={1.1} />
        {Array.from({ length: 35 }).map((_, i) => {
          const x = 130 + (i % 7) * 137, y = 860 + Math.floor(i / 7) * 160;
          const p = pop(f, 5 + i * 1.8);
          return <g key={i} transform={`translate(${x},${y}) scale(${p})`}><Mini x={0} y={0} i={i} dormida={f > 85 && i % 2 === 1} /></g>;
        })}
        {f > 85 && <Zzz x={860} y={820} s={0.6} />}
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // y les midió la actividad cerebral con sensores en la cabeza.
  const f = useCurrentFrame();
  const gorro = pop(f, 6);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={ip(f, [0, 108], [480, 600])} cy={1050} s={ip(f, [0, 108], [1.05, 0.95])}>
        <Laboratorio>
          <Monitor x={640} y={700} w={380} h={270} />
          <Persona r={VALE} x={360} y={1260} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, -0.5] }}
            brazoI={{ e: [-230, 200], m: [-200, 380] }} brazoD={{ e: [230, 200], m: [200, 380] }} />
          <g transform={`translate(360,${1060 - (1 - gorro) * 200})`} opacity={Math.min(1, gorro * 1.5)}><Electrodos cable={[300, 0]} /></g>
          <Persona r={LUPE} x={960} y={1420} s={0.8} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [-1, -0.6] }}
            brazoI={{ e: [-220, 60], m: [-300, -60], mano: 'señala', rot: -40 }} brazoD={{ e: [220, 200], m: [200, 380] }} />
        </Laboratorio>
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // Cuando sentían que salían del cuerpo,
  const f = useCurrentFrame();
  const sale = ip(f, [4, 55], [0, 1]);
  return (
    <Stage fondo="grisMorado">
      <Cam cx={540} cy={ip(f, [0, 59], [1180, 1050])} s={ip(f, [0, 59], [1.05, 0.95])}>
        <ellipse cx={540} cy={1600} rx={420} ry={80} fill="#7a3a5a" {...P} />
        <Doble x={540 + sale * 220} y={1260 - sale * 440} o={0.25 + sale * 0.6} s={0.7} cabeza={{ boca: 'o', cejas: 'arriba', mira: [-1, 1] }} />
        <Persona r={VALE} x={540} y={1260} cabeza={{ dormido: true, boca: 'sonrisa', cejas: 'normal' }}
          brazoI={{ e: [-240, 220], m: [-140, 330] }} brazoD={{ e: [240, 220], m: [140, 330] }} />
        <g transform="translate(540,1060)"><Electrodos cable={[420, 300]} /></g>
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // avisaban moviendo los ojos:
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 55], [1000, 940])} s={ip(f, [0, 55], [1.5, 2.2])}>
        <Laboratorio repisa={false}>
          <Persona r={VALE} x={540} y={1150} cabeza={{ dormido: f < 30, boca: 'sonrisa', cejas: 'normal', mira: [0, 0] }}
            brazoI={{ e: [-230, 200], m: [-200, 380] }} brazoD={{ e: [230, 200], m: [200, 380] }} />
          <g transform="translate(540,950)"><Electrodos cable={[420, 200]} /></g>
        </Laboratorio>
      </Cam>
    </Stage>
  );
};

/** Ojo macro con iris radial y venitas */
const OjoGrande: React.FC<{ x: number; y: number; mx: number; r?: number }> = ({ x, y, mx, r = 190 }) => (
  <g transform={`translate(${x},${y})`}>
    <ellipse rx={r} ry={r * 0.8} fill="#fff" stroke={INK} strokeWidth={10} />
    {[-0.6, 0.2, 0.7].map((a, i) => <path key={i} d={`M${Math.cos(a + (i % 2 ? Math.PI : 0)) * r * 0.95},${Math.sin(a) * r * 0.6} q${-20 + i * 10},${10} ${-40 + i * 20},${-6}`} stroke="#f08a8a" strokeWidth={4} fill="none" />)}
    <g transform={`translate(${mx * r * 0.45},0)`}>
      <circle r={r * 0.48} fill="#6b3a20" stroke={INK} strokeWidth={8} />
      {Array.from({ length: 18 }).map((_, i) => <line key={i} x1={0} y1={0} x2={Math.cos(i / 18 * Math.PI * 2) * r * 0.44} y2={Math.sin(i / 18 * Math.PI * 2) * r * 0.44} stroke="#8a5430" strokeWidth={5} />)}
      <circle r={r * 0.22} fill={INK} />
      <circle cx={-r * 0.14} cy={-r * 0.16} r={r * 0.1} fill="#fff" />
      <circle cx={r * 0.12} cy={r * 0.12} r={r * 0.04} fill="#fff" />
    </g>
  </g>
);

const P8: React.FC = () => { // izquierda, derecha, izquierda, derecha,
  const f = useCurrentFrame();
  // palabras en 21.10, 21.94, 22.73, 23.49 s → fotogramas locales 3, 28, 52, 75 (plano empieza en 630)
  const marcas = [3, 28, 52, 75];
  const dirs = [-1, 1, -1, 1];
  let mx = 0;
  marcas.forEach((m, i) => { if (f >= m) mx = ip(f, [m, m + 6], [i === 0 ? 0 : dirs[i - 1], dirs[i]]); });
  const zig = lin(f, [3, 80], [0, 1]);
  const [sx, sy] = shake(f, f % 25 < 4 ? 3 : 0);
  return (
    <Stage colores={[VALE.piel, VALE.pielS]} bokeh={false}>
      <g transform={`translate(${sx},${sy})`}>
        <Cam cx={540} cy={960} s={ip(f, [0, 99], [1.0, 1.08])}>
          <ellipse cx={170} cy={1240} rx={110} ry={60} fill={VALE.cachete} opacity={0.5} />
          <ellipse cx={910} cy={1240} rx={110} ry={60} fill={VALE.cachete} opacity={0.5} />
          {[-1, 1].map((k) => <path key={k} d={`M${540 + k * 120},${700} Q${540 + k * 290},${620} ${540 + k * 430},${720}`} stroke={INK} strokeWidth={42} fill="none" strokeLinecap="round" />)}
          <OjoGrande x={290} y={960} mx={mx} r={200} />
          <OjoGrande x={790} y={960} mx={mx} r={200} />
          <path d="M520,1180 Q540,1260 570,1240" stroke={INK} strokeWidth={10} fill="none" strokeLinecap="round" />
          <Monitor x={300} y={1340} w={480} h={200} zig={zig} />
        </Cam>
      </g>
    </Stage>
  );
};

const P9: React.FC = () => { // una señal que se detecta incluso dormido.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={ip(f, [0, 92], [540, 640])} cy={1080} s={ip(f, [0, 92], [0.95, 1.05])}>
        <Recamara hora={2}>
          <Cama cobija="#7a3a5a"><ValeCama gorro cable={[460, 120]} cabeza={{ dormido: true, boca: 'sonrisa' }} /></Cama>
          <Zzz x={380} y={760} />
        </Recamara>
        <Monitor x={720} y={600} w={330} h={230} zig={lin(f, [10, 60], [0, 1])} />
        <g transform={`translate(${920},${1050}) scale(${pop(f, 50)})`}>
          <circle r={60} fill="#7ed957" {...P} />
          <path d="M-28,2 L-8,24 L30,-22" stroke={INK} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </Cam>
    </Stage>
  );
};

const P10: React.FC = () => { // Veinte personas reportaron 36 experiencias de este tipo,
  const f = useCurrentFrame();
  const fase2 = f > 58; // "treinta y seis" ≈ 29.2 s → local ~55
  const n20 = Math.min(20, Math.floor(lin(f, [4, 40], [0, 20])));
  const n36 = Math.min(36, Math.floor(lin(f, [58, 100], [20, 36])));
  return (
    <Stage fondo="ciruela">
      <Cam cx={540} cy={1060} s={ip(f, [0, 118], [1.05, 0.98])}>
        <Cifra x={540} y={680} n={fase2 ? n36 : n20} s={1.1} color={fase2 ? '#bfe6ff' : '#ffe08a'} />
        {Array.from({ length: 35 }).map((_, i) => {
          const x = 130 + (i % 7) * 137, y = 900 + Math.floor(i / 7) * 160;
          const elegido = i < 20 ? (rnd(i * 3) > -1 ? 1 : 0) : 0;
          const idx = [0, 2, 3, 5, 6, 8, 10, 11, 13, 14, 16, 18, 19, 21, 23, 24, 27, 29, 31, 33].indexOf(i) >= 0 ? 1 : 0;
          const br = idx ? ip(f, [4 + i, 20 + i], [0, 1]) : 0;
          return <g key={i} opacity={idx || !elegido ? (idx ? 1 : 0.45) : 1}><Mini x={x} y={y} i={i} brilla={br} /></g>;
        })}
        {fase2 && Array.from({ length: 16 }).map((_, k) => {
          const p = pop(f, 58 + k * 2.5);
          return <g key={k} transform={`translate(${150 + (k % 8) * 112},${780 + Math.floor(k / 8) * 70 + Math.sin(f / 8 + k) * 8}) scale(${p * 0.7})`}>
            <circle r={26} fill="#dcefff" stroke={INK} strokeWidth={5} /><path d="M-12,-2 q4,-6 8,0 M4,-2 q4,-6 8,0" stroke={INK} strokeWidth={3} fill="none" />
          </g>;
        })}
      </Cam>
    </Stage>
  );
};

const P11: React.FC = () => { // sobre todo meditando,
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso">
      <Cam cx={540} cy={1200} s={ip(f, [0, 45], [1.05, 0.95])}>
        <Planta x={120} y={1780} s={1.3} /><Planta x={960} y={1780} s={1.1} />
        <ellipse cx={540} cy={1820} rx={420} ry={80} fill="#3fb8a8" {...P} />
        <Persona r={VALE} x={540} y={1520} s={0.8} cabeza={{ dormido: true, boca: 'sonrisa' }}
          brazoI={{ e: [-260, 200], m: [-300, 300], mano: 'abierta' }} brazoD={{ e: [260, 200], m: [300, 300], mano: 'abierta' }} />
        <Doble x={540} y={880 + Math.sin(f / 8) * 14} s={0.45} o={0.85} cabeza={{ boca: 'sonrisa', cejas: 'normal', dormido: true }}
          brazoI={{ e: [-260, 200], m: [-300, 300] }} brazoD={{ e: [260, 200], m: [300, 300] }} />
      </Cam>
    </Stage>
  );
};

const FASES = [
  { y: 900, c: '#ffd23f' }, { y: 1060, c: '#6ec8ff' }, { y: 1220, c: '#3f6fae' }, { y: 1380, c: '#9a5ab8' },
];
const Escalera: React.FC<{ resalta?: number }> = ({ resalta = -1 }) => (
  <g>
    {FASES.map((p, i) => (
      <g key={i}>
        <rect x={110 + i * 210} y={p.y} width={220} height={1600 - p.y} fill={p.c} {...P} opacity={resalta === i ? 1 : 0.85} />
        <rect x={110 + i * 210} y={p.y} width={220} height={30} fill={mix(p.c, '#fff', 0.35)} {...P} strokeWidth={4} />
      </g>
    ))}
    <g transform="translate(220,1010) scale(0.55)"><Sol x={0} y={0} /></g>
    <g transform="translate(850,1500) scale(0.65)"><Luna x={0} y={0} /></g>
    {/* ojito REM */}
    <g transform="translate(640,1320)"><ellipse rx={48} ry={30} fill="#fff" {...P} /><circle cx={Math.sin(useCurrentFrame() / 3) * 20} r={16} fill={INK} /></g>
    <path d="M400,1150 q20,-30 40,0 t40,0" stroke="#fff" strokeWidth={6} fill="none" opacity={0.7} />
  </g>
);

const P12: React.FC = () => { // pero también en distintas fases del sueño.
  const f = useCurrentFrame();
  const t = (f % 40) / 40;
  const k = Math.floor(f / 40) % 4;
  const k2 = (k + 1) % 4;
  const x = 220 + (k + (k2 > k ? t : 0)) * 210;
  const y0 = FASES[k].y, y1 = FASES[k2].y;
  const y = (k2 > k ? y0 + (y1 - y0) * t : y0) - 235 - Math.sin(t * Math.PI) * 90;
  return (
    <Stage fondo="noche" bokeh={false}>
      <Estrellas />
      <Cam cx={540} cy={ip(f, [0, 82], [1060, 1000])} s={ip(f, [0, 82], [0.9, 0.85])}>
        <Escalera resalta={k} />
        <Doble x={x} y={y} s={0.42} o={0.9} cabeza={{ boca: 'grande', cejas: 'arriba' }} />
      </Cam>
    </Stage>
  );
};

const P13: React.FC = () => { // La conclusión: no pertenecen a una sola fase;
  const f = useCurrentFrame();
  const intento = Math.floor(f / 30) % 4;
  const t = (f % 30) / 30;
  const x = 220 + intento * 210;
  const y = FASES[intento].y - 235 - Math.abs(Math.sin(t * Math.PI)) * 120;
  return (
    <Stage fondo="noche" bokeh={false}>
      <Estrellas />
      <Cam cx={540} cy={ip(f, [0, 98], [1000, 1040])} s={ip(f, [0, 98], [0.85, 0.9])}>
        <Escalera resalta={intento} />
        <Doble x={x} y={y} s={0.42} o={0.9} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [0, 1] }} />
        <g transform={`translate(${x},${FASES[intento].y - 30}) scale(${t < 0.3 ? pop(f % 30, 0) : 1})`} opacity={t < 0.6 ? 1 : 0}>
          <path d="M-40,-40 L40,40 M40,-40 L-40,40" stroke={INK} strokeWidth={28} strokeLinecap="round" />
          <path d="M-40,-40 L40,40 M40,-40 L-40,40" stroke="#ff5a5a" strokeWidth={16} strokeLinecap="round" />
        </g>
      </Cam>
    </Stage>
  );
};

const P14: React.FC = () => { // parecen ocurrir en una zona gris entre estar despierto y dormido.
  const f = useCurrentFrame();
  const niebla = ip(f, [10, 60], [0, 1]);
  return (
    <Stage colores={['#5a5a66', '#16141c']} bokeh={false}>
      <defs>
        <linearGradient id="diaNoche" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#f0a860" /><stop offset="0.38" stopColor="#c0a8a0" /><stop offset="0.5" stopColor="#8a8a94" />
          <stop offset="0.62" stopColor="#5a6488" /><stop offset="1" stopColor="#1b2a55" />
        </linearGradient>
      </defs>
      <Cam cx={540} cy={1050} s={ip(f, [0, 127], [0.95, 1.08])}>
        <rect x={-300} y={450} width={1680} height={1300} fill="url(#diaNoche)" />
        <Sol x={140} y={700} r={80} />
        <Luna x={930} y={700} r={80} />
        {Array.from({ length: 8 }).map((_, i) => <circle key={i} cx={760 + rnd(i) * 300} cy={900 + rnd(i + 2) * 500} r={4} fill="#fff" opacity={0.6} />)}
        {[0, 1, 2, 3, 4].map((k) => (
          <ellipse key={k} cx={540 + Math.sin(f / 20 + k) * 40} cy={1000 + k * 120} rx={260 + k * 20} ry={70} fill="#c8c8d0" opacity={0.25 * niebla} />
        ))}
        <Persona r={VALE} x={450 + Math.sin(f / 16) * 20} y={1150 + Math.sin(f / 10) * 18} s={0.8} cabeza={{ boca: 'o', cejas: 'arriba', mira: [Math.sin(f / 15), 0], parpado: 0.45 }}
          brazoI={{ e: [-260, 120], m: [-340, 20] }} brazoD={{ e: [260, 120], m: [340, 20] }} />
        <Doble x={830 + Math.sin(f / 16 + 1) * 20} y={1000 + Math.sin(f / 10 + 1) * 18} s={0.4} o={0.75} cabeza={{ boca: 'sonrisa', cejas: 'arriba' }} />
        <path d="M200,1580 Q540,1500 880,1580" stroke="#fff" strokeOpacity={0.3} strokeWidth={10} fill="none" strokeDasharray="20 24" />
      </Cam>
    </Stage>
  );
};

const P15: React.FC = () => { // Así que no, no te fuiste de viaje astral...
  const f = useCurrentFrame();
  const falla = f > 50;
  const cae = ip(f, [55, 80], [0, 1]);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Estrellas />
      <Cam cx={ip(f, [0, 95], [600, 540])} cy={1080} s={ip(f, [0, 95], [1.1, 1.0])}>
        <ellipse cx={540} cy={1620} rx={600} ry={110} fill="#3a3346" {...P} />
        <g transform={`translate(760,${1450 - (falla ? 0 : Math.max(0, f - 20) * 2)}) rotate(${cae * 60},0,150)`}>
          {!falla && <path d={`M-40,160 L0,${260 + Math.sin(f) * 30} L40,160 Z`} fill="#ff9a3a" {...P} strokeWidth={4} />}
          <path d="M-70,100 L-120,170 L-60,150 Z M70,100 L120,170 L60,150 Z" fill="#ed5446" {...P} />
          <path d="M0,-260 Q90,-140 80,160 L-80,160 Q-90,-140 0,-260 Z" fill="#f2f0f6" {...P} />
          <path d="M0,-260 Q50,-200 62,-140 L-62,-140 Q-50,-200 0,-260 Z" fill="#ed5446" {...P} />
          <circle cx={0} cy={-40} r={44} fill="#6ec8ff" {...P} />
        </g>
        {falla && [0, 1, 2].map((k) => {
          const p = lin(f, [52 + k * 6, 92 + k * 6], [0, 1]);
          return <circle key={k} cx={760 + k * 40 - 40} cy={1620 - p * 260} r={30 + p * 40} fill="#8a8a94" {...P} strokeWidth={4} opacity={1 - p} />;
        })}
        <Doble x={330} y={1180} s={0.7} o={0.9} mochila cabeza={{ boca: falla ? 'triste' : 'grande', cejas: falla ? 'preocupado' : 'arriba', mira: [1, 0] }} />
      </Cam>
    </Stage>
  );
};

const P16: React.FC = () => { // solo te quedaste a medio camino de la almohada.
  const f = useCurrentFrame();
  const baja = ip(f, [0, 60], [0, 1]);
  const mira = f > 66;
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 128], [1080, 1040])} s={ip(f, [0, 70, 128], [0.9, 1.0, 1.15])}>
        <Recamara hora={2}>
          <g transform="translate(540,1420)">
            <rect x={-420} y={-140} width={840} height={260} rx={110} fill="#f4f1ea" {...P} />
            <path d="M-320,-90 Q0,-150 320,-90" fill="none" stroke="#d8d2c4" strokeWidth={10} strokeLinecap="round" />
            <ellipse cx={-120} cy={0} rx={30} ry={30 * (f % 90 < 5 ? 0.1 : 1)} fill="#fff" stroke={INK} strokeWidth={5} />
            <ellipse cx={120} cy={0} rx={30} ry={30 * (f % 90 < 5 ? 0.1 : 1)} fill="#fff" stroke={INK} strokeWidth={5} />
            <circle cx={-120} cy={-8 + baja * 8} r={13} fill={INK} /><circle cx={120} cy={-8 + baja * 8} r={13} fill={INK} />
            <path d="M-50,60 Q0,90 50,60" stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />
          </g>
          {[0, 1, 2].map((k) => <path key={k} d={`M${300 + k * 240},${1180 - ((f * 2 + k * 30) % 60)} l0,40`} stroke="#fff" strokeWidth={5} opacity={0.4} strokeDasharray="6 10" />)}
          <Persona r={VALE} x={540} y={ip(f, [0, 60], [760, 980]) + Math.sin(f / 9) * 14} s={0.85}
            cabeza={{ boca: mira ? 'culpable' : 'sonrisa', cejas: mira ? 'picaro' : 'cansado', ojoGuino: mira, parpado: mira ? 0 : 0.6, mira: [0, 0] }}
            brazoI={{ e: [-260, 120], m: [-340, 30] }} brazoD={{ e: [260, 120], m: [340, 30] }} />
        </Recamara>
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [76, P2, 'fundido'], [165, P3, 'barrido'], [262, P4, 'iris'], [408, P5, 'barrido'], [516, P6, 'zoom'], [575, P7, 'fundido'],
  [630, P8, 'zoom'], [729, P9, 'destello'], [821, P10, 'barrido'], [939, P11, 'iris'], [981, P12, 'empuje'], [1063, P13, 'fundido'],
  [1161, P14, 'zoom'], [1288, P15, 'barrido'], [1383, P16, 'destello'],
];
const CLAVES = ['dormido', 'flotabas', 'atrapar', 'treinta', 'meditación', 'cerebral', 'ojos', 'izquierda', 'derecha', 'veinte',
  'meditando', 'fases', 'sola', 'gris', 'astral', 'almohada'];

export const Componente: React.FC = () => <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />;
