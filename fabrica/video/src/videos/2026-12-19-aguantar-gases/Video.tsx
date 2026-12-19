/**
 * ¿Es malo aguantarse un gas? (2026-12-19, tarea diaria; pregunta de la gente).
 * Protagonista: Toño (de saco en la cita y la junta, en pijama al dormir). Secundarios: Ana (su cita), Don Beto y Memo
 * (elevador y junta), la Dra. Lupe y el Dr. Ramiro (explican). Nada explícito: el gas es una nubecita con carita,
 * el intestino se ve en corte y el esfínter es un «portero» muscular.
 */
import React, { useId } from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, rnd, mix, INK, SW, Zzz, Video, PlanoDef, shake } from '../../lib/base';
import { Persona, REPARTO, Realce, Rasgos, pose, susto, salto, rebote, mezclaMov } from '../../lib/Reparto';
import { Comedor, Recamara, Vela, Planta } from '../../lib/Escenarios';
import { Ojitos, Boquita } from '../../lib/Cuerpo';
import { Gas, Cobija, Cifra, Corazones } from '../../lib/Utileria';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { Palomita, Tache } from '../../lib/Cancer';
import { LaminaDoc, Escala, CapilarReal, Carita, GloboRojo, camViaje } from '../../lib/Anatomia';
import { SalaJuntas, CalendarioPared } from '../../lib/Lugares';
import { Consultorio, TejidoCuerpo } from '../../lib/Invierno';
import { Bano, Parque, RayoDolor, Lupa } from '../../lib/Escenas2';
import tiempos from './tiempos.json';

export const TOTAL = 2337;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const TONO: Rasgos = { ...REPARTO.tono, ropa: 'saco', color: '#34405e', colorS: '#232c48', color2: '#ffd23f', accesorio: '#e8323c', manga: 'larga' };
const TONO_PIJ: Rasgos = { ...REPARTO.tono, ropa: 'playera', color: '#7ab8e8', colorS: '#5a98c8', manga: 'corta', extras: [] };
const ANA: Rasgos = { ...REPARTO.ana, ropa: 'vestido', color: '#c8304a', colorS: '#a01e36', color2: '#ffd23f', manga: 'ninguna' };
const BETO = REPARTO.beto, MEMO = REPARTO.memo, LUPE = REPARTO.doctora, RAMIRO = REPARTO.ramiro;
const GASC = '#c8e05a';
const uid = (s: string) => s.replace(/[^a-zA-Z0-9]/g, '');
const panico = { boca: 'dientes' as const, cejas: 'preocupado' as const, sudor: 1, rubor: 0.8 };

// =============== piezas propias ===============
/** Intestino grueso en corte longitudinal (horizontal, centrado en cy): luz, mucosa con criptas, submucosa con vasos,
 *  músculo circular y longitudinal, haustras y grasa alrededor. infla 0-1 = la luz se ensancha y las capas se adelgazan. */
const ColonCorte: React.FC<{ cy?: number; infla?: number; caras?: boolean; children?: React.ReactNode }> = ({ cy = 1000, infla = 0, caras = true, children }) => {
  const f = useCurrentFrame();
  const id = 'cc' + uid(useId());
  const L = 210 + infla * 150;
  const k = 1 - 0.42 * infla;
  const capas: [string, number][] = [['#f27a92', 74], ['#ffd6dc', 84], ['#d84a5a', 62], ['#a8303e', 34]];
  const ond = (x: number, sd: number) => 9 * Math.sin(x / 120 + f / 16 + sd * 1.3);
  const banda = (sd: number, r0: number, r1: number) => {
    const xs = Array.from({ length: 50 }, (_, i) => -420 + i * 40);
    const a = xs.map((x) => `${x},${(cy + sd * (r0 + ond(x, sd))).toFixed(1)}`);
    const b = xs.slice().reverse().map((x) => `${x},${(cy + sd * (r1 + ond(x, sd) * 0.6)).toFixed(1)}`);
    return `M${a.join(' L')} L${b.join(' L')} Z`;
  };
  const sides = [-1, 1];
  return (
    <g>
      <defs>
        <linearGradient id={id + 'l'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a0a18" /><stop offset=".5" stopColor="#7a2438" /><stop offset="1" stopColor="#3a0a18" /></linearGradient>
      </defs>
      {/* grasa del abdomen alrededor */}
      <rect x={-420} y={-400} width={1920} height={2800} fill="#f6cf7e" />
      {Array.from({ length: 60 }).map((_, i) => <circle key={i} cx={-400 + rnd(i) * 1880} cy={cy + (i % 2 ? -1 : 1) * (L + 300 + rnd(i + 3) * 900)} r={50 + rnd(i + 5) * 40} fill="#fbe0a0" stroke="#d8a850" strokeWidth={4} />)}
      {/* luz del colon */}
      <rect x={-420} y={cy - L - 20} width={1920} height={2 * L + 40} fill={`url(#${id}l)`} />
      {sides.map((sd) => {
        let r = L;
        return capas.map(([c, th], i) => {
          const r0 = r, r1 = r + th * k; r = r1;
          return <path key={sd + '-' + i} d={banda(sd, r0, r1)} fill={c} stroke={INK} strokeWidth={4} strokeLinejoin="round" />;
        });
      })}
      {/* detalles por capa */}
      {sides.map((sd) => {
        const m0 = L, m1 = L + 74 * k, s1 = m1 + 84 * k, c1 = s1 + 62 * k;
        return (
          <g key={'d' + sd}>
            {/* criptas de la mucosa con células caliciformes */}
            {Array.from({ length: 32 }).map((_, i) => {
              const x = -400 + i * 60;
              const y0 = cy + sd * (m0 + ond(x, sd)), y1 = cy + sd * (m0 + 58 * k + ond(x, sd));
              return <g key={i}><path d={`M${x - 14},${y0} L${x - 12},${y1} Q${x},${y1 + sd * 12} ${x + 12},${y1} L${x + 14},${y0}`} fill="#ffb0c0" stroke="#b8405a" strokeWidth={3} />
                <circle cx={x} cy={(y0 + y1) / 2} r={6} fill="#fff" opacity={0.85} /></g>;
            })}
            {/* vasos de la submucosa */}
            {[0, 1].map((v) => <path key={v} d={Array.from({ length: 50 }, (_, i) => { const x = -420 + i * 40; return `${i ? 'L' : 'M'}${x},${(cy + sd * ((m1 + s1) / 2 + (v ? 18 : -18) * k + 12 * Math.sin(x / 70 + v * 2)))}`; }).join(' ')}
              fill="none" stroke={v ? '#4a6ad8' : '#d8203a'} strokeWidth={11 * k + 3} strokeLinecap="round" />)}
            {/* fibras del músculo circular (cortadas de lado) */}
            {Array.from({ length: 80 }).map((_, i) => { const x = -400 + i * 24; return <line key={'m' + i} x1={x} x2={x + 6} y1={cy + sd * (s1 + 8 + ond(x, sd))} y2={cy + sd * (c1 - 8 + ond(x, sd) * 0.6)} stroke="#a82a3a" strokeWidth={4} />; })}
            {/* músculo longitudinal */}
            <path d={Array.from({ length: 50 }, (_, i) => { const x = -420 + i * 40; return `${i ? 'L' : 'M'}${x},${cy + sd * (c1 + 17 * k + ond(x, sd) * 0.6)}`; }).join(' ')} fill="none" stroke="#ff8a8a" strokeWidth={4} opacity={0.6} />
          </g>
        );
      })}
      {/* haustras: pliegues que entran a la luz */}
      {sides.map((sd) => [0, 1, 2, 3, 4].map((j) => {
        const x = -260 + j * 420 + (sd > 0 ? 210 : 0), h = 95 * (1 - infla * 0.7);
        const y0 = cy + sd * (L + ond(x, sd));
        return <g key={'h' + sd + j}>
          <path d={`M${x - 90},${y0} Q${x},${y0 - sd * h * 1.25} ${x + 90},${y0} Z`} fill="#f27a92" stroke={INK} strokeWidth={4} />
          <path d={`M${x - 40},${y0 - sd * h * 0.45} Q${x},${y0 - sd * h * 0.8} ${x + 40},${y0 - sd * h * 0.45}`} fill="none" stroke="#fff" strokeWidth={5} opacity={0.5} strokeLinecap="round" />
          {caras && j % 2 === 0 && sd < 0 && <Carita x={x} y={y0 - sd * h * 0.42} k={0.7} ojos={infla > 0.5 ? 'susto' : 'feliz'} boca={infla > 0.5 ? 'o' : 'sonrisa'} piel="#f27a92" />}
        </g>;
      }))}
      {/* brillo húmedo de la mucosa */}
      {sides.map((sd) => <path key={'b' + sd} d={Array.from({ length: 50 }, (_, i) => { const x = -420 + i * 40; return `${i ? 'L' : 'M'}${x},${cy + sd * (L + 12 + ond(x, sd))}`; }).join(' ')} fill="none" stroke="#fff" strokeWidth={5} opacity={0.35} strokeDasharray="60 50" />)}
      {children}
    </g>
  );
};

/** Molécula de gas con carita: N2, CO2, H2 o CH4 */
const Molec: React.FC<{ x: number; y: number; s?: number; t: 'N2' | 'CO2' | 'H2' | 'CH4'; r?: number; ojos?: 'feliz' | 'normal' | 'susto' }> = ({ x, y, s = 1, t, r = 0, ojos = 'feliz' }) => {
  const A: Record<string, [number, number, number, string][]> = {
    N2: [[-28, 0, 34, '#4a7ae8'], [28, 0, 34, '#4a7ae8']],
    CO2: [[-52, 0, 26, '#e8403a'], [52, 0, 26, '#e8403a'], [0, 0, 32, '#55555e']],
    H2: [[-18, 0, 22, '#f4f4f8'], [18, 0, 22, '#f4f4f8']],
    CH4: [[-36, -30, 18, '#f4f4f8'], [36, -30, 18, '#f4f4f8'], [-36, 32, 18, '#f4f4f8'], [36, 32, 18, '#f4f4f8'], [0, 0, 32, '#55555e']],
  };
  const at = A[t];
  const c = at[at.length - 1];
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
      {at.map(([ax, ay, ar, col], i) => <g key={i}>
        <circle cx={ax} cy={ay} r={ar} fill={col} stroke={INK} strokeWidth={4} />
        <ellipse cx={ax - ar * 0.3} cy={ay - ar * 0.35} rx={ar * 0.35} ry={ar * 0.22} fill="#fff" opacity={0.6} />
      </g>)}
      <g transform={`rotate(${-r})`}><Carita x={c[0]} y={c[1] - 4} k={Math.max(0.45, c[2] / 40)} ojos={ojos} boca="sonrisa" piel={c[3]} /></g>
    </g>
  );
};

/** Esfínter como «portero» muscular: anillo de músculo con fibras, carita y brazos. cierra 0-1; dormido = relajado */
const Esfinter: React.FC<{ x: number; y: number; s?: number; cierra?: number; dormido?: boolean }> = ({ x, y, s = 1, cierra = 1, dormido = false }) => {
  const f = useCurrentFrame();
  const id = 'es' + uid(useId());
  const tiembla = cierra > 0.8 && !dormido ? Math.sin(f * 2.4) * 3 : 0;
  const hueco = 18 + (1 - cierra) * 70;
  return (
    <g transform={`translate(${x + tiembla},${y}) scale(${s})`}>
      <defs><radialGradient id={id} cx="40%" cy="35%" r="70%"><stop offset="0" stopColor="#ff8a90" /><stop offset="1" stopColor="#c8303e" /></radialGradient></defs>
      {/* brazos que aprietan */}
      {[-1, 1].map((sg) => {
        const up = dormido ? 0 : cierra;
        return <g key={sg}>
          <path d={`M${sg * 140},0 Q${sg * 230},${-20 - 80 * up} ${sg * 200},${-120 * up + 60 * (1 - up)}`} fill="none" stroke={INK} strokeWidth={50} strokeLinecap="round" />
          <path d={`M${sg * 140},0 Q${sg * 230},${-20 - 80 * up} ${sg * 200},${-120 * up + 60 * (1 - up)}`} fill="none" stroke="#e8505a" strokeWidth={38} strokeLinecap="round" />
          <circle cx={sg * 200} cy={-120 * up + 60 * (1 - up)} r={30} fill="#e8505a" stroke={INK} strokeWidth={5} />
          {up > 0.6 && <ellipse cx={sg * 205} cy={-40} rx={30} ry={22} fill="#ff7a80" stroke={INK} strokeWidth={4} />}
        </g>;
      })}
      <circle r={150} fill={`url(#${id})`} stroke={INK} strokeWidth={SW} />
      {[0, 1, 2, 3].map((i) => <circle key={i} r={60 + i * 22 + hueco * 0.3} fill="none" stroke="#a82a3a" strokeWidth={4} strokeDasharray="18 10" opacity={0.7} />)}
      <circle r={hueco} fill="#3a0a18" stroke={INK} strokeWidth={5} />
      <path d="M-100,-80 Q-60,-120 0,-125" fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.5} />
      <g transform="translate(0,-92)">
        <Ojitos sep={36} r={20} tipo={dormido ? 'cerrados' : cierra > 0.6 ? 'enojo' : 'normal'} piel="#e8505a" />
      </g>
      {[-1, 1].map((sg) => <path key={sg} d={`M${sg * 20},-136 L${sg * 64},${-124 + (cierra > 0.6 && !dormido ? -12 : 4)}`} stroke={INK} strokeWidth={8} strokeLinecap="round" />)}
      {dormido && <Zzz x={120} y={-200} s={0.9} />}
      {cierra > 0.8 && !dormido && [0, 1].map((k) => <path key={k} d={`M${-170 - k * 30},${-150 + k * 20} q-10,-20 0,-34`} fill="none" stroke="#6ec8ff" strokeWidth={8} strokeLinecap="round" />)}
    </g>
  );
};

/** Nubecita presa: gas con traje a rayas, bola y cadena; corre = mueve las patitas */
const Preso: React.FC<{ x: number; y: number; s?: number; corre?: boolean; ojos?: 'feliz' | 'normal' | 'susto' | 'enojo'; bola?: [number, number] }> = ({ x, y, s = 1, corre = false, ojos = 'feliz', bola = [-200, 120] }) => {
  const f = useCurrentFrame();
  const id = 'pr' + uid(useId());
  const bolas: [number, number, number][] = [[-60, 0, 60], [0, -30, 70], [60, 0, 60], [-20, 30, 55], [40, 34, 50]];
  const pa = corre ? Math.sin(f / 2) * 30 : 0;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <defs>
        <pattern id={id} width={40} height={40} patternUnits="userSpaceOnUse"><rect width={40} height={20} fill="#f4f4f0" /><rect y={20} width={40} height={20} fill="#2a2a32" /></pattern>
      </defs>
      {/* cadena y bola */}
      <path d={`M30,80 Q${bola[0] / 2},${bola[1] + 40} ${bola[0]},${bola[1]}`} fill="none" stroke="#8a8a98" strokeWidth={10} strokeDasharray="14 8" />
      <circle cx={bola[0]} cy={bola[1]} r={46} fill="#3a3a44" stroke={INK} strokeWidth={5} /><ellipse cx={bola[0] - 14} cy={bola[1] - 16} rx={14} ry={9} fill="#fff" opacity={0.4} />
      {[-1, 1].map((sg) => <path key={sg} d={`M${sg * 30},70 L${sg * 30 + sg * pa * 0.6 * sg},120`} stroke={INK} strokeWidth={12} strokeLinecap="round" />)}
      {bolas.map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill={`url(#${id})`} stroke={INK} strokeWidth={SW} />)}
      {bolas.map(([cx, cy, r], i) => <circle key={'i' + i} cx={cx} cy={cy} r={r - 6} fill={`url(#${id})`} />)}
      <ellipse cx={0} cy={6} rx={70} ry={50} fill={GASC} stroke={INK} strokeWidth={4} />
      <Ojitos y={-4} sep={26} r={14} tipo={ojos} piel={GASC} /><Boquita y={26} tipo={ojos === 'feliz' ? 'grande' : 'o'} w={16} />
      <path d="M-50,-96 L50,-96 L40,-120 L-40,-120 Z" fill="#2a2a32" stroke={INK} strokeWidth={4} />
    </g>
  );
};

/** Silueta translúcida del torso con colon, hígado, corazón y pulmones. ruta: camino animado (p 0-1) */
const pts = { colon: [[0, 430], [0, 330], [110, 330], [170, 240], [170, 120], [170, 0]] as [number, number][],
  pulmon: [[170, 60], [40, -40], [-100, -60], [-20, -220], [-60, -300], [-140, -340]] as [number, number][] };
const along = (q: [number, number][], p: number): [number, number] => {
  const seg = q.slice(1).map((b, i) => Math.hypot(b[0] - q[i][0], b[1] - q[i][1]));
  let d = Math.max(0, Math.min(1, p)) * seg.reduce((a, b) => a + b, 0);
  for (let i = 0; i < seg.length; i++) { if (d <= seg[i]) { const t = d / seg[i]; return [q[i][0] + (q[i + 1][0] - q[i][0]) * t, q[i][1] + (q[i + 1][1] - q[i][1]) * t]; } d -= seg[i]; }
  return q[q.length - 1];
};
const Silueta: React.FC<{ x: number; y: number; s?: number; ruta?: 'colon' | 'pulmon'; p?: number; brilla?: 'colon' | 'pulmon' | null }> = ({ x, y, s = 1, ruta, p = 0, brilla = null }) => {
  const f = useCurrentFrame();
  const resp = 1 + 0.05 * Math.sin(f / 12);
  const colonD = 'M-170,260 L-170,0 L170,0 L170,240 Q170,330 110,330 L0,330 L0,430';
  const g = ruta ? along(pts[ruta], p) : null;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-120,-560 Q-130,-500 -260,-470 Q-330,-450 -330,-360 L-320,120 Q-330,300 -270,440 L270,440 Q330,300 320,120 L330,-360 Q330,-450 260,-470 Q130,-500 120,-560 Z" fill="#f1b38a" opacity={0.28} stroke="#fff" strokeWidth={6} strokeOpacity={0.7} />
      <circle cx={0} cy={-680} r={120} fill="#f1b38a" opacity={0.28} stroke="#fff" strokeWidth={6} strokeOpacity={0.7} />
      {/* pulmones */}
      {[-1, 1].map((sg) => <g key={sg} transform={`translate(${sg * 140},-300) scale(${resp})`}>
        <path d={`M${sg * -50},-150 C${sg * 90},-180 ${sg * 140},-30 ${sg * 120},110 C${sg * 100},160 ${sg * -20},160 ${sg * -60},120 C${sg * -80},20 ${sg * -80},-90 ${sg * -50},-150 Z`} fill="#ff9ab0" stroke={INK} strokeWidth={5} opacity={brilla === 'pulmon' ? 1 : 0.85} />
        <path d={`M${sg * -20},-80 Q${sg * 30},0 ${sg * 20},70`} fill="none" stroke="#d0607a" strokeWidth={5} />
      </g>)}
      {brilla === 'pulmon' && <ellipse cx={0} cy={-300} rx={320} ry={220} fill="#9af0ff" opacity={0.18 + 0.1 * Math.sin(f / 5)} />}
      {/* corazón */}
      <path d="M-20,-200 C-80,-260 -110,-190 -60,-150 L-10,-110 L30,-150 C70,-190 40,-260 -20,-200 Z" fill="#e8303a" stroke={INK} strokeWidth={5} transform={`scale(${1 + 0.06 * Math.abs(Math.sin(f / 6))})`} />
      {/* hígado */}
      <path d="M-280,-120 Q-160,-150 40,-110 Q20,-40 -120,-20 Q-240,-10 -280,-60 Z" fill="#9a3a2a" stroke={INK} strokeWidth={5} opacity={0.9} />
      {/* intestino delgado tenue */}
      {Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M-120,${60 + i * 48} q40,-30 80,0 t80,0 t80,0`} fill="none" stroke="#f8b0c0" strokeWidth={22} strokeLinecap="round" opacity={0.55} />)}
      {/* colon (marco) */}
      <path d={colonD} fill="none" stroke={INK} strokeWidth={74} strokeLinejoin="round" strokeLinecap="round" />
      <path d={colonD} fill="none" stroke={brilla === 'colon' ? '#ff7a9a' : '#e86a88'} strokeWidth={62} strokeLinejoin="round" strokeLinecap="round" />
      <path d={colonD} fill="none" stroke="#b83a5a" strokeWidth={62} strokeDasharray="6 34" strokeLinejoin="round" />
      {ruta === 'pulmon' && <path d={'M' + pts.pulmon.map((q) => q.join(',')).join(' L')} fill="none" stroke="#6ab0ff" strokeWidth={14} strokeDasharray="22 14" strokeDashoffset={-f * 3} strokeLinecap="round" />}
      {g && <g transform={`translate(${g[0]},${g[1]})`}>
        <circle r={60} fill="#fff6a0" opacity={0.35} />
        <Gas x={0} y={0} s={0.42} c={GASC} />
      </g>}
    </g>
  );
};

/** Elevador: paredes de metal, botonera, pantalla con número de piso y pasamanos */
const Elevador: React.FC<{ piso: string; children?: React.ReactNode }> = ({ piso, children }) => (
  <g>
    <rect x={-400} y={-300} width={1880} height={2600} fill="#8a94a6" />
    {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-120 + i * 270} y={440} width={250} height={1060} rx={10} fill={i % 2 ? '#9aa4b6' : '#a4aec0'} stroke="#6a7486" strokeWidth={5} />)}
    {[0, 1, 2, 3, 4].map((i) => <path key={'r' + i} d={`M${-90 + i * 270},470 L${-40 + i * 270},470 L${-110 + i * 270},900`} stroke="#fff" strokeWidth={14} opacity={0.18} />)}
    <rect x={380} y={470} width={320} height={110} rx={14} fill="#1a1a22" {...P} />
    <text x={540} y={555} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={86} fill="#ff6a3a">{piso}</text>
    <path d="M470,500 l-24,30 h48 Z" fill="#ff6a3a" />
    <g transform="translate(940,820)">
      <rect x={-60} y={-160} width={120} height={330} rx={14} fill="#c8ccd8" {...P} />
      {Array.from({ length: 8 }).map((_, i) => <circle key={i} cx={-24 + (i % 2) * 48} cy={-120 + Math.floor(i / 2) * 70} r={18} fill={i === 5 ? '#ffd23f' : '#e8ecf4'} stroke={INK} strokeWidth={4} />)}
    </g>
    {children}
    <rect x={-400} y={1260} width={1880} height={26} rx={10} fill="#d8dce6" {...P} />
    <rect x={-400} y={1520} width={1880} height={800} fill="#4a4e5a" />
    {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={-400 + i * 160} y1={1520} x2={-460 + i * 200} y2={2000} stroke="#5a5e6a" strokeWidth={8} />)}
  </g>
);

/** Panza que retumba: ondas de sonido */
const Ondas: React.FC<{ x: number; y: number; o?: number; c?: string }> = ({ x, y, o = 1, c = '#ffd23f' }) => {
  const f = useCurrentFrame();
  return <g opacity={o}>{[0, 1, 2].map((k) => { const t = ((f + k * 8) % 24) / 24; return [-1, 1].map((sg) => <path key={k + '' + sg} d={`M${x + sg * (60 + t * 140)},${y - 60 - t * 40} Q${x + sg * (90 + t * 160)},${y} ${x + sg * (60 + t * 140)},${y + 60 + t * 40}`} fill="none" stroke={c} strokeWidth={12} strokeLinecap="round" opacity={1 - t} />); })}</g>;
};

/** Tarjeta de alerta con ícono */
const Alerta: React.FC<{ x: number; y: number; s: number; children: React.ReactNode }> = ({ x, y, s, children }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-150} y={-150} width={300} height={300} rx={40} fill="#000" opacity={0.25} transform="translate(10,14)" />
    <rect x={-150} y={-150} width={300} height={300} rx={40} fill="#fff7ea" {...P} strokeWidth={8} />
    <g transform="translate(110,-110)"><circle r={42} fill="#ffb300" {...P} /><rect x={-7} y={-24} width={14} height={30} rx={6} fill={INK} /><circle cy={18} r={8} fill={INK} /></g>
    {children}
  </g>
);

// =============== planos ===============
const P1: React.FC = () => { // ¿Es malo aguantarse un gas?  (gancho: pánico → zoom a la panza → gas atrapado)
  const f = useCurrentFrame();
  if (f < 30) {
    const z = ip(f, [6, 30], [1, 3.2]);
    return (
      <Stage fondo="grisMorado" bokeh={false}>
        <Cam cx={540} cy={ip(f, [6, 30], [1000, 1360])} s={z}>
          <SalaJuntas>
            <Persona r={BETO} x={150} y={1150} s={0.7} cabeza={{ boca: 'plana', cejas: 'normal', mira: [1, 0] }} />
            <Persona r={TONO} x={560} y={1080} s={0.95} cabeza={panico} mov={susto(f, 2)} {...pose('encoge', f)} />
          </SalaJuntas>
        </Cam>
      </Stage>
    );
  }
  const g = f - 30;
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={1000} s={ip(g, [0, 26], [1.6, 1.05])}>
        <ColonCorte infla={0.3}>
          <Gas x={540} y={1000} s={1.1 + 0.05 * Math.sin(g / 2)} c={GASC} />
        </ColonCorte>
      </Cam>
      <Impacto x={540} y={1000} t={g / 14} r={230} c="#fff6a0" />
      <Callout x={640} y={1130} tx={560} ty={1440} t="Intestino grueso" o={lin(g, [6, 12], [0, 1])} s={1.15} />
    </Stage>
  );
};

const P2: React.FC = () => { // No vas a explotar…
  const f = useCurrentFrame();
  const mecha = Math.max(0, 1 - f / 30);
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={1020} s={1.1}>
        <SalaJuntas>
          <Persona r={TONO} x={540} y={1060} s={0.95} panza={1.4 + 0.1 * Math.sin(f / 3)} cabeza={f < 30 ? { ...panico, mira: [0, 0.8] } : { boca: 'o', cejas: 'arriba', mira: [0.4, 0.6] }} {...pose('encoge', f)} />
          {/* mecha encendida que se apaga */}
          <path d={`M600,1360 Q660,${1300} ${640 + 60 * mecha},${1260 - 30 * mecha}`} fill="none" stroke={INK} strokeWidth={10} />
          {mecha > 0 ? [0, 1, 2, 3, 4].map((k) => <circle key={k} cx={640 + 60 * mecha + Math.cos(f + k * 1.3) * 24} cy={1260 - 30 * mecha + Math.sin(f * 1.3 + k) * 24} r={8} fill={k % 2 ? '#ffd23f' : '#ff6a3a'} />)
            : [0, 1].map((k) => <circle key={k} cx={640 + k * 20} cy={1240 - (f - 30) * 3 - k * 30} r={20 + k * 8} fill="#c8c8d0" opacity={0.6} />)}
        </SalaJuntas>
      </Cam>
      {f > 30 && <Tache x={820} y={700} s={pop(f, 30) * 1.3} />}
    </Stage>
  );
};

const P3: React.FC = () => { // pero una parte la acabas respirando.
  const f = useCurrentFrame();
  const sube = lin(f, [6, 50], [0, 1]);
  const sale = lin(f, [50, 86], [0, 1]);
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={560} cy={ip(f, [0, 86], [1100, 1000])} s={ip(f, [0, 86], [1.15, 1.35])}>
        <SalaJuntas>
          <Persona r={TONO} x={540} y={1080} s={0.95} cabeza={{ boca: sale > 0 ? 'o' : 'plana', cejas: 'arriba', mira: [0.6, -0.2] }} {...pose('piensa', f)} />
          {/* recorrido por dentro: panza → pulmones → boca */}
          <g opacity={0.9}>
            <path d="M540,1380 Q470,1260 540,1180 Q600,1100 540,990" fill="none" stroke="#fff6a0" strokeWidth={10} strokeDasharray="4 22" strokeLinecap="round" />
            {sube > 0 && sube < 1 && (() => { const t = sube; const y = 1380 - t * 390, x = 540 + Math.sin(t * 6) * 50; return <g><circle cx={x} cy={y} r={30} fill="#fff6a0" opacity={0.4} /><Gas x={x} y={y} s={0.22} c={GASC} /></g>; })()}
          </g>
          {sale > 0 && <Gas x={600 + sale * 280} y={960 - sale * 160} s={0.2 + sale * 0.45} c={GASC} o={1 - sale * 0.3} />}
        </SalaJuntas>
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // Imagina la escena:
  const f = useCurrentFrame();
  const cierra = lin(f, [6, 12], [-35, 0]);
  return (
    <Stage fondo="ciruela">
      {[-1, 1].map((sg) => <path key={sg} d={sg < 0 ? 'M-20,300 Q200,900 80,1800 L-20,1800 Z' : 'M1100,300 Q880,900 1000,1800 L1100,1800 Z'} fill="#b0202e" {...P} />)}
      <ellipse cx={540} cy={1560} rx={380} ry={60} fill="#fff6c8" opacity={0.18} />
      <path d="M380,400 L700,400 L860,1600 L220,1600 Z" fill="#fff6c8" opacity={0.08} />
      <Persona r={TONO} x={540} y={1100} s={0.9} cabeza={{ boca: 'sonrisa', cejas: 'picaro', mira: [0.6, -0.6] }} {...pose('piensa', f)} />
      <g transform={`translate(800,760) scale(${pop(f, 0)})`}>
        <rect x={-130} y={-30} width={260} height={170} rx={10} fill="#2a2a32" {...P} />
        {[0, 1, 2].map((i) => <line key={i} x1={-110} y1={20 + i * 40} x2={110} y2={20 + i * 40} stroke="#fff" strokeWidth={5} opacity={0.6} />)}
        <g transform={`translate(-130,-30) rotate(${cierra})`}>
          <rect x={0} y={-50} width={260} height={50} rx={8} fill="#f4f4f0" {...P} />
          {[0, 1, 2, 3].map((i) => <path key={i} d={`M${20 + i * 62},-50 L${50 + i * 62},0 L${70 + i * 62},0 L${40 + i * 62},-50 Z`} fill="#2a2a32" />)}
        </g>
      </g>
      {f > 12 && f < 24 && <Impacto x={800} y={720} t={(f - 12) / 12} r={140} c="#ffd23f" />}
    </Stage>
  );
};

const P5: React.FC = () => { // estás en una cita,
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh>
      <Cam cx={540} cy={ip(f, [0, 37], [1020, 990])} s={ip(f, [0, 37], [1.0, 1.08])}>
        <Comedor hora={0.15} mesaY={1320}>
          <Persona r={TONO} x={300} y={1030} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, 0] }} {...pose('reposo', f)} />
          <Persona r={ANA} x={790} y={1050} s={0.82} cabeza={{ boca: 'sonrisa', mira: [-1, 0], rubor: 0.6 }} {...pose('saluda', f)} />
          <Vela x={540} y={1240} />
          <Corazones x={540} y={760} n={4} o={0.9} />
        </Comedor>
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // en el elevador
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1040} s={ip(f, [0, 27], [1.05, 1.15])}>
        <Elevador piso={f < 14 ? '7' : '8'}>
          <Persona r={BETO} x={250} y={1080} s={0.85} cabeza={{ boca: 'plana', cejas: 'normal', mira: [0.4, -0.6] }} {...pose('cruzados', f)} />
          <Persona r={MEMO} x={830} y={1090} s={0.85} cabeza={{ boca: 'plana', mira: [-0.4, -0.6] }} />
          <Persona r={TONO} x={540} y={1100} s={0.9} cabeza={{ ...panico, sudor: 0.6, mira: [0, -0.7] }} brazoI={{ e: [-150, 230], m: [-60, 320], mano: 'puño' }} brazoD={{ e: [150, 230], m: [60, 320], mano: 'puño' }} />
        </Elevador>
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // o en una junta,
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={ip(f, [0, 37], [600, 520])} cy={1000} s={1.05}>
        <SalaJuntas baja={lin(f, [0, 37], [0, 1])}>
          <Persona r={BETO} x={130} y={1130} s={0.72} cabeza={{ boca: 'plana', cejas: 'enojo', mira: [1, -0.3] }} {...pose('cruzados', f)} />
          <Persona r={TONO} x={560} y={1070} s={0.95} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [0.8, -0.3] }} {...pose('señala', f)} mov={rebote(f, 0.4, 0.3)} />
        </SalaJuntas>
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // y de pronto tu panza anuncia visita.
  const f = useCurrentFrame();
  if (f < 44) {
    return (
      <Stage fondo="grisMorado" bokeh={false}>
        <Cam cx={540} cy={ip(f, [0, 30], [1050, 1250])} s={ip(f, [0, 30], [1.05, 1.7])}>
          <SalaJuntas>
            <Persona r={BETO} x={130} y={1130} s={0.72} cabeza={{ boca: 'o', cejas: 'arriba', mira: [1, 0.2] }} mov={susto(f, 14)} />
            <Persona r={TONO} x={560} y={1070} s={0.95} panza={0.4} cabeza={{ boca: 'o', cejas: 'arriba', sudor: 1, mira: [0, 0.8] }} mov={susto(f, 10)} {...pose('encoge', f)} />
            <Ondas x={560} y={1360} o={lin(f, [8, 14], [0, 1])} />
          </SalaJuntas>
        </Cam>
      </Stage>
    );
  }
  const g = f - 44;
  const toca = Math.floor(g / 7) % 2;
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={1000} s={0.95}>
        <ColonCorte infla={0.15}>
          <Esfinter x={900} y={1000} s={0.85} cierra={1} />
          <g transform={`translate(${ip(g, [0, 18], [-200, 560])},1010)`}>
            <Gas x={0} y={0} s={1} c={GASC} />
            {/* sombrero y maleta de visita */}
            <path d="M-60,-80 L60,-80 L44,-150 L-44,-150 Z" fill="#6a3a8a" stroke={INK} strokeWidth={5} /><rect x={-80} y={-90} width={160} height={16} rx={8} fill="#6a3a8a" stroke={INK} strokeWidth={5} />
            <g transform="translate(-110,60)"><rect x={-40} y={-30} width={80} height={60} rx={10} fill="#c2703d" stroke={INK} strokeWidth={5} /><path d="M-16,-30 L-16,-44 L16,-44 L16,-30" fill="none" stroke={INK} strokeWidth={5} /></g>
            {g > 20 && <path d={`M90,${-10 + toca * 10} L${150 + toca * 14},-20`} stroke={INK} strokeWidth={14} strokeLinecap="round" />}
          </g>
          {g > 20 && toca === 1 && <Impacto x={760} y={990} t={((g - 20) % 14) / 14} r={70} c="#ffd23f" />}
        </ColonCorte>
      </Cam>
      <Callout x={880} y={880} tx={780} ty={600} t="Esfínter" o={lin(g, [10, 18], [0, 1])} s={1.2} />
    </Stage>
  );
};

const P9: React.FC = () => { // Aprietas, sonríes,
  const f = useCurrentFrame();
  const sonrie = f > 28;
  const [sx, sy] = shake(f, sonrie ? 2 : 7);
  return (
    <Stage fondo="ciruela" bokeh>
      <Cam cx={540 + sx} cy={930 + sy} s={1.55}>
        <Comedor hora={0.15} mesaY={1320}>
          <Persona r={ANA} x={980} y={1050} s={0.82} cabeza={{ boca: 'sonrisa', mira: [-1, 0] }} />
          <Persona r={TONO} x={520} y={1030} s={0.9} cabeza={sonrie ? { boca: 'grande', cejas: 'arriba', sudor: 1, rubor: 0.6, mira: [1, 0] } : { boca: 'dientes', cejas: 'enojo', rubor: 1, sudor: 1, mira: [0, 0.2] }}
            {...(sonrie ? pose('ok', f) : { brazoI: { e: [-170, 220], m: [-80, 330], mano: 'puño' as const }, brazoD: { e: [170, 220], m: [80, 330], mano: 'puño' as const } })} />
          {sonrie && [0, 1, 2].map((i) => <path key={i} transform={`translate(${420 + i * 100},${760 - (i % 2) * 40}) scale(${0.5 + 0.3 * Math.sin(f / 3 + i)})`} d="M0,-26 C3,-8 8,-3 26,0 C8,3 3,8 0,26 C-3,8 -8,3 -26,0 C-8,-3 -3,-8 0,-26 Z" fill="#fff" />)}
        </Comedor>
      </Cam>
      {/* recuadro: el portero aprieta */}
      <g transform={`translate(250,1450) scale(${pop(f, 2) * 0.9})`}>
        <circle r={200} fill="#5a1a2a" {...P} />
        <Esfinter x={0} y={30} s={0.75} cierra={1} />
      </g>
    </Stage>
  );
};

const P10: React.FC = () => { // y el gas se queda atrapado.
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={1000} s={ip(f, [0, 66], [1.25, 1.0])}>
        <ColonCorte infla={0.25}>
          <Gas x={520} y={1010} s={1.05} c={GASC} />
          <g transform="translate(540,1000)">
            {/* reja que baja */}
            <g transform={`translate(0,${ip(f, [4, 18], [-500, 0])})`}>
              <rect x={-260} y={-230} width={520} height={30} rx={8} fill="#7a7a88" {...P} strokeWidth={5} />
              {Array.from({ length: 7 }).map((_, i) => <rect key={i} x={-230 + i * 75} y={-210} width={22} height={420} rx={10} fill="#9a9aa8" {...P} strokeWidth={4} />)}
              <rect x={-260} y={190} width={520} height={30} rx={8} fill="#7a7a88" {...P} strokeWidth={5} />
            </g>
          </g>
          <g transform="translate(520,1010)"><Ojitos y={0} sep={26} r={14} tipo="susto" piel={GASC} /></g>
        </ColonCorte>
      </Cam>
      {f > 18 && f < 32 && <Impacto x={540} y={1000} t={(f - 18) / 14} r={280} c="#ffffff" />}
    </Stage>
  );
};

const P11: React.FC = () => { // ¿A dónde se va?
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={1000} s={1.05}>
        <ColonCorte infla={0.2}>
          <g transform={`translate(540,${1000 + Math.sin(f / 4) * 10}) rotate(${Math.sin(f / 5) * 8})`}>
            <Gas x={0} y={0} s={1} c={GASC} cara={false} />
            <Ojitos y={0} sep={26} r={14} tipo="normal" mira={[Math.sin(f / 4), 0]} piel={GASC} /><Boquita y={30} tipo="o" w={14} />
          </g>
          {[0, 1, 2].map((k) => <text key={k} x={380 + k * 160} y={760 - Math.abs(Math.sin(f / 5 + k)) * 30} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={900} fontSize={110}
            fill="#ffd23f" stroke={INK} strokeWidth={8} paintOrder="stroke" opacity={lin(f, [k * 6, k * 6 + 6], [0, 1])}>?</text>)}
        </ColonCorte>
      </Cam>
    </Stage>
  );
};

const P12: React.FC = () => { // Primero se regresa hacia arriba en el intestino grueso,
  const f = useCurrentFrame();
  const c = camViaje(f, [[0, 540, 960, 0.8], [30, 560, 1100, 1.15], [89, 560, 1080, 1.2]]);
  const p = lin(f, [20, 85], [0, 1]);
  const sc = (x: number, y: number): [number, number] => [540 + (540 + x * 0.95 - c.cx) * c.s, 960 + (1120 + y * 0.95 - c.cy) * c.s];
  const [a1, b1] = sc(0, 400), [a2, b2] = sc(130, 330), [a3, b3] = sc(170, 120);
  return (
    <LaminaDoc tono="vino">
      <Cam cx={c.cx} cy={c.cy} s={c.s}>
        <Silueta x={540} y={1120} s={0.95} ruta="colon" p={p} brilla="colon" />
      </Cam>
      <Callout x={a1} y={b1} tx={300} ty={1560} t="Recto" o={lin(f, [8, 16], [0, 1])} s={1.1} />
      <Callout x={a2} y={b2} tx={860} ty={1500} t="Colon sigmoide" o={lin(f, [34, 42], [0, 1])} s={1.0} />
      <Callout x={a3} y={b3} tx={820} ty={740} t="Colon descendente" o={lin(f, [56, 64], [0, 1])} s={1.0} />
    </LaminaDoc>
  );
};

const P13: React.FC = () => { // como un globo que nadie quiere soltar.
  const f = useCurrentFrame();
  const g = lin(f, [0, 70], [0.5, 1.15]);
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={1000} s={0.95}>
        <ColonCorte infla={lin(f, [0, 70], [0.2, 0.8])}>
          <path d={`M540,${1000 + 150 * g} Q500,${1200 + 60 * g} 620,1330`} fill="none" stroke="#fff" strokeWidth={6} />
          <g transform={`translate(540,1000) scale(${g})`}>
            <ellipse rx={150} ry={170} fill="#c8e05a" stroke={INK} strokeWidth={SW} />
            <path d="M-12,166 L12,166 L0,190 Z" fill="#c8e05a" stroke={INK} strokeWidth={4} />
            <ellipse cx={-60} cy={-80} rx={34} ry={22} fill="#fff" opacity={0.6} transform="rotate(-30,-60,-80)" />
            <Ojitos y={-10} sep={36} r={20} tipo="feliz" piel="#c8e05a" /><Boquita y={36} tipo="grande" w={20} />
          </g>
          {/* mano que no lo suelta */}
          <g transform="translate(640,1340)"><circle r={42} fill={REPARTO.tono.piel} stroke={INK} strokeWidth={SW} /><path d="M-30,-10 q30,-20 60,0" fill="none" stroke={INK} strokeWidth={5} /></g>
        </ColonCorte>
      </Cam>
    </Stage>
  );
};

const P14: React.FC = () => { // Ahí estira las paredes,
  const f = useCurrentFrame();
  const inf = ip(f, [0, 40], [0.1, 1]);
  const s = 1.15;
  const y = (wy: number) => 960 + (wy - 1000) * s;
  const L = 210 + inf * 150, k = 1 - 0.42 * inf;
  return (
    <LaminaDoc tono="petroleo">
      <Cam cx={540} cy={1000} s={s}>
        <ColonCorte infla={inf}>
          <Gas x={540} y={1000} s={0.9 + inf * 0.6} c={GASC} />
          {[-1, 1].map((sg) => <path key={sg} d={`M${300},${1000 + sg * 80} l0,${sg * 120} m-26,${-sg * 30} l26,${sg * 30} l26,${-sg * 30}`} fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" opacity={lin(f, [6, 14], [0, 1])} />)}
        </ColonCorte>
      </Cam>
      <Callout x={140} y={y(1000 - L - 40 * k)} tx={220} ty={560} t="Mucosa" o={lin(f, [10, 16], [0, 1])} s={1.05} />
      <Callout x={780} y={y(1000 - L - 115 * k)} tx={700} ty={480} t="Submucosa" o={lin(f, [16, 22], [0, 1])} s={1.05} />
      <Callout x={420} y={y(1000 + L + 190 * k)} tx={480} ty={1480} t="Músculo circular" o={lin(f, [22, 28], [0, 1])} s={1.0} />
      <Callout x={860} y={y(1000 + L + 238 * k)} tx={700} ty={1580} t="Músculo longitudinal" o={lin(f, [28, 34], [0, 1])} s={0.9} />
      <Escala texto="1 cm" o={0} />
    </LaminaDoc>
  );
};

const P15: React.FC = () => { // y por eso sientes inflamación, cólicos y hasta ruidos.
  const f = useCurrentFrame();
  const panza = ip(f, [0, 40], [0, 1.4]);
  const colico = f >= 60 && f < 95;
  const ruido = f >= 95;
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 60, 95, 128], [1060, 1120, 1120, 1020])} s={ip(f, [0, 60, 95, 128], [1.1, 1.3, 1.3, 1.0])}>
        <SalaJuntas>
          <Persona r={MEMO} x={130} y={1130} s={0.72} cabeza={ruido ? { boca: 'o', cejas: 'arriba', mira: [1, 0.3] } : { boca: 'plana', mira: [1, 0] }} mov={susto(f, 100)} />
          <Persona r={BETO} x={960} y={1130} s={0.72} cabeza={ruido ? { boca: 'o', cejas: 'arriba', mira: [-1, 0.3] } : { boca: 'plana', mira: [-1, 0] }} mov={susto(f, 104)} />
          <Persona r={TONO} x={540} y={1060} s={0.95} panza={panza}
            cabeza={colico ? { boca: 'dientes', cejas: 'preocupado', sudor: 1, parpado: 0.3, mira: [0, 0.6] } : ruido ? { boca: 'culpable', cejas: 'preocupado', rubor: 1, mira: [-0.6, 0] } : { boca: 'ondulada', cejas: 'preocupado', mira: [0, 0.8] }}
            {...(colico ? { brazoI: { e: [-170, 230], m: [-60, 330], mano: 'abierta' as const }, brazoD: { e: [170, 230], m: [60, 340], mano: 'abierta' as const } } : pose('encoge', f))} mov={colico ? rebote(f, 1.5, 0.2) : undefined} />
          {colico && <><RayoDolor x={440} y={1360} s={0.7} r={-20} /><RayoDolor x={660} y={1330} s={0.6} r={20} /></>}
          {ruido && <Ondas x={540} y={1360} />}
          {f < 60 && [0, 1].map((sg) => <path key={sg} d={`M${sg ? 700 : 380},1350 l${sg ? 50 : -50},0`} stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.7} />)}
        </SalaJuntas>
      </Cam>
    </Stage>
  );
};

const P16: React.FC = () => { // Y aquí viene lo curioso:
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 53], [1000, 960])} s={ip(f, [0, 53], [1.0, 1.15])}>
        <Consultorio>
          <Persona r={LUPE} x={500} y={1060} s={0.95} cabeza={{ boca: 'grande', cejas: 'picaro', mira: [0.6, -0.4] }} brazoI={{ e: [-230, 200], m: [-200, 380] }} brazoD={{ e: [260, 60], m: [230, -120], mano: 'señala', rot: -10 }} mov={salto(f, 8, 60, 14)} />
          <Lupa x={790} y={820} s={0.9} />
          <g transform={`translate(780,560) scale(${pop(f, 6)})`}>
            {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={Math.cos(i * 0.785) * 100} y1={Math.sin(i * 0.785) * 100} x2={Math.cos(i * 0.785) * 135} y2={Math.sin(i * 0.785) * 135} stroke="#ffd23f" strokeWidth={10} strokeLinecap="round" />)}
            <circle r={72} fill="#ffe66a" {...P} /><rect x={-30} y={62} width={60} height={44} rx={10} fill="#c8ccd8" {...P} strokeWidth={5} />
          </g>
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P17: React.FC = () => { // parte de ese gas atraviesa la pared del intestino,
  const f = useCurrentFrame();
  // escena de pared: luz del colon (arriba), epitelio (medio), capilar (abajo)
  const c = camViaje(f, [[0, 540, 1000, 0.55], [26, 540, 1000, 1.0], [94, 540, 1010, 1.06]]);
  const mol: ['N2' | 'CO2' | 'H2' | 'CH4', number, number][] = [['N2', 260, 0], ['CO2', 520, 10], ['H2', 760, 20], ['CH4', 420, 30], ['CO2', 880, 40]];
  return (
    <LaminaDoc tono="vino">
      <Cam cx={c.cx} cy={c.cy} s={c.s}>
        {/* luz */}
        <rect x={-600} y={-800} width={2300} height={1460} fill="#4a1426" />
        {Array.from({ length: 10 }).map((_, i) => <circle key={i} cx={rnd(i) * 1080} cy={300 + rnd(i + 2) * 320} r={30 + rnd(i + 4) * 40} fill="#7a2a40" opacity={0.6} />)}
        {/* epitelio: células columnares con núcleo y microvellosidades */}
        <rect x={-600} y={660} width={2300} height={260} fill="#ff9ab0" stroke={INK} strokeWidth={5} />
        {Array.from({ length: 22 }).map((_, i) => { const x = -560 + i * 100; return <g key={i}>
          <rect x={x} y={666} width={96} height={250} rx={18} fill={i % 2 ? '#ffb0c2' : '#ffa4b8'} stroke="#b8405a" strokeWidth={3} />
          <ellipse cx={x + 48} cy={830} rx={26} ry={36} fill="#9a4ac8" stroke={INK} strokeWidth={3} />
          {[0, 1, 2, 3, 4].map((k) => <line key={k} x1={x + 14 + k * 17} y1={666} x2={x + 14 + k * 17} y2={640 + Math.sin(f / 6 + k + i) * 4} stroke="#ff9ab0" strokeWidth={6} strokeLinecap="round" />)}
          {i % 5 === 2 && <Carita x={x + 48} y={740} k={0.7} ojos="feliz" boca="sonrisa" piel="#ffa4b8" />}
        </g>; })}
        {/* lámina propia */}
        <rect x={-600} y={920} width={2300} height={200} fill="#ffd6dc" stroke={INK} strokeWidth={4} />
        {/* capilar */}
        <rect x={-600} y={1120} width={2300} height={300} fill="#b81a3a" stroke={INK} strokeWidth={5} />
        <rect x={-600} y={1120} width={2300} height={30} fill="#ff7a98" />
        {Array.from({ length: 12 }).map((_, k) => { const x = ((rnd(k) * 1900 + f * 7) % 1900) - 400; return <GloboRojo key={k} x={x} y={1200 + (k % 3) * 70} s={1.1} r={f * 3 + k * 40} perfil={k % 2 ? 0.5 : 0} cara={k % 4 === 0} />; })}
        {mol.map(([t, x, d], i) => { const p = lin(f, [20 + d, 80 + d], [0, 1]); const y = 460 + p * 800 + Math.sin(f / 5 + i) * 8;
          return <g key={i}>{p > 0.15 && p < 0.9 && <circle cx={x} cy={y} r={60} fill="#fff6a0" opacity={0.25} />}<Molec x={x + Math.sin(p * 6 + i) * 20} y={y} s={0.9} t={t} r={Math.sin(f / 8 + i) * 20} ojos={p > 0.3 && p < 0.7 ? 'susto' : 'feliz'} /></g>; })}
      </Cam>
      <Callout x={160} y={960 + (520 - c.cy) * c.s} tx={230} ty={560} t="Luz del colon" o={lin(f, [26, 32], [0, 1])} s={1.0} />
      <Callout x={860} y={960 + (780 - c.cy) * c.s} tx={720} ty={490} t="Mucosa" o={lin(f, [32, 38], [0, 1])} s={1.0} />
      <Callout x={200} y={960 + (1300 - c.cy) * c.s} tx={300} ty={1500} t="Capilar" o={lin(f, [40, 46], [0, 1])} s={1.0} />
      <Escala texto="50 µm" o={lin(f, [26, 32], [0, 1])} />
    </LaminaDoc>
  );
};

const P18: React.FC = () => { // pasa a la sangre,
  const f = useCurrentFrame();
  const mol: ['N2' | 'CO2' | 'H2' | 'CH4', number][] = [['N2', 0], ['CO2', 1], ['H2', 2], ['CH4', 3]];
  return (
    <LaminaDoc tono="vino">
      <Cam cx={540} cy={1000} s={ip(f, [0, 36], [1.2, 1.0])}>
        <CapilarReal cy={1000} flujo={1.3} leucocito={false} />
        {mol.map(([t, i]) => { const x = ((i * 300 + f * 9) % 1500) - 200; return <Molec key={i} x={x} y={880 + (i % 2) * 220} s={1.1} t={t} r={f * 2 + i * 50} />; })}
      </Cam>
      <Callout x={540} y={1000} tx={680} ty={560} t="Sangre" o={lin(f, [4, 10], [0, 1])} s={1.2} />
    </LaminaDoc>
  );
};

const P19: React.FC = () => { // viaja hasta los pulmones…
  const f = useCurrentFrame();
  const p = lin(f, [4, 52], [0, 1]);
  const c = { cx: 540, cy: ip(f, [0, 54], [1150, 950]), s: 1.0 };
  const sc = (x: number, y: number): [number, number] => [540 + (540 + x * 0.95 - c.cx) * c.s, 960 + (1150 + y * 0.95 - c.cy) * c.s];
  const [a1, b1] = sc(-140, -380), [a2, b2] = sc(-20, -190), [a3, b3] = sc(-200, -80);
  return (
    <LaminaDoc tono="noche">
      <Cam cx={c.cx} cy={c.cy} s={c.s}>
        <Silueta x={540} y={1150} s={0.95} ruta="pulmon" p={p} brilla={p > 0.85 ? 'pulmon' : null} />
      </Cam>
      <Callout x={a3} y={b3} tx={400} ty={1240} t="Hígado" o={lin(f, [14, 20], [0, 1])} s={1.0} />
      <Callout x={a2} y={b2} tx={820} ty={1040} t="Corazón" o={lin(f, [26, 32], [0, 1])} s={1.0} />
      <Callout x={a1} y={b1} tx={480} ty={560} t="Pulmones" o={lin(f, [38, 44], [0, 1])} s={1.1} />
    </LaminaDoc>
  );
};

const P20: React.FC = () => { // y sale cuando respiras.
  const f = useCurrentFrame();
  if (f < 32) {
    const sale = lin(f, [4, 30], [0, 1]);
    return (
      <LaminaDoc tono="petroleo">
        <Cam cx={540} cy={1000} s={ip(f, [0, 32], [0.9, 1.1])}>
          {/* alvéolos como racimo con capilares */}
          {[[540, 1000, 260], [300, 820, 170], [790, 820, 170], [300, 1200, 170], [790, 1190, 170]].map(([x, y, r], i) => <g key={i}>
            <circle cx={x} cy={y} r={r} fill="#ffc0d0" stroke={INK} strokeWidth={6} />
            <circle cx={x} cy={y} r={r - 26} fill="#ffe4ec" />
            <path d={`M${x - r},${y} Q${x},${y - r * 1.2} ${x + r},${y}`} fill="none" stroke="#d8203a" strokeWidth={12} opacity={0.8} />
            <path d={`M${x - r * 0.8},${y + r * 0.5} Q${x},${y + r * 1.1} ${x + r * 0.8},${y + r * 0.5}`} fill="none" stroke="#4a6ad8" strokeWidth={12} opacity={0.8} />
            {i === 0 && <Carita x={x} y={y + 120} k={1} ojos="feliz" boca="grande" piel="#ffe4ec" />}
          </g>)}
          {(['CO2', 'N2', 'CH4'] as const).map((t, i) => <Molec key={i} x={460 + i * 90} y={1150 - sale * 300 - i * 30} s={0.8} t={t} r={f * 4} />)}
        </Cam>
        <Callout x={540} y={880} tx={720} ty={520} t="Alvéolos" o={lin(f, [4, 10], [0, 1])} s={1.15} />
      </LaminaDoc>
    );
  }
  const g = f - 32;
  const sale = lin(g, [0, 28], [0, 1]);
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={600} cy={960} s={1.5}>
        <SalaJuntas>
          <Persona r={TONO} x={540} y={1080} s={0.95} cabeza={{ boca: 'o', cejas: 'normal', parpado: 0.5, mira: [1, 0] }} {...pose('reposo', g)} />
          <Gas x={620 + sale * 160} y={910 - sale * 60} s={0.12 + sale * 0.25} c={GASC} o={1 - sale * 0.5} cara={false} />
          {[0, 1, 2].map((k) => <path key={k} d={`M${610 + k * 16},${900 + k * 10} q${40 + sale * 60},-10 ${80 + sale * 120},-30`} fill="none" stroke="#fff" strokeWidth={5} opacity={0.5 * (1 - sale)} />)}
        </SalaJuntas>
      </Cam>
    </Stage>
  );
};

const P21: React.FC = () => { // Muy discreto, eso sí.
  const f = useCurrentFrame();
  const x = ip(f, [0, 50], [560, 1150]);
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={560} cy={1010} s={1.1}>
        <SalaJuntas>
          <Persona r={BETO} x={140} y={1130} s={0.72} cabeza={{ boca: 'plana', cejas: 'normal', mira: [1, 0] }} {...pose('cruzados', f)} />
          <Persona r={TONO} x={560} y={1070} s={0.95} cabeza={f > 26 ? { boca: 'sonrisa', cejas: 'picaro', ojoGuino: true, mira: [0, 0] } : { boca: 'plana', cejas: 'normal', mira: [1, -0.3] }} {...pose(f > 26 ? 'pulgar' : 'reposo', f)} />
          {/* nubecita espía de puntitas con lentes oscuros */}
          <g transform={`translate(${x},${820 + Math.abs(Math.sin(f / 3)) * -14})`}>
            <Gas x={0} y={0} s={0.45} c={GASC} cara={false} />
            <rect x={-30} y={-12} width={26} height={14} rx={6} fill={INK} /><rect x={4} y={-12} width={26} height={14} rx={6} fill={INK} /><line x1={-4} y1={-6} x2={4} y2={-6} stroke={INK} strokeWidth={4} />
            <Boquita y={14} tipo="sonrisa" w={10} />
          </g>
        </SalaJuntas>
      </Cam>
    </Stage>
  );
};

const P22: React.FC = () => { // El resto espera su momento:
  const f = useCurrentFrame();
  const num = f < 30 ? '06' : '07';
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={1020} s={ip(f, [0, 56], [1.1, 1.0])}>
        <TejidoCuerpo tono={0}>
          {/* pantalla de turnos */}
          <g transform="translate(540,620)">
            <rect x={-150} y={-80} width={300} height={160} rx={18} fill="#1a1a22" {...P} />
            <text x={0} y={36} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={100} fill="#ff6a3a">{num}</text>
          </g>
          {/* banca con nubecitas esperando */}
          <rect x={60} y={1260} width={960} height={40} rx={12} fill="#c2703d" {...P} />
          {[140, 940].map((x) => <rect key={x} x={x - 15} y={1300} width={30} height={140} fill="#8a4a2a" {...P} strokeWidth={4} />)}
          {[200, 420, 640, 860].map((x, i) => <g key={i} transform={`translate(${x},${1170 + Math.sin(f / 8 + i) * 4})`}>
            <Gas x={0} y={0} s={0.7} c={['#c8e05a', '#b8d84a', '#d8e870', '#c0d850'][i]} cara={false} />
            <Ojitos y={0} sep={22} r={12} tipo={i === 1 ? 'sueño' : 'normal'} mira={[0, -0.6]} piel={GASC} /><Boquita y={22} tipo={i === 2 ? 'bostezo' : 'plana'} w={12} />
            {i === 3 && <g transform="translate(40,-40)"><rect x={-20} y={-14} width={40} height={28} rx={4} fill="#fff" {...P} strokeWidth={3} /></g>}
          </g>)}
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P23: React.FC = () => { // en el baño
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1000} s={1.05}>
        <Bano>
          <Persona r={TONO_PIJ} x={540} y={1080} s={0.95} cabeza={{ boca: 'sonrisa', cejas: 'arriba', parpado: 0.6, mira: [0, -0.4] }} {...pose('celebra', f)} mov={salto(f, 4, 60, 14)} />
          <Gas x={ip(f, [0, 23], [700, 950])} y={ip(f, [0, 23], [800, 560])} s={0.55} c={GASC} />
        </Bano>
      </Cam>
    </Stage>
  );
};

const P24: React.FC = () => { // o mientras duermes,
  const f = useCurrentFrame();
  const sale = lin(f, [6, 33], [0, 1]);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1000} s={1.05}>
        <Recamara hora={2}>
          <Persona r={TONO_PIJ} x={540} y={1060} s={0.95} cabeza={{ boca: 'bostezo', dormido: true }} inclina={-8} mov={rebote(f, 0.15, 0.2)} />
          <Cobija y={1240} c="#7a4aa8" />
          <Gas x={720 + sale * 200} y={1300 - sale * 500} s={0.3 + sale * 0.3} c={GASC} />
          <Zzz x={640} y={700} s={1} />
        </Recamara>
      </Cam>
    </Stage>
  );
};

const P25: React.FC = () => { // cuando los músculos se relajan.
  const f = useCurrentFrame();
  const rel = lin(f, [6, 40], [0, 1]);
  return (
    <LaminaDoc tono="ambar">
      <Cam cx={540} cy={1060} s={ip(f, [0, 66], [1.1, 1.0])}>
        {/* suelo pélvico como hamaca de músculo */}
        <path d={`M120,820 Q540,${1300 + rel * 60} 960,820`} fill="none" stroke={INK} strokeWidth={96} strokeLinecap="round" />
        <path d={`M120,820 Q540,${1300 + rel * 60} 960,820`} fill="none" stroke="#d84a5a" strokeWidth={82} strokeLinecap="round" />
        {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${170 + i * 55},${860 + Math.sin((i / 13) * Math.PI) * (300 + rel * 40)} l20,-24`} stroke="#a82a3a" strokeWidth={6} strokeLinecap="round" />)}
        {[120, 960].map((x) => <circle key={x} cx={x} cy={820} r={40} fill="#f4ecd8" stroke={INK} strokeWidth={6} />)}
        <Esfinter x={540} y={1060 + rel * 40} s={0.8} cierra={1 - rel} dormido={rel > 0.5} />
        {rel > 0.6 && <Gas x={540 + (f - 40) * 6} y={1260 - (f - 40) * 8} s={0.35} c={GASC} />}
      </Cam>
      <Callout x={260} y={960} tx={320} ty={560} t="Suelo pélvico" o={lin(f, [8, 14], [0, 1])} s={1.05} />
      <Callout x={600} y={1120} tx={780} ty={1560} t="Esfínter" o={lin(f, [18, 24], [0, 1])} s={1.1} />
    </LaminaDoc>
  );
};

const P26: React.FC = () => { // Aguantarlo de vez en cuando no te hace daño.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1000} s={1.0}>
        <Consultorio>
          <CalendarioPared x={260} y={680} s={0.7} />
          {[[200, 640], [300, 720]].map(([x, y], i) => f > 10 + i * 12 && <g key={i} transform={`translate(${x},${y}) scale(${pop(f, 10 + i * 12) * 0.6})`}><Gas x={0} y={0} s={0.5} c={GASC} /></g>)}
          <Persona r={RAMIRO} x={620} y={1080} s={0.95} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-0.4, 0] }} {...pose('pulgar', f)} mov={rebote(f, 0.4, 0.3)} />
        </Consultorio>
      </Cam>
      {f > 40 && <Palomita x={860} y={640} s={pop(f, 40) * 1.4} />}
    </Stage>
  );
};

const P27: React.FC = () => { // Pero hacerlo siempre puede darte más hinchazón
  const f = useCurrentFrame();
  const pz = ip(f, [20, 80], [0, 2.2]);
  const boton = f > 70;
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 87], [1000, 1080])} s={ip(f, [0, 87], [0.95, 1.15])}>
        <SalaJuntas>
          <CalendarioPared x={830} y={640} s={0.55} />
          {Array.from({ length: 12 }).map((_, i) => f > i * 2 && <g key={i} transform={`translate(${730 + (i % 4) * 66},${600 + Math.floor(i / 4) * 64})`}><Tache x={0} y={0} s={0.35} /></g>)}
          <Persona r={TONO} x={460} y={1060} s={0.95} panza={pz} cabeza={{ boca: boton ? 'o' : 'ondulada', cejas: 'preocupado', sudor: pz > 1 ? 1 : 0, mira: [0, 0.8] }} {...pose('encoge', f)} mov={boton ? susto(f, 72) : undefined} />
          {boton && <g transform={`translate(${460 + (f - 70) * 18},${1360 - (f - 70) * 22 + (f - 70) * (f - 70) * 0.9}) rotate(${f * 20})`}><circle r={20} fill="#ffd23f" stroke={INK} strokeWidth={5} /><circle cx={-6} r={3} fill={INK} /><circle cx={6} r={3} fill={INK} /></g>}
        </SalaJuntas>
      </Cam>
    </Stage>
  );
};

const P28: React.FC = () => { // y empeorar el estreñimiento,
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={1000} s={1.0}>
        <ColonCorte infla={0.4}>
          {Array.from({ length: 6 }).map((_, i) => { const x = 140 + i * 150 + Math.sin(f / 4 + i) * 4; return <g key={i} transform={`translate(${x},${1000 + (i % 2) * 40 - 20})`}>
            <ellipse rx={70} ry={58} fill="#8a5a3a" stroke={INK} strokeWidth={5} /><ellipse cx={-20} cy={-22} rx={20} ry={10} fill="#fff" opacity={0.3} />
            <Ojitos y={-4} sep={22} r={11} tipo={i % 2 ? 'enojo' : 'sueño'} piel="#8a5a3a" /><Boquita y={22} tipo="plana" w={12} />
          </g>; })}
          {/* conito de alto */}
          <g transform="translate(990,1080)"><path d="M-40,60 L0,-80 L40,60 Z" fill="#ff7a2a" stroke={INK} strokeWidth={5} /><rect x={-28} y={-10} width={56} height={16} fill="#fff" /><rect x={-56} y={56} width={112} height={18} rx={6} fill="#ff7a2a" stroke={INK} strokeWidth={5} /></g>
        </ColonCorte>
      </Cam>
      <Callout x={420} y={1000} tx={480} ty={1560} t="Estreñimiento" o={lin(f, [8, 14], [0, 1])} s={1.15} />
    </Stage>
  );
};

const P29: React.FC = () => { // porque usas los mismos músculos que para aguantarte las ganas de ir al baño.
  const f = useCurrentFrame();
  if (f < 62) {
    return (
      <LaminaDoc tono="ambar">
        <Cam cx={540} cy={1060} s={ip(f, [0, 62], [1.15, 1.0])}>
          <Esfinter x={540} y={1060} s={1.1} cierra={1} />
          <Gas x={ip(f, [0, 20], [-100, 230])} y={850} s={0.8} c={GASC} />
          <g transform={`translate(${ip(f, [10, 30], [1200, 850])},860)`}>
            <ellipse rx={80} ry={66} fill="#8a5a3a" stroke={INK} strokeWidth={5} /><Ojitos y={-6} sep={24} r={12} tipo="enojo" piel="#8a5a3a" /><Boquita y={24} tipo="plana" w={12} />
          </g>
        </Cam>
        <Callout x={540} y={1180} tx={720} ty={1560} t="Esfínter anal" o={lin(f, [6, 12], [0, 1])} s={1.1} />
      </LaminaDoc>
    );
  }
  const g = f - 62;
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1000} s={1.05}>
        <Bano vapor={false}>
          {/* puerta ocupada */}
          <g transform="translate(830,1000)">
            <rect x={-150} y={-420} width={300} height={720} rx={10} fill="#c8a070" {...P} />
            <rect x={-120} y={-390} width={240} height={300} rx={8} fill="none" stroke="#8a6a40" strokeWidth={6} />
            <circle cx={110} cy={0} r={16} fill="#ffd23f" stroke={INK} strokeWidth={4} />
            <circle cx={0} cy={-200} r={30} fill="#e8323c" stroke={INK} strokeWidth={4} />
          </g>
          <Persona r={TONO} x={420} y={1080} s={0.95} cabeza={{ ...panico, mira: [1, 0] }} mov={rebote(g, 1.6, 0.6)}
            brazoI={{ e: [-170, 230], m: [-60, 330], mano: 'puño' }} brazoD={{ e: [170, 230], m: [60, 330], mano: 'puño' }} />
        </Bano>
      </Cam>
    </Stage>
  );
};

const P30: React.FC = () => { // Y ojo: soltar gases entre ocho y veinticinco veces al día es normal.
  const f = useCurrentFrame();
  const n = Math.round(f < 50 ? lin(f, [26, 48], [0, 8]) : lin(f, [56, 80], [8, 25]));
  return (
    <Stage fondo="verdoso">
      {/* rejilla de 25 nubecitas */}
      {Array.from({ length: 25 }).map((_, i) => {
        const x = 220 + (i % 5) * 160, y = 760 + Math.floor(i / 5) * 140;
        const on = i < n;
        return <g key={i} transform={`translate(${x},${y}) scale(${on ? pop(f, i < 8 ? 26 + i * 3 : 56 + (i - 8) * 1.4) * 0.42 : 0.42})`} opacity={on ? 1 : 0.18}>
          <Gas x={0} y={0} s={1} c={i < 8 ? '#9ae05a' : GASC} cara={on} />
        </g>;
      })}
      <Cifra x={540} y={1610} texto={`${n}`} s={0.85} />
      {/* barra de rango normal 8-25 */}
      <g opacity={lin(f, [84, 94], [0, 1])}>
        <rect x={140} y={1440} width={800} height={34} rx={17} fill="#2a2a32" {...P} strokeWidth={4} />
        <rect x={140 + 800 * 8 / 30} y={1440} width={800 * 17 / 30} height={34} rx={17} fill="#7ed957" {...P} strokeWidth={4} />
        <text x={140 + 800 * 8 / 30} y={1428} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={40} fill="#fff" stroke={INK} strokeWidth={6} paintOrder="stroke">8</text>
        <text x={140 + 800 * 25 / 30} y={1428} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={40} fill="#fff" stroke={INK} strokeWidth={6} paintOrder="stroke">25</text>
      </g>
      {f > 100 && <Palomita x={940} y={1610} s={pop(f, 100) * 1.1} />}
      {f < 30 && <g transform={`translate(540,1100) scale(${pop(f, 2) * 1.2})`}><circle r={110} fill="#fff" {...P} /><ellipse rx={70} ry={44} fill="#fff" stroke={INK} strokeWidth={8} /><circle r={30} fill="#3a7a4a" stroke={INK} strokeWidth={5} /><circle r={14} fill={INK} /><circle cx={-8} cy={-8} r={6} fill="#fff" /></g>}
    </Stage>
  );
};

const P31: React.FC = () => { // Si vienen con dolor fuerte, sangre o bajas de peso sin razón, ve al médico.
  const f = useCurrentFrame();
  if (f < 120) {
    return (
      <Stage fondo="calor">
        <Alerta x={300} y={800} s={pop(f, 14) * 1.05}>
          <g transform="translate(0,20)"><ellipse rx={90} ry={80} fill="#f1b38a" stroke={INK} strokeWidth={5} /><RayoDolor x={0} y={0} s={0.8} /></g>
        </Alerta>
        <Alerta x={780} y={800} s={pop(f, 46) * 1.05}>
          <path d="M0,-90 C50,-20 80,20 80,50 A80,80 0 0 1 -80,50 C-80,20 -50,-20 0,-90 Z" fill="#d8203a" stroke={INK} strokeWidth={6} /><ellipse cx={-26} cy={20} rx={16} ry={26} fill="#fff" opacity={0.5} />
        </Alerta>
        <Alerta x={540} y={1260} s={pop(f, 66) * 1.05}>
          <rect x={-100} y={-30} width={200} height={110} rx={20} fill="#c8ccd8" stroke={INK} strokeWidth={5} />
          <circle cx={0} cy={10} r={36} fill="#fff" stroke={INK} strokeWidth={4} /><line x1={0} y1={10} x2={-20} y2={-14} stroke="#e8323c" strokeWidth={6} strokeLinecap="round" />
          <g transform={`translate(0,${-80 + Math.abs(Math.sin(f / 5)) * 16})`}><path d="M0,30 L-30,-4 L-12,-4 L-12,-36 L12,-36 L12,-4 L30,-4 Z" fill="#3f8ae0" stroke={INK} strokeWidth={5} /></g>
        </Alerta>
      </Stage>
    );
  }
  const g = f - 120;
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1000} s={ip(g, [0, 36], [1.0, 1.1])}>
        <Consultorio>
          <Persona r={RAMIRO} x={330} y={1080} s={0.92} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [1, 0] }} {...pose('saluda', g)} />
          <Persona r={TONO} x={790} y={1100} s={0.9} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [-1, 0] }} mov={salto(g, 2, 40, 12)} />
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P32: React.FC = () => { // Así que la próxima vez, busca un lugar discreto… y libera al prisionero. (+ remate)
  const f = useCurrentFrame();
  if (f < 100) {
    const x = ip(f, [0, 90], [180, 560]);
    return (
      <Stage fondo="noche" bokeh={false}>
        <Cam cx={540} cy={1000} s={1.0}>
          <Parque>
            <Persona r={TONO} x={x} y={1080} s={0.9} cabeza={{ boca: 'culpable', cejas: 'picaro', mira: [Math.sin(f / 8), 0] }} mov={rebote(f, 0.8, 0.5)}
              brazoI={{ e: [-200, 160], m: [-120, 60], mano: 'abierta', rot: -30 }} brazoD={{ e: [200, 160], m: [120, 60], mano: 'abierta', rot: 30 }} />
            {/* arbusto que lo tapa a medias */}
            {[[700, 1420, 170], [860, 1390, 150], [960, 1440, 130], [600, 1460, 140]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill={i % 2 ? '#3a9a4a' : '#4ab05a'} {...P} />)}
          </Parque>
        </Cam>
      </Stage>
    );
  }
  const g = f - 100;
  const corre = ip(g, [0, 60], [560, 1300]);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(g, [0, 60, 103], [1000, 1000, 930])} s={ip(g, [0, 60, 103], [1.0, 1.0, 1.35])}>
        <Parque>
          <Persona r={TONO} x={460} y={1080} s={0.9} cabeza={g > 60 ? { boca: 'sonrisa', cejas: 'picaro', ojoGuino: true, mira: [0, 0] } : { boca: 'grande', cejas: 'arriba', mira: [1, -0.3] }}
            {...pose(g > 60 ? 'pulgar' : 'saluda', g)} mov={g > 60 ? undefined : salto(g, 4, 80, 16)} />
          {[[700, 1420, 170], [860, 1390, 150], [960, 1440, 130], [600, 1460, 140]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill={i % 2 ? '#3a9a4a' : '#4ab05a'} {...P} />)}
          {/* reja que salta */}
          <g transform="translate(1000,1240)">{Array.from({ length: 5 }).map((_, i) => <rect key={i} x={-120 + i * 60} y={-200} width={20} height={260} fill="#6a6a78" stroke={INK} strokeWidth={4} />)}<rect x={-140} y={-180} width={300} height={18} fill="#6a6a78" stroke={INK} strokeWidth={4} /></g>
          <Preso x={corre} y={1100 - Math.abs(Math.sin(g / 5)) * 80 - lin(g, [30, 50], [0, 260])} s={0.75} corre ojos="feliz" bola={[-180, 140 + Math.sin(g / 3) * 20]} />
        </Parque>
      </Cam>
      {g < 12 && <Impacto x={560} y={1060} t={g / 12} r={160} c="#ffd23f" />}
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [56, P2, 'destello'], [99, P3, 'barrido'], [185, P4, 'iris'], [224, P5, 'barrido'], [261, P6, 'empuje'], [288, P7, 'barrido'],
  [325, P8, 'zoom'], [417, P9, 'destello'], [472, P10, 'zoom'], [538, P11, 'fundido'], [576, P12, 'iris'], [665, P13, 'barrido'], [747, P14, 'zoom'],
  [801, P15, 'barrido'], [929, P16, 'destello'], [982, P17, 'zoom'], [1076, P18, 'empuje'], [1112, P19, 'fundido'], [1166, P20, 'zoom'],
  [1227, P21, 'barrido'], [1282, P22, 'iris'], [1338, P23, 'barrido'], [1361, P24, 'fundido'], [1394, P25, 'zoom'], [1460, P26, 'destello'],
  [1539, P27, 'barrido'], [1626, P28, 'zoom'], [1680, P29, 'iris'], [1815, P30, 'destello'], [1978, P31, 'barrido'], [2134, P32, 'destello'],
];
const CLAVES = ['gas?', 'explotar…', 'respirando.', 'escena:', 'cita,', 'elevador', 'junta,', 'visita.', 'Aprietas,', 'atrapado.', 'va?', 'grueso,', 'globo', 'paredes,', 'inflamación,', 'ruidos.', 'curioso:',
  'atraviesa', 'sangre,', 'pulmones…', 'respiras.', 'discreto,', 'momento:', 'baño', 'duermes,', 'relajan.', 'daño.', 'hinchazón', 'estreñimiento,', 'músculos', 'ocho', 'veinticinco', 'normal.', 'dolor', 'peso', 'médico.', 'discreto…', 'prisionero.'];

export const Componente: React.FC = () => (
  <Realce>
    <Caricatura>
      <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />
    </Caricatura>
  </Realce>
);
