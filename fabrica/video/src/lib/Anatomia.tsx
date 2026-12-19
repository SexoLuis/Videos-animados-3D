/**
 * Anatomía «documental» (pedido del usuario, 19-dic-2026: explicaciones más realistas, más movimiento con zoom de verdad
 * entre escalas y otro estilo de lámina). Piezas:
 *  - <LaminaDoc>: fondo documental oscuro (azul petróleo), partículas desenfocadas en dos profundidades, viñeta y luz.
 *  - <Escala>: regla de escala (cm → mm → µm) abajo a la izquierda.
 *  - camViaje(f, claves): cámara con zoom logarítmico entre fotogramas clave (se siente como «entrar» de verdad).
 *  - <PielReal>: corte de piel realista-cartoon (capa córnea con escamas, queratinocitos poligonales con núcleo, capa basal,
 *    melanocitos con dendritas, papilas con asas capilares y glóbulos que fluyen, colágeno en haces sombreados, fibroblastos,
 *    folículo con glándula sebácea, glándula sudorípara, arteriola y vénula, adipocitos).
 *  - <CapilarReal>: capilar en primer plano con endotelio, glóbulos rojos bicóncavos que fluyen y un glóbulo blanco rodando.
 *  - <CelulaReal>: célula en corte (membrana, núcleo con nucléolo y cromatina, mitocondrias con crestas, retículo, Golgi, vesículas).
 * Todo con contorno fino oscuro, degradados de volumen, brillos y sombras; las caritas son opcionales (prop `caras`).
 * Coordenadas del mundo 1080×1920; usar dentro de <Cam> o con camViaje.
 */
import React, { useId } from 'react';
import { useCurrentFrame } from 'remotion';
import { rnd } from './base';
import { Ojitos, Boquita } from './Cuerpo';

const TINTA = '#2a1420';
type OjosC = 'normal' | 'feliz' | 'susto' | 'cerrados' | 'sueño' | 'enojo';
type BocaC = 'sonrisa' | 'o' | 'bostezo' | 'plana' | 'triste' | 'grande';
/** Carita escalable (ojos + boca) para células y órganos */
export const Carita: React.FC<{ x: number; y: number; k?: number; ojos?: OjosC; boca?: BocaC; piel?: string; mira?: [number, number] }> = ({ x, y, k = 1, ojos = 'feliz', boca = 'sonrisa', piel = '#fff', mira = [0, 0] }) => (
  <g transform={`translate(${x},${y}) scale(${k})`}><Ojitos sep={22} r={14} tipo={ojos} piel={piel} mira={mira} /><Boquita y={24} tipo={boca} w={14} /></g>
);
const uid = (s: string) => s.replace(/[^a-zA-Z0-9]/g, '');
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/** Cámara de viaje: claves [frame, cx, cy, s]; la escala se interpola en espacio logarítmico */
export const camViaje = (f: number, claves: [number, number, number, number][]) => {
  if (f <= claves[0][0]) return { cx: claves[0][1], cy: claves[0][2], s: claves[0][3] };
  for (let i = 0; i < claves.length - 1; i++) {
    const [f0, x0, y0, s0] = claves[i], [f1, x1, y1, s1] = claves[i + 1];
    if (f <= f1) {
      const t = ease((f - f0) / (f1 - f0));
      const s = Math.exp(Math.log(s0) + (Math.log(s1) - Math.log(s0)) * t);
      // el punto de interés se acerca en proporción a la escala recorrida (zoom «hacia» el punto)
      const k = Math.abs(s1 - s0) < 1e-6 ? t : (1 / s0 - 1 / s) / (1 / s0 - 1 / s1);
      return { cx: x0 + (x1 - x0) * k, cy: y0 + (y1 - y0) * k, s };
    }
  }
  const u = claves[claves.length - 1];
  return { cx: u[1], cy: u[2], s: u[3] };
};

/** Fondo documental: degradado profundo, haz de luz, partículas desenfocadas (lejanas y cercanas) y viñeta */
export const LaminaDoc: React.FC<{ tono?: 'petroleo' | 'vino' | 'noche' | 'ambar'; children?: React.ReactNode; particulas?: boolean }> = ({ tono = 'petroleo', children, particulas = true }) => {
  const f = useCurrentFrame();
  const id = 'ld' + uid(useId());
  const C = { petroleo: ['#2ab8c8', '#0a3050', '#9af0ff'], vino: ['#d84a7a', '#3a0a20', '#ffc0d8'], noche: ['#6a5ae8', '#140a40', '#d0c0ff'], ambar: ['#ffa830', '#4a1a04', '#fff0a0'] }[tono];
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
      <defs>
        <radialGradient id={id + 'g'} cx="50%" cy="42%" r="78%"><stop offset="0" stopColor={C[0]} /><stop offset="1" stopColor={C[1]} /></radialGradient>
        <linearGradient id={id + 'h'} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={C[2]} stopOpacity={0.18} /><stop offset="1" stopColor={C[2]} stopOpacity={0} /></linearGradient>
        <filter id={id + 'b1'} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6" /></filter>
        <filter id={id + 'b2'} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="18" /></filter>
        <radialGradient id={id + 'v'} cx="50%" cy="50%" r="72%"><stop offset="0.6" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.6} /></radialGradient>
      </defs>
      <rect width={1080} height={1920} fill={`url(#${id}g)`} />
      <path d="M-200,-100 L700,-100 L1300,1400 L400,1400 Z" fill={`url(#${id}h)`} />
      {particulas && Array.from({ length: 22 }).map((_, i) => {
        const x = (rnd(i) * 1300 + f * (0.2 + rnd(i + 3) * 0.5)) % 1300 - 100, y = (rnd(i + 7) * 2100 - f * (0.3 + rnd(i + 5) * 0.4) + 2100) % 2100 - 100;
        return <circle key={i} cx={x} cy={y} r={4 + rnd(i + 2) * 8} fill={C[2]} opacity={0.18} filter={`url(#${id}b1)`} />;
      })}
      {children}
      {particulas && Array.from({ length: 6 }).map((_, i) => {
        const x = (rnd(i + 40) * 1400 + f * (1 + rnd(i + 43))) % 1400 - 160, y = (rnd(i + 47) * 2200 - f * 1.2 + 2200) % 2200 - 140;
        return <circle key={'c' + i} cx={x} cy={y} r={30 + rnd(i + 42) * 40} fill={C[2]} opacity={0.1} filter={`url(#${id}b2)`} />;
      })}
      <rect width={1080} height={1920} fill={`url(#${id}v)`} />
    </svg>
  );
};

/** Regla de escala abajo a la izquierda (texto = «1 cm», «100 µm»…) */
export const Escala: React.FC<{ texto: string; o?: number }> = ({ texto, o = 1 }) => (
  <g transform="translate(70,1640)" opacity={o}>
    <rect x={-14} y={-44} width={250} height={76} rx={14} fill="#000" opacity={0.35} />
    <line x1={0} y1={0} x2={120} y2={0} stroke="#fff" strokeWidth={6} />
    <line x1={0} y1={-12} x2={0} y2={12} stroke="#fff" strokeWidth={5} /><line x1={120} y1={-12} x2={120} y2={12} stroke="#fff" strokeWidth={5} />
    <text x={136} y={11} fontFamily="Poppins, sans-serif" fontWeight={700} fontSize={32} fill="#fff">{texto}</text>
  </g>
);

/** Glóbulo rojo bicóncavo con sombreado */
export const GloboRojo: React.FC<{ x: number; y: number; s?: number; r?: number; perfil?: number; cara?: boolean; ojos?: OjosC }> = ({ x, y, s = 1, r = 0, perfil = 0, cara = false, ojos = 'feliz' }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s},${s * (1 - 0.55 * perfil)})`}>
    <ellipse rx={40} ry={40} fill="#c8202e" stroke={TINTA} strokeWidth={3} />
    <ellipse rx={34} ry={34} fill="#e8404a" />
    <ellipse rx={18} ry={18} fill="#a8101e" />
    <ellipse cx={-6} cy={-6} rx={12} ry={12} fill="#c01828" />
    <path d="M-28,-14 Q-20,-30 0,-32" fill="none" stroke="#ff9aa0" strokeWidth={5} strokeLinecap="round" opacity={0.8} />
    {cara && <g transform={`rotate(${-r})`}><Carita x={0} y={-4} k={0.62} ojos={ojos} boca="sonrisa" piel="#e8404a" /></g>}
  </g>
);

/** Corte de piel realista-cartoon. S = superficie (y). Animación interna: glóbulos, escamas, fibras. */
export const PielReal: React.FC<{ S?: number; caras?: boolean; flujo?: number; resalta?: 'capilar' | 'melanocito' | 'sebacea' | 'sudoripara' | 'colageno' | 'grasa' | null }> = ({ S = 600, caras = true, flujo = 1, resalta = null }) => {
  const f = useCurrentFrame();
  const id = 'pr' + uid(useId());
  const J = (x: number) => S + 250 + 44 * Math.sin(x / 75) + 10 * Math.sin(x / 23);   // unión dermoepidérmica
  const xs = Array.from({ length: 53 }).map((_, i) => -400 + i * 36);
  const union = xs.map((x, i) => `${i ? 'L' : 'M'}${x},${J(x).toFixed(1)}`).join(' ');
  const papilas = [-280, 190, 660, 1130].map((x0) => x0 + 75 * Math.PI * 1.5 - 75 * Math.PI); // crestas (J mínimo)
  const brillo = (k: string) => (resalta === k ? 1 : 0);
  // celdas de la epidermis (hexagonal con jitter)
  const celdas: [number, number, number][] = [];
  for (let r = 0; r < 8; r++) for (let c = 0; c < 34; c++) {
    const x = -380 + c * 56 + (r % 2) * 28 + (rnd(r * 50 + c) - 0.5) * 10, y = S + 52 + r * 40 + (rnd(r * 70 + c) - 0.5) * 8;
    if (y < J(x) - 30) celdas.push([x, y, r]);
  }
  const hex = (cx: number, cy: number, rr: number, seed: number) => Array.from({ length: 6 }).map((_, k) => { const a = (k / 6) * Math.PI * 2 + 0.5; const q = rr * (0.92 + rnd(seed + k) * 0.16); return `${k ? 'L' : 'M'}${(cx + Math.cos(a) * q * 1.18).toFixed(1)},${(cy + Math.sin(a) * q * 0.78).toFixed(1)}`; }).join(' ') + ' Z';
  const adipos: [number, number][] = [];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 10; c++) adipos.push([-360 + c * 190 + (r % 2) * 95 + (rnd(r * 20 + c) - 0.5) * 30, S + 1090 + r * 150 + (rnd(r * 30 + c) - 0.5) * 20]);
  const haces = Array.from({ length: 11 }).map((_, i) => ({ y: S + 470 + i * 52, fase: rnd(i) * 6, a: 16 + rnd(i + 3) * 14 }));
  return (
    <g>
      <defs>
        <linearGradient id={id + 'kc'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd8b8" /><stop offset="1" stopColor="#ffb088" /></linearGradient>
        <radialGradient id={id + 'cel'} cx="40%" cy="35%" r="70%"><stop offset="0" stopColor="#fff0e0" /><stop offset="1" stopColor="#ffb890" /></radialGradient>
        <radialGradient id={id + 'nuc'} cx="35%" cy="30%" r="70%"><stop offset="0" stopColor="#ff7aa8" /><stop offset="1" stopColor="#b0306a" /></radialGradient>
        <linearGradient id={id + 'pap'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffb8c8" /><stop offset="1" stopColor="#ff98b0" /></linearGradient>
        <linearGradient id={id + 'ret'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff8aa8" /><stop offset="1" stopColor="#e8608a" /></linearGradient>
        <linearGradient id={id + 'col'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fffaf0" /><stop offset="0.5" stopColor="#fff0d0" /><stop offset="1" stopColor="#ffc8a8" /></linearGradient>
        <radialGradient id={id + 'adi'} cx="38%" cy="32%" r="75%"><stop offset="0" stopColor="#fffbe0" /><stop offset="0.7" stopColor="#ffe860" /><stop offset="1" stopColor="#ffc020" /></radialGradient>
        <linearGradient id={id + 'vas'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff8a8a" /><stop offset="0.5" stopColor="#ff2a3a" /><stop offset="1" stopColor="#b8001a" /></linearGradient>
        <linearGradient id={id + 'ven'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8ab8ff" /><stop offset="0.5" stopColor="#3a6aff" /><stop offset="1" stopColor="#1a3ab8" /></linearGradient>
        <filter id={id + 'sh'} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur in="SourceAlpha" stdDeviation="10" /><feOffset dx="0" dy="14" /><feComponentTransfer><feFuncA type="linear" slope="0.45" /></feComponentTransfer><feMerge><feMergeNode /><feMergeNode in="SourceGraphic" /></feMerge></filter>
        <filter id={id + 'gl'} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14" /></filter>
        <clipPath id={id + 'epi'}><path d={`M-400,${S} L1480,${S} L1480,${J(1480)} ` + xs.slice().reverse().map((x) => `L${x},${J(x).toFixed(1)}`).join(' ') + ' Z'} /></clipPath>
        <clipPath id={id + 'der'}><path d={union + ` L1480,${S + 1060} L-400,${S + 1060} Z`} /></clipPath>
      </defs>
      <g filter={`url(#${id}sh)`}>
        {/* ---------- hipodermis: adipocitos ---------- */}
        <rect x={-400} y={S + 1040} width={1880} height={720} fill="#ffb830" />
        <clipPath id={id + 'hip'}><rect x={-400} y={S + 1040} width={1880} height={720} /></clipPath>
        <g clipPath={`url(#${id}hip)`}>
        {adipos.map(([x, y], i) => <g key={i}>
          <path d={hex(x, y, 92, i * 9)} fill={`url(#${id}adi)`} stroke="#d88a10" strokeWidth={4} strokeLinejoin="round" />
          <ellipse cx={x - 26} cy={y - 30} rx={30} ry={14} fill="#fff" opacity={0.55} />
          <path d={`M${x + 58},${y + 26} q14,-16 6,-36`} fill="none" stroke="#8a5a7a" strokeWidth={9} strokeLinecap="round" />
          {caras && <Carita x={x} y={y + 6} k={1.05} ojos={i % 3 === 0 ? 'cerrados' : 'feliz'} boca={i % 4 === 0 ? 'o' : 'sonrisa'} piel="#ffe860" />}
        </g>)}
        </g>
        {resalta === 'grasa' && <rect x={-400} y={S + 1040} width={1880} height={720} fill="#ffd23f" opacity={0.15 + 0.1 * Math.sin(f / 5)} />}
        {/* ---------- dermis reticular ---------- */}
        <path d={union + ` L1480,${S + 1060} L-400,${S + 1060} Z`} fill={`url(#${id}ret)`} />
        <g clipPath={`url(#${id}der)`}>
          {/* papilar */}
          <rect x={-400} y={S + 150} width={1880} height={300} fill={`url(#${id}pap)`} />
          {Array.from({ length: 40 }).map((_, i) => { const x = -380 + rnd(i) * 1840, y = S + 230 + rnd(i + 9) * 200; return <path key={'pf' + i} d={`M${x},${y} q30,${-10 + rnd(i + 2) * 20} 60,0 t60,0`} fill="none" stroke="#fff" strokeWidth={3} opacity={0.45} />; })}
          {/* haces de colágeno */}
          {haces.map((h, i) => { const d = Array.from({ length: 30 }).map((_, k) => { const x = -400 + k * 66; return `${k ? 'L' : 'M'}${x},${(h.y + Math.sin(x / 90 + h.fase + f / 60) * h.a).toFixed(1)}`; }).join(' ');
            return <g key={'h' + i}>
              <path d={d} fill="none" stroke="#c8406a" strokeWidth={40} strokeLinecap="round" opacity={0.9} />
              <path d={d} fill="none" stroke={`url(#${id}col)`} strokeWidth={30} strokeLinecap="round" />
              <path d={d} fill="none" stroke="#c88a9a" strokeWidth={2} strokeDasharray="6 10" transform="translate(0,6)" />
              <path d={d} fill="none" stroke="#fff" strokeWidth={5} opacity={0.5} transform="translate(0,-8)" />
            </g>; })}
          {resalta === 'colageno' && <rect x={-400} y={S + 460} width={1880} height={580} fill="#fff6a0" opacity={0.18 + 0.1 * Math.sin(f / 5)} />}
          {/* fibroblastos */}
          {Array.from({ length: 9 }).map((_, i) => { const x = -300 + i * 200 + rnd(i) * 60, y = S + 520 + rnd(i + 5) * 420; return <g key={'fb' + i} transform={`translate(${x},${y}) rotate(${rnd(i + 8) * 40 - 20})`}><path d="M-60,0 Q-20,-16 0,-14 Q20,-16 60,0 Q20,16 0,14 Q-20,16 -60,0 Z" fill="#c88aff" stroke={TINTA} strokeWidth={3} />{caras ? <Carita x={0} y={-2} k={0.42} ojos="feliz" boca="sonrisa" piel="#c88aff" /> : <ellipse rx={16} ry={8} fill="#6a3058" />}</g>; })}
          {/* asas capilares en las papilas */}
          {papilas.map((px, i) => { const top = J(px) + 46; const d = `M${px - 40},${S + 470} C${px - 46},${S + 330} ${px - 40},${top} ${px},${top} C${px + 40},${top} ${px + 46},${S + 330} ${px + 40},${S + 470}`;
            return <g key={'cap' + i}>
              {resalta === 'capilar' && <path d={d} fill="none" stroke="#ff6a7a" strokeWidth={70} opacity={0.4} filter={`url(#${id}gl)`} />}
              <path d={d} fill="none" stroke={TINTA} strokeWidth={30} strokeLinecap="round" />
              <path d={d} fill="none" stroke={`url(#${id}vas)`} strokeWidth={24} strokeLinecap="round" />
              <path d={d} fill="none" stroke="#ff4a5a" strokeWidth={10} strokeDasharray="10 18" strokeDashoffset={-f * 4 * flujo} strokeLinecap="round" />
              <path d={d} fill="none" stroke="#fff" strokeWidth={3} opacity={0.5} transform="translate(-4,-3)" />
              {caras && <Carita x={px} y={S + 380} k={0.55} ojos="feliz" boca="sonrisa" piel="#ff2a3a" />}
            </g>; })}
          {/* arteriola y vénula profundas */}
          {[[S + 1000, 'vas', 1], [S + 1034, 'ven', -1]].map(([y, g, dir], i) => { const d = `M-400,${y} C100,${(y as number) - 40} 500,${(y as number) + 40} 900,${y} S1300,${(y as number) - 30} 1480,${y}`;
            return <g key={'v' + i}><path d={d} fill="none" stroke={TINTA} strokeWidth={36} /><path d={d} fill="none" stroke={`url(#${id}${g})`} strokeWidth={28} /><path d={d} fill="none" stroke="#fff" strokeWidth={4} opacity={0.4} strokeDasharray="30 40" strokeDashoffset={-f * 5 * (dir as number) * flujo} /></g>; })}
          {/* glándula sudorípara */}
          <g>
            {resalta === 'sudoripara' && <circle cx={200} cy={S + 860} r={130} fill="#6ec8ff" opacity={0.4} filter={`url(#${id}gl)`} />}
            {(() => { const d = Array.from({ length: 70 }).map((_, k) => { const t = (k / 69) * 11; return `${k ? 'L' : 'M'}${(200 + 70 * Math.sin(t * 2.1) * Math.cos(t * 0.5)).toFixed(1)},${(S + 860 + 52 * Math.cos(t * 1.7)).toFixed(1)}`; }).join(' ');
              const ducto = `M200,${S + 800} C230,${S + 700} 170,${S + 560} 210,${S + 420} S180,${S + 260} 200,${S + 150}`;
              return <g>
                <path d={ducto} fill="none" stroke={TINTA} strokeWidth={22} /><path d={ducto} fill="none" stroke="#9af0ff" strokeWidth={16} /><path d={ducto} fill="none" stroke="#20b8e0" strokeWidth={5} />
                <path d={d} fill="none" stroke={TINTA} strokeWidth={30} strokeLinejoin="round" /><path d={d} fill="none" stroke="#7ae8ff" strokeWidth={22} strokeLinejoin="round" /><path d={d} fill="none" stroke="#10a0d0" strokeWidth={6} strokeLinejoin="round" />
                {caras && <g><circle cx={200} cy={S + 860} r={38} fill="#7ae8ff" stroke={TINTA} strokeWidth={3} /><Carita x={200} y={S + 856} k={0.9} ojos="feliz" boca="o" piel="#7ae8ff" /></g>}
              </g>; })()}
          </g>
          {/* folículo con glándula sebácea */}
          <g>
            <path d={`M770,${S + 60} L762,${S + 880} Q820,${S + 980} 878,${S + 880} L870,${S + 60}`} fill="#ffc0a8" stroke={TINTA} strokeWidth={5} />
            <path d={`M790,${S + 60} L786,${S + 870} M850,${S + 60} L854,${S + 870}`} stroke="#c89080" strokeWidth={4} />
            <ellipse cx={820} cy={S + 900} rx={70} ry={64} fill="#ff8a7a" stroke={TINTA} strokeWidth={5} />
            <ellipse cx={820} cy={S + 920} rx={30} ry={28} fill="#f0b0b8" stroke={TINTA} strokeWidth={3} />
            {resalta === 'sebacea' && <circle cx={950} cy={S + 380} r={140} fill="#ffe060" opacity={0.45} filter={`url(#${id}gl)`} />}
            {[[930, S + 340, 60], [980, S + 410, 50], [910, S + 440, 44]].map(([x, y, r], i) => <g key={'sb' + i}>
              <circle cx={x} cy={y} r={r} fill="#fff6a0" stroke={TINTA} strokeWidth={4} />
              {Array.from({ length: 7 }).map((_, k) => <circle key={k} cx={x + Math.cos(k) * r * 0.5} cy={y + Math.sin(k * 1.3) * r * 0.5} r={r * 0.22} fill="#ffe040" stroke="#e8b000" strokeWidth={2} />)}
              <circle cx={x - r * 0.35} cy={y - r * 0.35} r={r * 0.18} fill="#fff" opacity={0.7} />
              {caras && i === 0 && <g><circle cx={x} cy={y + 4} r={r * 0.62} fill="#fff6a0" /><Carita x={x} y={y + 2} k={1.1} ojos="feliz" boca="grande" piel="#fff6a0" /></g>}
            </g>)}
          </g>
        </g>
        {/* ---------- epidermis ---------- */}
        <g clipPath={`url(#${id}epi)`}>
          <rect x={-400} y={S} width={1880} height={400} fill={`url(#${id}kc)`} />
          {celdas.map(([x, y, r], i) => <g key={i}>
            <path d={hex(x, y, 26, i * 7)} fill={`url(#${id}cel)`} stroke="#e07a5a" strokeWidth={2.5} strokeLinejoin="round" />
            {caras && r >= 2 && i % 6 === 2 ? <Carita x={x + 2} y={y - 2} k={0.5} ojos={i % 12 === 2 ? 'feliz' : 'normal'} boca="sonrisa" piel="#fff0e0" /> : <ellipse cx={x + 2} cy={y + 1} rx={r < 2 ? 5 : 9} ry={r < 2 ? 3 : 7} fill={`url(#${id}nuc)`} opacity={0.85} />}
            {r < 2 && Array.from({ length: 3 }).map((_, k) => <circle key={k} cx={x - 12 + k * 10} cy={y - 8 + (k % 2) * 12} r={2.5} fill="#5a2a3a" />)}
          </g>)}
          {/* capa basal: células cilíndricas sobre la unión */}
          {xs.map((x, i) => { const y = J(x) - 18; const a = Math.atan2(J(x + 1) - J(x - 1), 2); return <g key={'b' + i} transform={`translate(${x},${y}) rotate(${(a * 180) / Math.PI})`}><rect x={-15} y={-24} width={30} height={40} rx={10} fill="#ff9a78" stroke="#d0603a" strokeWidth={2.5} /><ellipse cx={0} cy={-2} rx={8} ry={11} fill="#7a3a50" /></g>; })}
          {/* melanocitos con dendritas */}
          {[60, 520, 1000].map((x, i) => { const y = J(x) - 26; const w = Math.sin(f / 12 + i) * 6; return <g key={'m' + i}>
            {resalta === 'melanocito' && <circle cx={x} cy={y} r={70} fill="#ffb040" opacity={0.5} filter={`url(#${id}gl)`} />}
            {[-60, -20, 25, 65].map((dx, k) => <path key={k} d={`M${x},${y} Q${x + dx * 0.5},${y - 40 + w} ${x + dx},${y - 70 - (k % 2) * 20}`} fill="none" stroke="#5a3018" strokeWidth={8} strokeLinecap="round" />)}
            {[-60, -20, 25, 65].map((dx, k) => <circle key={'g' + k} cx={x + dx} cy={y - 70 - (k % 2) * 20} r={6} fill="#3a1a08" />)}
            <ellipse cx={x} cy={y} rx={caras ? 30 : 24} ry={caras ? 26 : 20} fill="#8a4a20" stroke={TINTA} strokeWidth={3} />
            {caras ? <Carita x={x} y={y - 2} k={0.62} ojos="feliz" boca="sonrisa" piel="#8a4a20" /> : <ellipse cx={x} cy={y} rx={10} ry={8} fill="#3a1a10" />}
          </g>; })}
          {/* capa córnea: escamas aplanadas */}
          {Array.from({ length: 34 }).map((_, i) => <g key={'sc' + i}>
            <ellipse cx={-390 + i * 56} cy={S + 14 + (i % 2) * 8} rx={36} ry={8} fill="#fbeee0" stroke="#d0a890" strokeWidth={2} />
            <ellipse cx={-370 + i * 56} cy={S + 30 + (i % 2) * 6} rx={34} ry={7} fill="#f6e2d0" stroke="#d0a890" strokeWidth={2} />
          </g>)}
          <path d={union} fill="none" stroke="#a86070" strokeWidth={6} />
        </g>
        {/* pelo que sale */}
        <path d={`M820,${S + 880} L820,${S} L770,${S - 260}`} fill="none" stroke={TINTA} strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" />
        <path d={`M820,${S + 880} L820,${S} L770,${S - 260}`} fill="none" stroke="#3a2418" strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />
        {Array.from({ length: 10 }).map((_, k) => <path key={k} d={`M812,${S - 20 - k * 24 + (k * 5)} l14,-6`} stroke="#6a4a38" strokeWidth={3} transform={`translate(${-k * 4.8},0)`} />)}
        {/* poro sudoríparo */}
        <ellipse cx={200} cy={S + 4} rx={14} ry={6} fill="#4a2a30" />
        {/* escamas que se desprenden */}
        {[0, 1, 2].map((k) => { const t = ((f / 120 + k / 3) % 1); return <ellipse key={'fl' + k} cx={-60 + k * 420 + t * 80} cy={S - 10 - t * 180} rx={34} ry={7} fill="#fbeee0" stroke="#d0a890" strokeWidth={2} opacity={1 - t} transform={`rotate(${t * 60},${-60 + k * 420 + t * 80},${S - 10 - t * 180})`} />; })}
      </g>
      {/* borde del corte (luz de borde) */}
      <path d={`M-400,${S} L1480,${S}`} stroke="#fff" strokeWidth={4} opacity={0.5} />
    </g>
  );
};

/** Capilar en primer plano (horizontal, centrado en cy): pared con células endoteliales, glóbulos fluyendo y un leucocito rodando */
export const CapilarReal: React.FC<{ cy?: number; flujo?: number; leucocito?: boolean; caras?: boolean }> = ({ cy = 1000, flujo = 1, leucocito = true, caras = true }) => {
  const f = useCurrentFrame();
  const id = 'cr' + uid(useId());
  const R = 300;
  return (
    <g>
      <defs>
        <linearGradient id={id + 'p'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffb0c0" /><stop offset="1" stopColor="#ff7a98" /></linearGradient>
        <linearGradient id={id + 'l'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7a0a28" /><stop offset="0.5" stopColor="#b81a3a" /><stop offset="1" stopColor="#600818" /></linearGradient>
        <radialGradient id={id + 'w'} cx="35%" cy="30%" r="75%"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#c8c8e8" /></radialGradient>
        <filter id={id + 'b'} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8" /></filter>
      </defs>
      {/* tejido alrededor */}
      <rect x={-400} y={cy - R - 600} width={1880} height={600} fill="#ff9ab8" />
      <rect x={-400} y={cy + R} width={1880} height={600} fill="#ff9ab8" />
      {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M-400,${cy - R - 560 + i * 90 + (i > 6 ? R * 2 + 70 : 0)} q140,-30 280,0 t280,0 t280,0 t280,0 t280,0 t280,0 t280,0`} fill="none" stroke="#fff" strokeWidth={8} opacity={0.25} />)}
      {/* pared */}
      <rect x={-400} y={cy - R} width={1880} height={R * 2} fill={`url(#${id}p)`} stroke="#2a1420" strokeWidth={5} />
      {/* luz */}
      <rect x={-400} y={cy - R + 60} width={1880} height={R * 2 - 120} fill={`url(#${id}l)`} />
      {/* células endoteliales (núcleos aplanados) */}
      {Array.from({ length: 9 }).map((_, i) => [-1, 1].map((sd) => <g key={i + '-' + sd}>
        <path d={`M${-380 + i * 220},${cy + sd * (R - 30)} q110,${sd * -14} 220,0`} fill="none" stroke="#b05868" strokeWidth={3} />
        <ellipse cx={-270 + i * 220 + (sd > 0 ? 60 : 0)} cy={cy + sd * (R - 34)} rx={46} ry={12} fill="#7a3058" stroke="#2a1420" strokeWidth={2} />
      </g>))}
      {/* plasma: brillo */}
      <rect x={-400} y={cy - R + 76} width={1880} height={20} fill="#fff" opacity={0.12} />
      {/* glóbulos rojos */}
      {Array.from({ length: 16 }).map((_, k) => { const sp = 6 + rnd(k) * 4; const x = ((rnd(k + 3) * 1700 + f * sp * flujo) % 1700) - 300; const y = cy + (rnd(k + 9) - 0.5) * (R * 1.3); const z = rnd(k + 11);
        return <g key={k} opacity={0.75 + z * 0.25}><GloboRojo x={x} y={y} s={1.4 + z * 0.8} r={f * (2 + rnd(k) * 3) + k * 40} perfil={k % 3 === 0 ? 0 : rnd(k + 5) * 0.8} cara={caras && k % 3 === 0} ojos={k % 2 ? 'feliz' : 'normal'} /></g>; })}
      {/* leucocito rodando por la pared */}
      {leucocito && (() => { const x = ((f * 2.2) % 1700) - 300; return <g transform={`translate(${x},${cy + R - 120}) rotate(${f * 3})`}>
        <circle r={100} fill={`url(#${id}w)`} stroke="#2a1420" strokeWidth={4} />
        {Array.from({ length: 16 }).map((_, i) => <circle key={i} cx={Math.cos(i / 16 * Math.PI * 2) * 100} cy={Math.sin(i / 16 * Math.PI * 2) * 100} r={10} fill="#e8e8f8" stroke="#2a1420" strokeWidth={2} />)}
        <path d="M-40,-20 q20,-30 50,-10 q30,20 0,40 q-30,10 -50,-30 Z" fill="#9a7ad8" stroke="#2a1420" strokeWidth={3} />
      </g>; })()}
      {leucocito && caras && <Carita x={((f * 2.2) % 1700) - 300} y={cy + R - 130} k={1.5} ojos="enojo" boca="grande" piel="#ffffff" />}
      {/* desenfoque cercano */}
      {[0, 1].map((k) => <circle key={'d' + k} cx={((f * 9 + k * 900) % 1800) - 300} cy={cy + (k ? -1 : 1) * 160} r={90} fill="#ff6a7a" opacity={0.35} filter={`url(#${id}b)`} />)}
    </g>
  );
};

/** Célula en corte con organelos (centrada en x,y; radio ~420·s) */
export const CelulaReal: React.FC<{ x: number; y: number; s?: number; abre?: number; caras?: boolean }> = ({ x, y, s = 1, abre = 1, caras = true }) => {
  const f = useCurrentFrame();
  const id = 'cl' + uid(useId());
  const mem = Array.from({ length: 64 }).map((_, k) => { const a = (k / 64) * Math.PI * 2; const r = 420 + 14 * Math.sin(a * 5 + f / 20) + 8 * Math.sin(a * 11); return `${k ? 'L' : 'M'}${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r * 0.82).toFixed(1)}`; }).join(' ') + ' Z';
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <defs>
        <radialGradient id={id + 'c'} cx="40%" cy="35%" r="75%"><stop offset="0" stopColor="#e0f8ff" /><stop offset="1" stopColor="#8ad8f0" /></radialGradient>
        <radialGradient id={id + 'n'} cx="38%" cy="32%" r="70%"><stop offset="0" stopColor="#d0a0ff" /><stop offset="1" stopColor="#8040d8" /></radialGradient>
        <radialGradient id={id + 'm'} cx="40%" cy="30%" r="75%"><stop offset="0" stopColor="#ffc060" /><stop offset="1" stopColor="#ff7a20" /></radialGradient>
        <filter id={id + 's'} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur in="SourceAlpha" stdDeviation="16" /><feOffset dy="24" /><feComponentTransfer><feFuncA type="linear" slope="0.5" /></feComponentTransfer><feMerge><feMergeNode /><feMergeNode in="SourceGraphic" /></feMerge></filter>
      </defs>
      <g filter={`url(#${id}s)`}>
        <path d={mem} fill={`url(#${id}c)`} stroke="#2a1420" strokeWidth={6} />
        <path d={mem} fill="none" stroke="#f8c8d8" strokeWidth={14} transform="scale(0.97)" opacity={0.8} />
        {/* retículo endoplásmico */}
        {Array.from({ length: 5 }).map((_, i) => <path key={'re' + i} d={`M${-60 - i * 26},${-200 + i * 18} q-90,40 -60,120 q30,80 -40,150`} fill="none" stroke="#c87aa8" strokeWidth={12} strokeLinecap="round" opacity={0.8} />)}
        {Array.from({ length: 30 }).map((_, i) => <circle key={'rb' + i} cx={-120 - (i % 5) * 26 + (i % 3) * 8} cy={-170 + Math.floor(i / 5) * 60} r={4} fill="#6a2a5a" />)}
        {/* Golgi */}
        <g transform="translate(150,-160) rotate(-20)">{Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M-90,${i * 20} Q0,${i * 20 - 40} 90,${i * 20}`} fill="none" stroke="#ffd060" strokeWidth={14} strokeLinecap="round" />)}{[0, 1, 2].map((k) => <circle key={k} cx={100 + k * 20} cy={30 + k * 22} r={10} fill="#ffe860" stroke="#2a1420" strokeWidth={2} />)}</g>
        {/* mitocondrias */}
        {[[220, 120, 20], [-240, 180, -30], [40, 250, 10], [-260, -60, 70]].map(([mx, my, r], i) => <g key={'mi' + i} transform={`translate(${mx},${my + Math.sin(f / 20 + i) * 6}) rotate(${r})`}>
          <ellipse rx={80} ry={36} fill={`url(#${id}m)`} stroke="#2a1420" strokeWidth={4} />
          <path d="M-60,0 q10,-24 20,0 t20,0 t20,0 t20,0 t20,0" fill="none" stroke="#8a2a1a" strokeWidth={5} />
          <ellipse cx={-30} cy={-16} rx={20} ry={6} fill="#fff" opacity={0.5} />
          {caras && <g transform={`rotate(${-r})`}><ellipse rx={34} ry={24} fill="#ffc060" /><Carita x={0} y={-4} k={0.8} ojos={i % 2 ? 'feliz' : 'normal'} boca="sonrisa" piel="#ffc060" /></g>}
        </g>)}
        {/* vesículas */}
        {Array.from({ length: 6 }).map((_, i) => <circle key={'v' + i} cx={Math.cos(i + f / 40) * 300} cy={Math.sin(i * 1.7 + f / 50) * 260} r={14} fill="#bfe8ff" stroke="#2a1420" strokeWidth={2} />)}
        {/* núcleo con envoltura, poros, cromatina y nucléolo */}
        <ellipse cx={-10} cy={20} rx={160 * abre} ry={140 * abre} fill={`url(#${id}n)`} stroke="#2a1420" strokeWidth={5} />
        {Array.from({ length: 14 }).map((_, i) => { const a = (i / 14) * Math.PI * 2; return <circle key={'po' + i} cx={-10 + Math.cos(a) * 160 * abre} cy={20 + Math.sin(a) * 140 * abre} r={6} fill="#e8d8ff" stroke="#2a1420" strokeWidth={2} />; })}
        {!caras && Array.from({ length: 8 }).map((_, i) => <path key={'cr' + i} d={`M${-90 + i * 22},${-40 + (i % 3) * 30} q20,20 0,40 q-20,20 0,40`} fill="none" stroke="#3a1a6a" strokeWidth={5} opacity={0.6} />)}
        <circle cx={caras ? 70 : 30} cy={caras ? 80 : 40} r={caras ? 28 : 42} fill="#2a1450" stroke="#2a1420" strokeWidth={3} />
        {caras && <Carita x={-20} y={0} k={2} ojos="feliz" boca="grande" piel="#d0a0ff" />}
        <ellipse cx={-60} cy={-50} rx={40} ry={16} fill="#fff" opacity={0.35} />
      </g>
    </g>
  );
};
