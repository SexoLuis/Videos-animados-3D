/**
 * ¿Por qué tu flujo cambia durante el mes? (2026-12-01) — 44,3 s + remate
 * Protagonista: Sofi (en bata de baño y toalla). Secundaria: Dra. Lupe. Hormonas: Estrógeno (rosa, corona) y Progesterona (lila, casco).
 * Tono educativo y apto para redes: nada explícito. El flujo se muestra como gotitas-personaje y objetos de cocina
 * (arena seca, yogur, clara de huevo, miel), el útero como órgano-caricatura con un grifo en el «cuello».
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, mix, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Persona, REPARTO, Rasgos } from '../../lib/Reparto';
import type { CabezaProps } from '../../lib/Barbudo';
import { Ojitos, Boquita } from '../../lib/Cuerpo';
import { Hormona, Cifra } from '../../lib/Utileria';
import tiempos from './tiempos.json';

export const TOTAL = 1384;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const SOFI = REPARTO.pareja, LUPE = REPARTO.doctora;
/** Sofi en bata de baño (el pelo recogido queda bajo la toalla) */
const SOFI_B: Rasgos = { ...SOFI, peinado: 'chongo', ropa: 'albornoz', color: '#f7b8d2', colorS: '#e091b3', color2: '#fde3ee', manga: 'larga' };
const ESTRO = '#ff8ab8', PROGE = '#b28cf0';
type OjosT = 'normal' | 'feliz' | 'susto' | 'cerrados' | 'sueño' | 'enojo';
type BocaT = 'sonrisa' | 'grande' | 'o' | 'plana' | 'triste' | 'bostezo';
type Brazo = { e: [number, number]; m: [number, number]; mano?: 'abierta' | 'puño' | 'señala'; rot?: number };

// ---------- personajes y utilería de este video ----------
/** Toalla enrollada en la cabeza (coordenadas de la cabeza) */
const Turbante: React.FC = () => (
  <g>
    <path d="M-168,-56 C-200,-170 -110,-262 0,-262 C120,-262 200,-176 168,-56 Q0,-176 -168,-56 Z" fill="#fff4f8" {...P} />
    <path d="M-150,-96 C-70,-196 70,-206 150,-120" fill="none" stroke="#e8c8d6" strokeWidth={12} strokeLinecap="round" />
    <path d="M-120,-170 C-40,-238 70,-236 130,-190" fill="none" stroke="#e8c8d6" strokeWidth={12} strokeLinecap="round" />
    <path d="M50,-250 C100,-320 196,-300 188,-236 C176,-196 120,-212 96,-236 Z" fill="#fff4f8" {...P} />
    <path d="M90,-266 C120,-286 160,-280 168,-252" fill="none" stroke="#e8c8d6" strokeWidth={8} strokeLinecap="round" />
  </g>
);

/** Sofi (con toalla en la cabeza si toalla) */
const Sofi: React.FC<{ x: number; y: number; s?: number; cabeza?: CabezaProps; inclina?: number; cabezaDx?: number; cabezaDy?: number; brazoI?: Brazo; brazoD?: Brazo; toalla?: boolean; r?: Rasgos }> = ({ toalla = true, r = SOFI_B, ...p }) => {
  const s = p.s ?? 1;
  return (
    <g>
      <Persona r={r} {...p} />
      {toalla && <g transform={`translate(${p.x},${p.y}) scale(${s}) translate(${p.cabezaDx ?? 0},${-200 + (p.cabezaDy ?? 0)}) rotate(${p.inclina ?? 0},0,160)`}><Turbante /></g>}
    </g>
  );
};

/** Destello de cuatro puntas */
const Brillo: React.FC<{ x: number; y: number; s?: number; seed?: number; c?: string }> = ({ x, y, s = 1, seed = 0, c = '#fff6c0' }) => {
  const f = useCurrentFrame();
  const k = 0.6 + 0.4 * Math.abs(Math.sin(f / 6 + seed));
  return <path transform={`translate(${x},${y}) scale(${s * k}) rotate(${f * 2 + seed * 40})`} d="M0,-40 Q6,-6 40,0 Q6,6 0,40 Q-6,6 -40,0 Q-6,-6 0,-40 Z" fill={c} stroke={INK} strokeWidth={4} />;
};

/** Calendario de pared. ini = desfase del día 1 (así 12-15 caen en la misma fila). dia = posición del círculo que avanza. */
const INI = 3;
const celda = (d: number): [number, number] => { const i = d - 1 + INI; return [-270 + (i % 7) * 90, -150 + Math.floor(i / 7) * 100]; };
const FASE = (d: number) => (d <= 5 ? '#ffb0b0' : d <= 11 ? '#fff1d0' : d <= 15 ? '#bfe8ff' : '#e2d0ff');
const Calendario: React.FC<{ x: number; y: number; s?: number; dia?: number; hasta?: number; brillo?: number[]; ring?: boolean }> = ({ x, y, s = 1, dia = 1, hasta = 0, brillo = [], ring = true }) => {
  const f = useCurrentFrame();
  const d0 = Math.max(1, Math.min(28, Math.floor(dia))), d1 = Math.min(28, d0 + 1), k = dia - d0;
  const [ax, ay] = celda(d0), [bx, by] = celda(d1);
  const rx = ay === by ? ax + (bx - ax) * k : (k < 0.5 ? ax : bx), ry = ay === by ? ay : (k < 0.5 ? ay : by);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-330} y={-320} width={660} height={640} rx={26} fill="#f4f1ea" {...P} />
      <rect x={-330} y={-320} width={660} height={110} rx={26} fill="#e85a8a" {...P} />
      {[-200, 200].map((cx) => <rect key={cx} x={cx - 12} y={-350} width={24} height={70} rx={12} fill="#c8ccd8" {...P} strokeWidth={4} />)}
      {[-240, -160, -80, 0, 80, 160, 240].map((cx) => <circle key={cx} cx={cx} cy={-262} r={10} fill="#fff" opacity={0.5} />)}
      {Array.from({ length: 28 }).map((_, i) => {
        const d = i + 1; const [cx, cy] = celda(d);
        const b = brillo.includes(d);
        return (
          <g key={i}>
            {b && <rect x={cx - 46} y={cy - 46} width={92} height={92} rx={16} fill="#ffe27a" opacity={0.6 + 0.3 * Math.sin(f / 4)} />}
            <rect x={cx - 38} y={cy - 40} width={76} height={82} rx={10} fill={d <= hasta ? FASE(d) : '#fff'} stroke={b ? INK : '#d8d0c0'} strokeWidth={b ? 5 : 3} />
            <text x={cx} y={cy + 13} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={36} fill="#5a4a4a">{d}</text>
          </g>
        );
      })}
      {ring && (
        <g transform={`translate(${rx},${ry})`}>
          <circle r={50} fill="none" stroke={INK} strokeWidth={20} />
          <circle r={50} fill="none" stroke="#ff3a7a" strokeWidth={10} />
        </g>
      )}
    </g>
  );
};

/** Gotita-personaje de flujo según textura */
type Tex = 'seco' | 'cremoso' | 'elastico' | 'espeso';
const TEX_C: Record<Tex, string> = { seco: '#e0c08a', cremoso: '#fffaf0', elastico: '#d8f2ff', espeso: '#f2b640' };
const GotaFlujo: React.FC<{ x: number; y: number; s?: number; t: Tex; c?: string; ojos?: OjosT; boca?: BocaT; o?: number; baila?: number; seed?: number; transp?: number; sx?: number }> = ({ x, y, s = 1, t, c, ojos = 'feliz', boca = 'sonrisa', o = 1, baila = 0, seed = 0, transp = 0, sx = 1 }) => {
  const f = useCurrentFrame();
  const col = c ?? TEX_C[t];
  const b = Math.abs(Math.sin(f / 5 + seed)) * 18 * baila;
  const sq = 1 + Math.sin(f / 5 + seed) * 0.06 * baila;
  const d = 'M0,-96 C40,-44 74,-6 74,34 A74,74 0 0 1 -74,34 C-74,-6 -40,-44 0,-96 Z';
  return (
    <g transform={`translate(${x},${y - b}) scale(${s * sq * sx},${s / sq})`} opacity={o}>
      <ellipse cx={0} cy={112} rx={60} ry={12} fill="#000" opacity={0.15} />
      <path d={d} fill={col} fillOpacity={t === 'elastico' ? 0.75 - transp * 0.45 : 1} {...P} />
      {t === 'seco' && <path d="M-40,10 l18,14 l-6,20 M30,-10 l-12,18 l14,16 M0,60 l10,-16" fill="none" stroke="#a8844a" strokeWidth={5} strokeLinecap="round" />}
      {t === 'seco' && [[-30, 40], [36, 30], [10, -30], [-50, 0]].map(([dx, dy], i) => <circle key={i} cx={dx} cy={dy} r={4} fill="#a8844a" />)}
      {t === 'cremoso' && <path d="M-40,40 Q-10,60 30,40 Q50,26 30,14" fill="none" stroke="#e8dcc0" strokeWidth={8} strokeLinecap="round" />}
      {t === 'espeso' && <path d="M-60,40 Q0,70 60,40 L60,60 Q0,96 -60,60 Z" fill={mix(col, '#000', 0.2)} opacity={0.5} />}
      <ellipse cx={-30} cy={-20} rx={14} ry={26} fill="#fff" opacity={t === 'elastico' ? 0.9 : 0.5} transform="rotate(25,-30,-20)" />
      {t === 'elastico' && <circle cx={34} cy={52} r={8} fill="#fff" opacity={0.9} />}
      <Ojitos y={20} sep={26} r={16} tipo={ojos} piel={col} />
      <Boquita y={56} tipo={boca} w={16} />
    </g>
  );
};

/** Grifo con la boca hacia abajo; la boca del chorro queda en (90,74). giro = vuelta de la llave */
const Grifo: React.FC<{ x: number; y: number; s?: number; giro?: number; c?: string }> = ({ x, y, s = 1, giro = 0, c = '#c8ccd8' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-20} y={-60} width={40} height={50} fill={c} {...P} />
    <g transform={`translate(0,-70) rotate(${giro})`}>
      <rect x={-70} y={-14} width={140} height={28} rx={14} fill="#e85a6a" {...P} />
      <circle r={20} fill="#e85a6a" {...P} />
    </g>
    <rect x={-60} y={-20} width={120} height={60} rx={24} fill={c} {...P} />
    <path d="M40,-14 Q120,-14 120,40 L120,74 L62,74 L62,44 Q62,30 40,30 Z" fill={c} {...P} />
    <rect x={56} y={64} width={70} height={20} rx={8} fill={mix(c, '#000', 0.15)} {...P} strokeWidth={4} />
    <ellipse cx={-30} cy={-2} rx={18} ry={8} fill="#fff" opacity={0.6} />
  </g>
);

/** Útero-caricatura (forma de pera) con ojitos; las trompas saludan como bracitos. Cuello abajo en (0,215) */
const Utero: React.FC<{ ojos?: OjosT; boca?: BocaT; saluda?: number }> = ({ ojos = 'feliz', boca = 'sonrisa', saluda = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {[-1, 1].map((sg) => {
        const w = Math.sin(f / 5 + sg) * 30 * saluda;
        const d = `M${sg * 120},-170 C${sg * 200},-250 ${sg * 260},${-150 + w} ${sg * 300},${-210 + w}`;
        return (
          <g key={sg}>
            <path d={d} fill="none" stroke={INK} strokeWidth={34 + SW * 2} strokeLinecap="round" />
            <path d={d} fill="none" stroke="#f7a0b8" strokeWidth={34} strokeLinecap="round" />
            <ellipse cx={sg * 318} cy={-220 + w} rx={42} ry={36} fill="#ffd0dc" {...P} />
            <circle cx={sg * 304} cy={-232 + w} r={8} fill="#fff" opacity={0.7} />
          </g>
        );
      })}
      <path d="M-160,-150 C-160,-250 160,-250 160,-150 C160,-40 80,60 46,130 L46,210 Q0,226 -46,210 L-46,130 C-80,60 -160,-40 -160,-150 Z" fill="#f48aa8" {...P} />
      <path d="M60,-210 C150,-190 160,-60 90,40" fill="none" stroke="#d8607e" strokeWidth={10} strokeLinecap="round" opacity={0.6} />
      <ellipse cx={-80} cy={-180} rx={40} ry={18} fill="#fff" opacity={0.4} transform="rotate(-20,-80,-180)" />
      <Ojitos y={-110} sep={50} r={30} tipo={ojos} piel="#f48aa8" />
      <Boquita y={-40} tipo={boca} w={24} />
      {[-1, 1].map((sg) => <ellipse key={sg} cx={sg * 92} cy={-66} rx={22} ry={14} fill="#ff6a8a" opacity={0.5} />)}
    </g>
  );
};

/** Nadador (espermatozoide caricatura): cabecita con gorro de natación y googles, colita ondulada. Mira hacia +x */
const Nadador: React.FC<{ x: number; y: number; s?: number; rot?: number; gorro?: string; ojos?: OjosT; seed?: number }> = ({ x, y, s = 1, rot = 0, gorro = '#ff5a7a', ojos = 'feliz', seed = 0 }) => {
  const f = useCurrentFrame();
  const cola = Array.from({ length: 10 }).map((_, i) => `${i ? 'L' : 'M'}${-40 - i * 18},${Math.sin(f / 2 + seed + i * 0.8) * (4 + i * 2)}`).join(' ');
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
      <path d={cola} fill="none" stroke={INK} strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" />
      <path d={cola} fill="none" stroke="#f4f1ea" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx={0} cy={0} rx={52} ry={42} fill="#f4f1ea" {...P} />
      <path d="M-50,-6 C-50,-50 50,-56 54,-8 Q0,-24 -50,-6 Z" fill={gorro} {...P} strokeWidth={5} />
      <ellipse cx={-6} cy={-34} rx={14} ry={6} fill="#fff" opacity={0.6} />
      <Ojitos x={14} y={6} sep={16} r={11} tipo={ojos} piel="#f4f1ea" />
      <path d="M8,26 Q20,34 32,26" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
    </g>
  );
};

/** Tazón con yogur cremoso con carita; la cuchara gira */
const Tazon: React.FC<{ x: number; y: number; s?: number; gira?: number; cara?: boolean }> = ({ x, y, s = 1, gira = 1, cara = true }) => {
  const f = useCurrentFrame();
  const a = f * 0.12 * gira;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={0} cy={0} rx={190} ry={50} fill="#fffaf0" {...P} />
      <path d={`M-150,0 Q${-60 + Math.sin(a) * 20},-40 0,-10 Q${60 + Math.cos(a) * 20},20 120,-10`} fill="none" stroke="#e8dcc0" strokeWidth={10} strokeLinecap="round" />
      <path d="M-40,-30 Q0,-80 30,-30" fill="#fffaf0" {...P} strokeWidth={5} />
      <g transform={`translate(${Math.cos(a) * 70},${Math.sin(a) * 18 - 10}) rotate(${20 + Math.sin(a) * 10})`}>
        <rect x={-12} y={-240} width={24} height={220} rx={12} fill="#c8ccd8" {...P} strokeWidth={5} />
        <ellipse cx={0} cy={-10} rx={30} ry={20} fill="#c8ccd8" {...P} strokeWidth={5} />
      </g>
      <path d="M-190,0 Q-180,170 0,180 Q180,170 190,0 Q100,50 0,50 Q-100,50 -190,0 Z" fill="#5ab0e0" {...P} />
      {[-110, -40, 40, 110].map((dx, i) => <circle key={i} cx={dx} cy={110 - Math.abs(dx) * 0.25} r={14} fill="#fff" opacity={0.7} />)}
      <ellipse cx={-120} cy={60} rx={16} ry={40} fill="#fff" opacity={0.3} transform="rotate(30,-120,60)" />
      {cara && <Ojitos y={100} sep={42} r={22} tipo="feliz" piel="#5ab0e0" />}
      {cara && <Boquita y={140} tipo="sonrisa" w={20} />}
    </g>
  );
};

/** Dos dedos que estiran una hebra transparente (clara de huevo). d = mitad de la separación */
const Estira: React.FC<{ x: number; y: number; d: number; s?: number; piel?: string }> = ({ x, y, d, s = 1, piel = SOFI.piel }) => {
  const th = Math.max(14, 40 - d * 0.08), sag = d * 0.12;
  const xl = -d, xr = d;
  const hebra = `M${xl},-34 C${xl + 70},-34 -90,${sag - th} 0,${sag - th} C90,${sag - th} ${xr - 70},-34 ${xr},-34 L${xr},34 C${xr - 70},34 90,${sag + th} 0,${sag + th} C-90,${sag + th} ${xl + 70},34 ${xl},34 Z`;
  const dedo = (sg: number) => (
    <g transform={`translate(${sg * d},0) scale(${sg},1)`}>
      <path d="M-10,-50 L560,-60 L560,60 L-10,50 Q-60,50 -60,0 Q-60,-50 -10,-50 Z" fill={piel} {...P} />
      <path d="M-40,-30 Q-18,-34 -8,-28 L-8,26 Q-18,32 -40,28 Q-50,0 -40,-30 Z" fill="#f2c6b0" stroke={INK} strokeWidth={4} />
      {[120, 150].map((k) => <path key={k} d={`M${k},-30 q-8,30 0,60`} fill="none" stroke={INK} strokeWidth={4} strokeOpacity={0.5} strokeLinecap="round" />)}
    </g>
  );
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d={hebra} fill="#e6f6ff" fillOpacity={0.75} {...P} strokeWidth={5} />
      <path d={`M${xl + 40},-20 C${xl + 90},-20 -80,${sag - th + 8} 0,${sag - th + 8}`} fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.9} />
      {dedo(-1)}{dedo(1)}
    </g>
  );
};

/** Huevo que se rompe (abre 0-1) */
const Huevo: React.FC<{ x: number; y: number; s?: number; abre: number; grieta: number }> = ({ x, y, s = 1, abre, grieta }) => {
  const zig = 'L60,-14 L30,10 L0,-14 L-30,10 L-60,-14';
  const arriba = `M-90,0 C-90,-80 -50,-150 0,-150 C50,-150 90,-80 90,0 ${zig.replace(/L/g, 'L')} Z`;
  const abajo = 'M-90,0 L-60,-14 L-30,10 L0,-14 L30,10 L60,-14 L90,0 C90,90 50,130 0,130 C-50,130 -90,90 -90,0 Z';
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <g transform={`translate(${-abre * 150},${-abre * 70}) rotate(${-abre * 40})`}><path d={arriba} fill="#f6ead2" {...P} /><ellipse cx={-36} cy={-90} rx={16} ry={28} fill="#fff" opacity={0.6} /></g>
      <g transform={`translate(${abre * 150},${-abre * 20}) rotate(${abre * 50})`}><path d={abajo} fill="#f6ead2" {...P} /></g>
      {grieta > 0 && abre < 0.05 && <path d="M-90,0 L-60,-14 L-30,10 L0,-14 L30,10 L60,-14 L90,0" fill="none" stroke={INK} strokeWidth={6} strokeDasharray={`${grieta * 260} 400`} />}
    </g>
  );
};

/** Tazón de vidrio */
const TazonVidrio: React.FC<{ x: number; y: number; s?: number; children?: React.ReactNode }> = ({ x, y, s = 1, children }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={200} ry={44} fill="#9ad0ee" opacity={0.35} {...P} />
    {children}
    <path d="M-200,0 Q-190,180 0,190 Q190,180 200,0 Q100,44 0,44 Q-100,44 -200,0 Z" fill="#cfeeff" fillOpacity={0.45} {...P} />
    <path d="M-160,40 Q-150,130 -80,160" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.7} />
  </g>
);

/** Fondo de cocina (pared de azulejo + barra). Coordenadas absolutas desde x0 */
const Cocina: React.FC<{ x0?: number; barraY?: number }> = ({ x0 = 0, barraY = 1380 }) => (
  <g>
    <rect x={x0 - 400} y={-300} width={1880} height={2600} fill="#2e4c5a" />
    {Array.from({ length: 16 }).map((_, r) => Array.from({ length: 16 }).map((_, c) => (
      <rect key={r + '-' + c} x={x0 - 400 + c * 120 + 6} y={300 + r * 120 + 6} width={108} height={108} rx={10} fill="#386070" opacity={(r + c) % 2 ? 0.9 : 0.6} />
    )))}
    <rect x={x0 + 120} y={720} width={300} height={34} rx={8} fill="#8a5a3a" {...P} />
    {['#ff8a5a', '#ffd23f', '#7ed957'].map((c, i) => <g key={c}><rect x={x0 + 150 + i * 90} y={630} width={64} height={90} rx={14} fill={c} {...P} strokeWidth={5} /><rect x={x0 + 146 + i * 90} y={616} width={72} height={24} rx={6} fill="#c8ccd8" {...P} strokeWidth={4} /></g>)}
    <rect x={x0 - 400} y={barraY} width={1880} height={80} fill="#c8a070" {...P} />
    <rect x={x0 - 400} y={barraY + 80} width={1880} height={1000} fill="#8a5a3a" {...P} />
    {[0, 1, 2, 3].map((k) => <rect key={k} x={x0 - 300 + k * 420} y={barraY + 130} width={360} height={300} rx={14} fill="#7a4e32" {...P} strokeWidth={5} />)}
  </g>
);

/** Tarro de miel (tilt en grados) */
const Miel: React.FC<{ x: number; y: number; s?: number; tilt?: number }> = ({ x, y, s = 1, tilt = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${tilt})`}>
    <path d="M-90,-80 Q-110,0 -90,110 Q0,140 90,110 Q110,0 90,-80 Z" fill="#f2b640" {...P} />
    <rect x={-80} y={-120} width={160} height={50} rx={12} fill="#c87a2a" {...P} />
    <path d="M-60,-20 Q-70,40 -50,90" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.5} />
    <Ojitos y={10} sep={30} r={16} tipo="feliz" piel="#f2b640" />
  </g>
);

/** Puerta-reja (cierra 0-1) con gelatina de miel */
const Reja: React.FC<{ x: number; y: number; cierra: number; gel: number }> = ({ x, y, cierra, gel }) => (
  <g transform={`translate(${x},${y})`}>
    <defs><clipPath id="rejaC"><path d="M-160,220 L-160,-60 Q-160,-220 0,-220 Q160,-220 160,-60 L160,220 Z" /></clipPath></defs>
    <path d="M-200,240 L-200,-60 Q-200,-260 0,-260 Q200,-260 200,-60 L200,240 Z" fill="#8a6a5a" {...P} />
    <path d="M-160,220 L-160,-60 Q-160,-220 0,-220 Q160,-220 160,-60 L160,220 Z" fill="#1c1018" {...P} />
    <g clipPath="url(#rejaC)">
      <rect x={-170} y={220 - gel * 450} width={340} height={gel * 450} fill="#f2b640" opacity={0.75} />
      <path d={`M-170,${220 - gel * 450} Q-80,${200 - gel * 450} 0,${226 - gel * 450} Q80,${246 - gel * 450} 170,${220 - gel * 450}`} fill="none" stroke="#ffe08a" strokeWidth={10} opacity={gel > 0.02 ? 1 : 0} />
      <g transform={`translate(0,${-460 + cierra * 460})`}>
        {[-120, -60, 0, 60, 120].map((bx) => <rect key={bx} x={bx - 12} y={-240} width={24} height={460} rx={8} fill="#9aa0b8" {...P} strokeWidth={5} />)}
        {[-120, 60].map((by) => <rect key={by} x={-170} y={by} width={340} height={22} rx={8} fill="#9aa0b8" {...P} strokeWidth={5} />)}
      </g>
    </g>
  </g>
);

/** Semáforo (luz 0 verde, 1 ámbar, 2 rojo) */
const Semaforo: React.FC<{ x: number; y: number; s?: number; luz: number }> = ({ x, y, s = 1, luz }) => {
  const f = useCurrentFrame();
  const cs = ['#ff4a4a', '#ffc83d', '#5ae06a'];
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-14} y={190} width={28} height={300} fill="#4a4f66" {...P} />
      <rect x={-80} y={-200} width={160} height={400} rx={30} fill="#2a2a3a" {...P} />
      {[0, 1, 2].map((i) => {
        const on = 2 - i === luz && (luz < 2 || Math.floor(f / 8) % 2 === 0);
        return (
          <g key={i}>
            {on && <circle cx={0} cy={-120 + i * 120} r={70} fill={cs[i]} opacity={0.3} />}
            <circle cx={0} cy={-120 + i * 120} r={46} fill={on ? cs[i] : mix(cs[i], '#111', 0.7)} {...P} />
            {on && <circle cx={-14} cy={-134 + i * 120} r={10} fill="#fff" opacity={0.8} />}
          </g>
        );
      })}
    </g>
  );
};

/** Líneas onduladas verdes de olor */
const Olor: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      {[-50, 0, 50].map((dx, i) => {
        const p = ((f * 1.5 + i * 12) % 40) / 40;
        return <path key={i} d={`M${dx},0 q-22,-30 0,-60 q22,-30 0,-60 q-22,-30 0,-60`} fill="none" stroke="#7ed957" strokeWidth={14} strokeLinecap="round" transform={`translate(0,${-p * 30})`} opacity={1 - p * 0.6} />;
      })}
    </g>
  );
};

/** Erizo con ojitos (picazón) */
const Erizo: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, 4, 2);
  return (
    <g transform={`translate(${x + sx},${y + sy}) scale(${s})`}>
      {Array.from({ length: 14 }).map((_, i) => {
        const a = (i / 14) * Math.PI * 2;
        return <path key={i} d={`M${Math.cos(a - 0.2) * 60},${Math.sin(a - 0.2) * 60} L${Math.cos(a) * 110},${Math.sin(a) * 110} L${Math.cos(a + 0.2) * 60},${Math.sin(a + 0.2) * 60} Z`} fill="#ff7ab0" {...P} strokeWidth={4} />;
      })}
      <circle r={70} fill="#ff9ac0" {...P} />
      <Ojitos y={-6} sep={24} r={15} tipo="enojo" piel="#ff9ac0" />
      <Boquita y={30} tipo="triste" w={16} />
    </g>
  );
};

/** Rayo rojo de dolor */
const RayoDolor: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s * (1 + Math.abs(Math.sin(f / 3)) * 0.08)})`}>
      <path d="M20,-110 L-60,10 L-4,10 L-30,110 L60,-20 L6,-20 Z" fill="#ff4a4a" {...P} />
      <Ojitos x={0} y={-10} sep={14} r={10} tipo="enojo" piel="#ff4a4a" />
    </g>
  );
};

/** Burbujas de jabón */
const Burbujas: React.FC<{ n?: number; y0?: number; y1?: number }> = ({ n = 10, y0 = 1700, y1 = 500 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const p = ((f * (0.8 + rnd(i) * 0.6) + rnd(i + 4) * 200) % 200) / 200;
        const x = 80 + rnd(i + 2) * 920 + Math.sin(f / 10 + i) * 20, y = y0 - p * (y0 - y1), r = 22 + rnd(i + 7) * 36;
        return (
          <g key={i} opacity={p < 0.9 ? 1 : (1 - p) * 10}>
            <circle cx={x} cy={y} r={r} fill="#cfeeff" fillOpacity={0.25} stroke="#fff" strokeWidth={4} />
            <path d={`M${x - r * 0.5},${y - r * 0.2} q${r * 0.1},${-r * 0.4} ${r * 0.5},${-r * 0.4}`} fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" />
          </g>
        );
      })}
    </g>
  );
};

/** Nube lila con casco (progesterona en el mapa del clima) */
const NubeHormona: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {[[-70, 10, 60], [0, -24, 74], [70, 10, 60]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill={PROGE} {...P} />)}
    <rect x={-120} y={10} width={240} height={60} rx={30} fill={PROGE} {...P} />
    {[[-70, 10, 54], [0, -24, 68], [70, 10, 54]].map(([cx, cy, r], i) => <circle key={'i' + i} cx={cx} cy={cy} r={r} fill={PROGE} />)}
    <rect x={-114} y={16} width={228} height={48} rx={24} fill={PROGE} />
    <path d="M-60,-60 Q-60,-120 0,-120 Q60,-120 60,-60 Z" fill="#ffd23f" {...P} />
    <rect x={-74} y={-66} width={148} height={16} rx={8} fill="#e0b800" {...P} strokeWidth={4} />
    <Ojitos y={10} sep={28} r={16} tipo="feliz" piel={PROGE} />
    <Boquita y={40} tipo="sonrisa" w={16} />
  </g>
);

/** Sol con rayos (estrógeno con corona en el mapa) */
const SolHormona: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <g transform={`rotate(${f * 1.5})`}>
        {Array.from({ length: 10 }).map((_, i) => <path key={i} d="M-20,-130 L0,-180 L20,-130 Z" fill="#ffd23f" {...P} strokeWidth={4} transform={`rotate(${i * 36})`} />)}
      </g>
      <Hormona x={0} y={0} s={1} c={ESTRO} acc="corona" ojos="feliz" boca="grande" brazos={[-110, 110]} />
    </g>
  );
};

// =============== planos ===============
const P1: React.FC = () => { // Tu flujo cambia de textura cada semana,
  const f = useCurrentFrame();
  const dia = ip(f, [4, 72], [1, 28], (x) => x);
  const [sx, sy] = f < 10 ? shake(f, 14) : [0, 0];
  const gotas: [Tex, number, number][] = [['seco', 3, 210], ['cremoso', 9, 420], ['elastico', 14, 650], ['espeso', 22, 870]];
  return (
    <Stage fondo="ciruela">
      <Cam cx={540 + sx} cy={ip(f, [0, 10, 76], [960, 1020, 1000]) + sy} s={ip(f, [0, 9, 76], [1.6, 1.0, 1.08])}>
        <Calendario x={540} y={880} s={1.1} dia={dia} hasta={dia} />
        {gotas.map(([t, d, x], i) => {
          const t0 = 4 + ((d - 1) / 27) * 68;
          const k = pop(f, t0);
          return k > 0 ? <GotaFlujo key={t} x={x} y={1340} s={0.62 * k} t={t} seed={i} baila={0.5} ojos={t === 'seco' ? 'normal' : 'feliz'} boca={t === 'seco' ? 'plana' : 'sonrisa'} /> : null;
        })}
        <Sofi x={540} y={1720} s={0.56} cabeza={{ boca: 'o', cejas: 'arriba', mira: [0, -1] }} brazoI={{ e: [-250, 90], m: [-190, -130] }} brazoD={{ e: [250, 90], m: [190, -130] }} />
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // y es a propósito.
  const f = useCurrentFrame();
  const guino = f > 20;
  return (
    <Stage fondo="grisMorado">
      <g opacity={0.18}>{Array.from({ length: 12 }).map((_, i) => <path key={i} d="M540,1150 L500,-200 L580,-200 Z" fill="#ffe8f0" transform={`rotate(${i * 30 + f * 0.8},540,1150)`} />)}</g>
      <Cam cx={540} cy={1020} s={ip(f, [0, 45], [1.04, 1.16])}>
        <Sofi x={540} y={1470} s={1.25} cabeza={{ boca: guino ? 'sonrisa' : 'o', cejas: guino ? 'picaro' : 'arriba', ojoGuino: guino, mira: [0, 0] }}
          brazoD={{ e: [270, 160], m: [330, -40], mano: 'puño' }} />
        <Hormona x={ip(f, [2, 14], [-120, 170])} y={760} s={0.6} c={ESTRO} acc="corona" ojos="feliz" boca="grande" brazos={[-110, 110]} baila={0.6} />
        <Hormona x={ip(f, [8, 20], [1200, 910])} y={740} s={0.6} c={PROGE} acc="casco" ojos="feliz" boca="sonrisa" brazos={[-110, 110]} baila={0.6} seed={2} />
        {guino && [[300, 1000], [800, 980], [900, 1200]].map(([x, y], i) => <Brillo key={i} x={x} y={y} s={pop(f, 20 + i * 4)} seed={i} />)}
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // Pero lo curioso es que, a mitad del ciclo,
  const f = useCurrentFrame();
  const dia = ip(f, [0, 55], [2, 14]);
  const [cx14, cy14] = celda(14);
  const wx = 540 + cx14 * 1.15, wy = 1000 + cy14 * 1.15;
  const lupa = pop(f, 50);
  return (
    <Stage fondo="ciruela">
      <Cam cx={ip(f, [45, 80], [540, wx])} cy={ip(f, [45, 80], [1000, wy + 40])} s={ip(f, [45, 80], [1.0, 1.55])}>
        <Calendario x={540} y={1000} s={1.15} dia={dia} hasta={dia} brillo={f > 55 ? [14] : []} />
        {lupa > 0 && (
          <g transform={`translate(${wx + 10},${wy + 10}) scale(${lupa}) rotate(${Math.sin(f / 8) * 6})`}>
            <line x1={80} y1={80} x2={200} y2={200} stroke={INK} strokeWidth={46} strokeLinecap="round" />
            <line x1={80} y1={80} x2={200} y2={200} stroke="#8a5a3a" strokeWidth={30} strokeLinecap="round" />
            <circle r={110} fill="#cfeeff" fillOpacity={0.25} stroke={INK} strokeWidth={22} />
            <circle r={110} fill="none" stroke="#c8ccd8" strokeWidth={10} />
            <path d="M-70,-40 Q-60,-70 -30,-80" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" />
          </g>
        )}
        {f > 55 && [[wx - 130, wy - 120], [wx + 140, wy - 100]].map(([x, y], i) => <Brillo key={i} x={x} y={y} s={0.8 * pop(f, 56 + i * 5)} seed={i} />)}
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // se parece a la clara de huevo.
  const f = useCurrentFrame();
  const grieta = lin(f, [6, 16], [0, 1]);
  const abre = ip(f, [18, 30], [0, 1]);
  const cae = ip(f, [20, 36], [0, 1], (x) => x * x);
  const [sx] = f < 18 ? shake(f, 6) : [0];
  const enTazon = f >= 36;
  return (
    <Stage fondo="ambar">
      <Cam cx={ip(f, [0, 67], [620, 580])} cy={1060} s={ip(f, [0, 67], [1.0, 1.1])}>
        <Huevo x={740 + sx} y={720} s={1.05} abre={abre} grieta={grieta} />
        <TazonVidrio x={740} y={1230} s={1.0}>
          {enTazon && <GotaFlujo x={-40} y={-30} s={1.0} sx={1.5} t="elastico" ojos="feliz" boca="grande" baila={0.4} />}
          {enTazon && <g transform="translate(70,-20)"><circle r={56} fill="#ffc21a" {...P} /><ellipse cx={-18} cy={-20} rx={14} ry={9} fill="#fff" opacity={0.6} /></g>}
        </TazonVidrio>
        {!enTazon && cae > 0 && (
          <g>
            <GotaFlujo x={720} y={740 + cae * 440} s={0.9} t="elastico" ojos="susto" boca="o" />
            <circle cx={790} cy={720 + cae * 460} r={52} fill="#ffc21a" {...P} />
          </g>
        )}
        {enTazon && [[580, 1050], [900, 1080], [740, 960]].map(([x, y], i) => <Brillo key={i} x={x} y={y} s={0.7 * pop(f, 38 + i * 4)} seed={i} />)}
        <Sofi x={290} y={1590} s={1.0} cabeza={{ boca: f > 30 ? 'abierta' : 'o', cejas: 'arriba', mira: [1, -0.4 + cae * 0.6], rubor: 0.5 }}
          brazoI={{ e: [-240, 140], m: [-150, -20] }} brazoD={{ e: [240, 140], m: [150, -20] }} />
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // Ese flujo es moco del cuello del útero,
  const f = useCurrentFrame();
  const cuello = ip(f, [30, 52], [0, 1]);
  return (
    <Stage fondo="ciruela">
      <Cam cx={540} cy={ip(f, [0, 30, 52, 79], [960, 980, 1170, 1120])} s={ip(f, [0, 30, 52, 79], [0.95, 1.0, 1.35, 1.3])}>
        <g transform="translate(540,880) scale(1.1)"><Utero ojos={cuello > 0.5 ? 'normal' : 'feliz'} boca="sonrisa" /></g>
        <Grifo x={450} y={1145} s={0.8} giro={f * 2} c="#f7a0b8" />
        {Array.from({ length: 3 }).map((_, i) => {
          const p = ((f + i * 26) % 78) / 78;
          return <GotaFlujo key={i} x={522} y={1230 + p * 420} s={0.32} t="elastico" ojos="feliz" o={p < 0.9 ? 1 : (1 - p) * 10} />;
        })}
        {cuello > 0.5 && (
          <g opacity={cuello}>
            <circle cx={540} cy={1120} r={130 + Math.sin(f / 4) * 6} fill="none" stroke="#ffe27a" strokeWidth={10} strokeDasharray="30 22" />
          </g>
        )}
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // y lo controlan tus hormonas.
  const f = useCurrentFrame();
  const g1 = ip(f, [6, 40], [0, 220]), g2 = ip(f, [14, 50], [0, -220]);
  const tubo = (d: string) => (
    <g><path d={d} fill="none" stroke={INK} strokeWidth={56 + SW * 2} strokeLinejoin="round" /><path d={d} fill="none" stroke="#9aa0b8" strokeWidth={56} strokeLinejoin="round" /></g>
  );
  const Rueda = ({ x, y, g }: { x: number; y: number; g: number }) => (
    <g transform={`translate(${x},${y}) rotate(${g})`}>
      <circle r={78} fill="none" stroke={INK} strokeWidth={30} /><circle r={78} fill="none" stroke="#e85a6a" strokeWidth={18} />
      {[0, 60, 120].map((a) => <rect key={a} x={-78} y={-8} width={156} height={16} fill="#e85a6a" {...P} strokeWidth={4} transform={`rotate(${a})`} />)}
      <circle r={22} fill="#e85a6a" {...P} />
    </g>
  );
  return (
    <Stage fondo="noche">
      <Cam cx={540} cy={1000} s={ip(f, [0, 63], [1.05, 0.98])}>
        <g transform="translate(0,90)">
        {tubo('M540,720 L540,960')}
        {tubo('M120,960 L960,960')}
        {tubo('M540,960 L540,1180')}
        <g transform="translate(540,600) scale(0.5)"><Utero ojos="feliz" boca="sonrisa" /></g>
        <Rueda x={280} y={960} g={g1} />
        <Rueda x={800} y={960} g={g2} />
        <Grifo x={450} y={1220} s={0.8} giro={f * 3} />
        {Array.from({ length: 2 }).map((_, i) => {
          const p = ((f + i * 30) % 60) / 60;
          return <GotaFlujo key={i} x={522} y={1300 + p * 300} s={0.3} t={i ? 'elastico' : 'cremoso'} o={p < 0.85 ? 1 : (1 - p) * 6} />;
        })}
        <Hormona x={ip(f, [0, 12], [-100, 250])} y={1170} s={0.72} c={ESTRO} acc="corona" ojos="feliz" boca="grande" brazos={[100 + Math.sin(f / 3) * 10, -100]} />
        <Hormona x={ip(f, [6, 18], [1200, 830])} y={1170} s={0.72} c={PROGE} acc="casco" ojos="normal" boca="sonrisa" brazos={[100, -100 + Math.sin(f / 3) * 10]} />
        </g>
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // Después de la regla, suele ser poco y seco.
  const f = useCurrentFrame();
  const puff = (k: number) => { const p = ((f + k * 15) % 45) / 45; return { p, o: 1 - p }; };
  return (
    <Stage colores={['#a8562a', '#2a1208']} bokeh={false}>
      <Cam cx={ip(f, [0, 92], [500, 580])} cy={1050} s={ip(f, [0, 92], [1.05, 1.15])}>
        <g transform={`translate(820,640) rotate(${f})`}>{Array.from({ length: 12 }).map((_, i) => <path key={i} d="M-16,-110 L0,-160 L16,-110 Z" fill="#ffd23f" {...P} strokeWidth={4} transform={`rotate(${i * 30})`} />)}</g>
        <circle cx={820} cy={640} r={100} fill="#ffb02e" {...P} />
        <g transform="translate(820,650)"><Ojitos y={-10} sep={34} r={18} tipo="sueño" piel="#ffb02e" /><Boquita y={34} tipo="o" w={18} /></g>
        <path d="M-400,1150 Q100,980 500,1120 Q900,1250 1480,1060 L1480,2300 L-400,2300 Z" fill="#d8a860" {...P} />
        <path d="M-400,1400 Q300,1280 700,1420 Q1100,1540 1480,1380 L1480,2300 L-400,2300 Z" fill="#e8bc70" {...P} />
        {[[200, 1500], [520, 1560], [820, 1500], [380, 1640], [700, 1660]].map(([x, y], i) => <path key={i} d={`M${x - 60},${y} l30,-10 l20,14 l30,-12 l30,8`} fill="none" stroke="#a8844a" strokeWidth={6} strokeLinecap="round" />)}
        {/* cactus */}
        <g transform="translate(150,1180)">
          <rect x={-40} y={-260} width={80} height={280} rx={40} fill="#5fae3a" {...P} />
          <path d="M-40,-120 L-90,-120 L-90,-190" fill="none" stroke={INK} strokeWidth={50} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M-40,-120 L-90,-120 L-90,-190" fill="none" stroke="#5fae3a" strokeWidth={38} strokeLinecap="round" strokeLinejoin="round" />
          <Ojitos y={-170} sep={16} r={11} tipo="sueño" piel="#5fae3a" />
        </g>
        {/* calendario pequeño clavado: días de regla */}
        <g transform="translate(330,1000) rotate(-6)">
          <rect x={-10} y={0} width={20} height={200} fill="#8a5a3a" {...P} />
          <Calendario x={0} y={-60} s={0.3} dia={ip(f, [0, 60], [1, 5])} hasta={5} />
        </g>
        {/* tubo y grifo seco que tose polvo */}
        <path d="M680,1180 L680,1010" stroke={INK} strokeWidth={56 + SW * 2} /><path d="M680,1180 L680,1010" stroke="#9aa0b8" strokeWidth={56} />
        <Grifo x={680} y={980} s={0.85} giro={Math.sin(f / 4) * 20} />
        {[0, 1, 2].map((k) => { const { p, o } = puff(k); return <circle key={k} cx={760 + p * 40 + k * 10} cy={1060 + p * 60} r={16 + p * 30} fill="#e8d0a0" opacity={o * 0.8} {...P} strokeWidth={3} />; })}
        <GotaFlujo x={770} y={ip(f, [50, 70], [1070, 1300], (x) => x * x)} s={0.42} t="seco" ojos="sueño" boca="triste" o={lin(f, [48, 52], [0, 1])} />
        {/* bola de paja rodando */}
        <g transform={`translate(${ip(f, [0, 92], [-150, 1150], (x) => x)},${1560 - Math.abs(Math.sin(f / 6)) * 40}) rotate(${f * 8})`}>
          <circle r={60} fill="none" stroke="#a8844a" strokeWidth={8} />
          <path d="M-50,-20 Q0,60 50,-20 M-40,30 Q0,-60 40,30 M-20,-55 Q30,0 -10,55" fill="none" stroke="#a8844a" strokeWidth={7} />
        </g>
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // Luego el estrógeno sube, y se vuelve cremoso, como yogur.
  const f = useCurrentFrame();
  const sube = ip(f, [8, 44], [0, 1]);
  const pan = ip(f, [46, 60], [0, 1]);
  const top = 1600 - sube * 560;
  return (
    <Stage fondo="ciruela">
      <Cam cx={540 + pan * 1400} cy={ip(f, [0, 46, 60, 123], [1050, 1000, 1100, 1180])} s={ip(f, [0, 46, 60, 123], [1.0, 1.05, 1.0, 1.25])}>
        {/* podio que sube y termómetro */}
        <rect x={360} y={top} width={360} height={1900 - top} rx={20} fill={ESTRO} {...P} />
        {[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M500,${top + 80 + k * 110} l40,-40 l40,40`} fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.5} />)}
        <Hormona x={540} y={top - 100} s={0.9} c={ESTRO} acc="corona" ojos="feliz" boca="grande" brazos={[-110, 110]} baila={0.4} />
        <g transform="translate(900,1150)">
          <rect x={-40} y={-460} width={80} height={520} rx={40} fill="#f4f1ea" {...P} />
          <rect x={-22} y={40 - sube * 460} width={44} height={sube * 460 + 20} rx={20} fill="#ff4a7a" />
          <circle cx={0} cy={90} r={64} fill="#ff4a7a" {...P} />
          {[0, 1, 2, 3].map((k) => <line key={k} x1={40} x2={66} y1={-380 + k * 110} y2={-380 + k * 110} stroke={INK} strokeWidth={6} />)}
        </g>
        {/* cocina con yogur */}
        <Cocina x0={1400} barraY={1400} />
        <Tazon x={1940} y={1250} s={1.15} gira={pan} />
        <Hormona x={2240} y={1220} s={0.55} c={ESTRO} acc="corona" ojos="feliz" boca="sonrisa" brazos={[20, -110]} baila={0.3} />
        {f > 70 && [[1700, 1060], [2160, 1000], [1900, 960]].map(([x, y], i) => <Brillo key={i} x={x} y={y} s={0.8 * pop(f, 70 + i * 6)} seed={i} />)}
      </Cam>
    </Stage>
  );
};

const P9: React.FC = () => { // Cerca de la ovulación, se pone transparente, resbaloso y elástico,
  const f = useCurrentFrame();
  const transp = ip(f, [58, 72], [0, 1]);
  const tilt = ip(f, [80, 92], [0, -14]) * (f < 104 ? 1 : 0);
  const desliza = ip(f, [82, 102], [0, 1], (x) => x * x);
  const estira = f >= 104;
  const d = ip(f, [104, 128], [50, 320]) + (f > 128 ? Math.sin((f - 128) / 2) * 12 * Math.exp(-(f - 128) / 10) : 0);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 50, 139], [880, 1060, 1080])} s={ip(f, [0, 50, 139], [1.05, 1.0, 1.1])}>
        <Cocina x0={0} barraY={1420} />
        <g opacity={lin(f, [46, 58], [1, 0])}><Calendario x={540} y={ip(f, [40, 58], [840, 700])} s={ip(f, [40, 58], [0.6, 0.3])} dia={ip(f, [0, 30], [10, 14])} hasta={14} brillo={f > 28 ? [14] : []} /></g>
        {f > 28 && f < 58 && <Brillo x={700} y={760} s={pop(f, 28)} />}
        {/* bandeja de vidrio */}
        {!estira && (
          <g transform={`translate(540,1300) rotate(${tilt})`}>
            <rect x={-300} y={-12} width={600} height={24} rx={12} fill="#cfeeff" fillOpacity={0.6} {...P} />
            <g transform={`translate(${desliza * 420},0)`}>
              {/* rayitas detrás para ver la transparencia */}
              <g opacity={transp}>{[-60, 0, 60].map((dx) => <rect key={dx} x={dx - 12} y={-190} width={24} height={170} rx={8} fill="#ff8ab8" />)}</g>
              <GotaFlujo x={0} y={-110} s={1.25} t="elastico" transp={transp} ojos={desliza > 0.1 ? 'susto' : 'feliz'} boca={desliza > 0.1 ? 'o' : 'grande'} baila={desliza > 0 ? 0 : 0.4} />
              {desliza > 0.05 && [0, 1, 2].map((k) => <line key={k} x1={-150 - k * 20} y1={-160 + k * 50} x2={-260 - k * 20} y2={-160 + k * 50} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.7} />)}
            </g>
          </g>
        )}
        {f > 60 && !estira && [[300, 1080], [800, 1060]].map(([x, y], i) => <Brillo key={i} x={x} y={y} s={0.7 * pop(f, 60 + i * 5)} seed={i} />)}
        {estira && <Estira x={540} y={1180} d={d} />}
        {estira && [[540, 1060], [380, 1300], [720, 1300]].map(([x, y], i) => <Brillo key={i} x={x} y={y} s={0.6 * pop(f, 110 + i * 5)} seed={i} />)}
      </Cam>
    </Stage>
  );
};

/** Punto sobre la curva del tobogán */
const TOB = [[60, 560], [1100, 560], [-80, 1380], [1040, 1520]] as const;
const tob = (t: number): [number, number] => {
  const u = 1 - t;
  return [0, 1].map((k) => u * u * u * TOB[0][k] + 3 * u * u * t * TOB[1][k] + 3 * u * t * t * TOB[2][k] + t * t * t * TOB[3][k]) as [number, number];
};
const P10: React.FC = () => { // para ayudar a los espermatozoides a nadar.
  const f = useCurrentFrame();
  const d = `M${TOB[0][0]},${TOB[0][1]} C${TOB[1][0]},${TOB[1][1]} ${TOB[2][0]},${TOB[2][1]} ${TOB[3][0]},${TOB[3][1]}`;
  const gorros = ['#ff5a7a', '#ffd23f', '#6ec8ff', '#7ed957'];
  return (
    <Stage fondo="noche">
      <Cam cx={540} cy={1040} s={ip(f, [0, 74], [1.08, 0.98])}>
        {/* agua de alberca abajo */}
        <path d={`M-400,1560 Q0,${1540 + Math.sin(f / 6) * 14} 540,1560 Q1000,${1580 - Math.sin(f / 6) * 14} 1480,1560 L1480,2300 L-400,2300 Z`} fill="#3f8fd0" {...P} />
        <path d={d} fill="none" stroke={INK} strokeWidth={150} strokeLinecap="round" />
        <path d={d} fill="none" stroke="#bfe8ff" strokeWidth={136} strokeLinecap="round" />
        <path d={d} fill="none" stroke="#e8f8ff" strokeWidth={60} strokeLinecap="round" strokeDasharray="40 80" strokeDashoffset={-f * 8} opacity={0.6} />
        {gorros.map((g, i) => {
          const t = ((f * 0.014 + i * 0.25) % 1);
          const [x, y] = tob(t), [x2, y2] = tob(Math.min(1, t + 0.01));
          const ang = Math.atan2(y2 - y, x2 - x) * 180 / Math.PI;
          return <Nadador key={i} x={x} y={y - 10} s={0.8} rot={ang} gorro={g} seed={i} ojos="feliz" />;
        })}
        <path d={d} fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.6} transform="translate(-30,-40)" />
        {[0, 1, 2].map((k) => { const p = ((f + k * 10) % 30) / 30; return <circle key={k} cx={1000 + (k - 1) * 50 * p} cy={1540 - Math.sin(p * Math.PI) * 120} r={16} fill="#bfe8ff" {...P} strokeWidth={4} opacity={1 - p} />; })}
      </Cam>
    </Stage>
  );
};

const P11: React.FC = () => { // Dura unos tres o cuatro días.
  const f = useCurrentFrame();
  const dias = [12, 13, 14, 15].filter((d, i) => f > 14 + i * 8);
  const dia = ip(f, [10, 44], [12, 15]);
  const k = pop(f, 22);
  return (
    <Stage fondo="ciruela">
      <Cam cx={540} cy={ip(f, [0, 70], [1060, 1100])} s={ip(f, [0, 70], [1.05, 1.15])}>
        <Calendario x={540} y={960} s={1.15} dia={dia} hasta={15} brillo={dias} />
        {k > 0 && <Cifra x={540} y={1560} texto="3-4" s={0.95 * k} />}
        <Hormona x={ip(f, [0, 14], [-150, 150])} y={1480} s={0.55} c={ESTRO} acc="corona" ojos="feliz" boca="grande" brazos={[-110, 20]} baila={0.4} />
        <GotaFlujo x={ip(f, [4, 18], [1250, 930])} y={1490} s={0.6} t="elastico" baila={0.5} />
      </Cam>
    </Stage>
  );
};

const P12: React.FC = () => { // Después, la progesterona lo vuelve espeso otra vez.
  const f = useCurrentFrame();
  const llega = ip(f, [0, 20], [0, 1]);
  const tilt = ip(f, [24, 40], [0, 120]);
  const chorro = lin(f, [38, 46], [0, 1]) * lin(f, [96, 106], [1, 0]);
  const gel = ip(f, [44, 80], [0, 1]);
  const cierra = ip(f, [58, 74], [0, 1], (x) => x * x);
  const choque = f > 76;
  const espeso = ip(f, [55, 80], [0, 1]);
  return (
    <Stage fondo="ambar">
      <Cam cx={540} cy={ip(f, [0, 106], [1080, 1040])} s={ip(f, [0, 106], [1.0, 1.08])}>
        <Reja x={560} y={1200} cierra={cierra} gel={gel} />
        {chorro > 0 && <path d={`M${ip(f, [24, 40], [700, 640])},${820} Q${600 + Math.sin(f / 3) * 10},900 ${560},${960 + chorro * 40}`} fill="none" stroke={INK} strokeWidth={46} strokeLinecap="round" />}
        {chorro > 0 && <path d={`M${ip(f, [24, 40], [700, 640])},${820} Q${600 + Math.sin(f / 3) * 10},900 ${560},${960 + chorro * 40}`} fill="none" stroke="#f2b640" strokeWidth={32} strokeLinecap="round" />}
        <Miel x={ip(f, [0, 20], [1200, 720])} y={720} s={0.7} tilt={-tilt} />
        <Hormona x={900 + (1 - llega) * 400} y={680} s={0.75} c={PROGE} acc="casco" ojos="feliz" boca="sonrisa" brazos={[110, 20]} />
        <GotaFlujo x={860} y={1500} s={0.7} t={espeso > 0.5 ? 'espeso' : 'elastico'} c={mix(TEX_C.elastico, TEX_C.espeso, espeso)} ojos={espeso > 0.5 ? 'feliz' : 'normal'} />
        {[0, 1, 2].map((i) => {
          const x = choque ? ip(f, [76, 92], [330, 260 - i * 20]) - i * 70 : ip(f, [0, 60], [-200, 300]) - i * 110;
          const y = 1300 + i * 110 + (choque ? -Math.sin(lin(f, [76, 92], [0, Math.PI])) * 60 : 0);
          return <Nadador key={i} x={x} y={y} s={0.75} rot={choque ? -15 : 0} gorro={['#ff5a7a', '#ffd23f', '#6ec8ff'][i]} ojos={choque ? 'susto' : 'feliz'} seed={i} />;
        })}
        {choque && f < 92 && <g transform="translate(380,1300)">{Array.from({ length: 6 }).map((_, i) => <line key={i} x1={0} y1={0} x2={Math.cos(i * 1.05) * 60} y2={Math.sin(i * 1.05) * 60} stroke="#fff" strokeWidth={8} strokeLinecap="round" transform={`translate(${Math.cos(i * 1.05) * 30},${Math.sin(i * 1.05) * 30})`} />)}</g>}
      </Cam>
    </Stage>
  );
};

const P13: React.FC = () => { // Eso sí: si huele fuerte, cambia de color o viene con picazón o dolor,
  const f = useCurrentFrame();
  const luz = f < 26 ? 0 : f < 100 ? 1 : 2;
  const olor = pop(f, 28), color = pop(f, 60), pica = pop(f, 104), dolor = pop(f, 124);
  const tapa = f > 30 && f < 62;
  return (
    <Stage fondo="calor">
      <Cam cx={540} cy={ip(f, [0, 142], [1060, 1020])} s={ip(f, [0, 142], [1.0, 1.08])}>
        <Semaforo x={170} y={860} s={0.85} luz={luz} />
        <Sofi x={540} y={1500} s={0.95} cabeza={{ boca: f < 26 ? 'plana' : f < 100 ? 'ondulada' : 'o', cejas: f < 26 ? 'normal' : 'preocupado', sudor: lin(f, [60, 80], [0, 1]), mira: f < 60 ? [1, -0.5] : f < 110 ? [1, 0] : [-1, 0.3] }}
          brazoD={tapa ? { e: [210, 110], m: [50, -160], mano: 'puño' } : undefined} brazoI={f > 104 ? { e: [-250, 120], m: [-140, -10], mano: 'abierta' } : undefined} />
        {olor > 0 && <g transform={`translate(880,760) scale(${olor * 1.4})`}><GotaFlujo x={0} y={40} s={0.5} t="cremoso" c="#e8eec0" ojos="enojo" boca="triste" /><Olor x={0} y={-30} s={0.7} /></g>}
        {color > 0 && <GotaFlujo x={880} y={1060} s={0.85 * color} t="cremoso" c={mix('#fffaf0', '#b8d040', lin(f, [62, 90], [0, 1]))} ojos="susto" boca="o" />}
        {pica > 0 && <Erizo x={880} y={1330} s={0.85 * pica} />}
        {dolor > 0 && <RayoDolor x={190} y={1320} s={0.9 * dolor} />}
      </Cam>
    </Stage>
  );
};

const P14: React.FC = () => { // ve al médico.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 8, 42], [1.3, 1.04, 1.1])}>
        <rect x={-400} y={-300} width={1880} height={1700} fill="#2a5a5a" />
        <rect x={-400} y={1400} width={1880} height={900} fill="#1c3a3a" {...P} />
        {/* cruz de consultorio y diplomas */}
        <g transform="translate(860,640)"><circle r={90} fill="#f4f1ea" {...P} /><path d="M-22,-60 L22,-60 L22,-22 L60,-22 L60,22 L22,22 L22,60 L-22,60 L-22,22 L-60,22 L-60,-22 L-22,-22 Z" fill="#4ccf6a" {...P} strokeWidth={5} /></g>
        {[160, 330].map((x, i) => <g key={x}><rect x={x - 70} y={560 + i * 30} width={140} height={110} rx={6} fill="#c8a060" {...P} /><rect x={x - 54} y={576 + i * 30} width={108} height={78} fill="#fff6e0" />{[0, 1, 2].map((k) => <line key={k} x1={x - 40} x2={x + 40} y1={596 + i * 30 + k * 20} y2={596 + i * 30 + k * 20} stroke="#b8a890" strokeWidth={5} />)}</g>)}
        <Persona r={LUPE} x={440} y={1450} s={1.0} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, 0] }}
          brazoD={{ e: [270, 40], m: [400, -70], mano: 'señala', rot: 70 }} />
        {/* estetoscopio grande colgado */}
        <g transform={`translate(900,1050) rotate(${Math.sin(f / 5) * 5})`} >
          <path d="M-60,-120 Q-90,40 0,90 Q90,40 60,-120" fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" />
          <path d="M-60,-120 Q-90,40 0,90 Q90,40 60,-120" fill="none" stroke="#4a4f66" strokeWidth={12} strokeLinecap="round" />
          <path d="M0,90 L0,170" stroke={INK} strokeWidth={22} /><path d="M0,90 L0,170" stroke="#4a4f66" strokeWidth={12} />
          {[-60, 60].map((x) => <circle key={x} cx={x} cy={-124} r={14} fill="#c8ccd8" {...P} strokeWidth={4} />)}
          <circle cx={0} cy={210} r={50} fill="#c8ccd8" {...P} /><circle cx={0} cy={210} r={30} fill="#e8ecf4" {...P} strokeWidth={4} />
        </g>
        <Brillo x={980} y={1220} s={0.7 * pop(f, 6)} />
      </Cam>
    </Stage>
  );
};

const P15: React.FC = () => { // Tu cuerpo no está sucio:
  const f = useCurrentFrame();
  const no = f < 34 ? Math.sin(f / 2.5) * 22 : 0;
  return (
    <Stage colores={['#3a6aa0', '#0e1a30']}>
      <Cam cx={540} cy={1040} s={ip(f, [0, 51], [1.08, 1.2])}>
        <Burbujas n={12} />
        <Sofi x={540} y={1500} s={1.3} cabezaDx={no} cabeza={{ boca: 'sonrisa', cejas: f < 34 ? 'arriba' : 'normal', mira: [0, 0], rubor: 0.4 }}
          brazoD={{ e: [260, 140], m: [300, -40], mano: 'abierta' }} />
        <g transform={`translate(${880 + Math.sin(f / 4) * 10},1430) rotate(-20)`}>
          <rect x={-70} y={-40} width={140} height={80} rx={26} fill="#ffd0e0" {...P} />
          <ellipse cx={-20} cy={-14} rx={30} ry={10} fill="#fff" opacity={0.6} />
        </g>
        {[[250, 900], [830, 880], [200, 1300]].map(([x, y], i) => <Brillo key={i} x={x} y={y} s={0.8 * pop(f, 4 + i * 6)} seed={i} />)}
      </Cam>
    </Stage>
  );
};

const P16: React.FC = () => { // está mandando el reporte del clima hormonal. (+ remate)
  const f = useCurrentFrame();
  const final = f > 88;
  return (
    <Stage fondo="noche">
      <Cam cx={ip(f, [84, 108], [540, 800])} cy={ip(f, [84, 108], [1020, 1240])} s={ip(f, [0, 84, 108, 129], [1.0, 1.05, 1.65, 1.72])}>
        <rect x={-400} y={1500} width={1880} height={800} fill="#1a1f3a" {...P} />
        {/* pantalla del clima */}
        <rect x={30} y={560} width={680} height={640} rx={26} fill="#2a2a3a" {...P} />
        <rect x={56} y={586} width={628} height={588} rx={14} fill="#3a7ac0" />
        <path d="M110,1100 C80,980 150,860 240,840 C300,700 470,690 540,780 C640,800 670,930 620,1010 C600,1110 420,1130 330,1100 C250,1140 150,1150 110,1100 Z" fill="#6ad07a" {...P} />
        <path d="M200,1000 Q300,960 380,1020 M430,880 Q500,860 560,900" fill="none" stroke="#4aa85a" strokeWidth={8} strokeLinecap="round" />
        <SolHormona x={230} y={ip(f, [0, 20], [1300, 760])} s={0.42} />
        <g transform={`translate(${520 + Math.sin(f / 12) * 20},${ip(f, [6, 26], [1300, 900])})`}><NubeHormona x={0} y={0} s={0.75} /></g>
        {Array.from({ length: 4 }).map((_, i) => { const p = ((f + i * 10) % 40) / 40; return f > 30 ? <GotaFlujo key={i} x={470 + i * 34 + Math.sin(f / 12) * 20} y={980 + p * 120} s={0.16} t="elastico" o={1 - p} /> : null; })}
        <path d={`M300,${960} Q380,920 420,960`} fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.8} strokeDasharray="20 16" strokeDashoffset={-f * 2} />
        <Sofi x={830} y={1500} s={0.88} toalla={false} r={SOFI}
          cabeza={final ? { boca: 'sonrisa', cejas: 'picaro', ojoGuino: f > 100, mira: [0, 0] } : { boca: 'sonrisa', cejas: 'arriba', mira: [-1, -0.3] }}
          brazoI={final ? { e: [-240, 160], m: [-150, 260] } : { e: [-250, 30], m: [-400, -150], mano: 'señala', rot: -60 }}
          brazoD={final ? { e: [260, 120], m: [300, -40], mano: 'puño' } : undefined} />
        {final && [[620, 1120], [1000, 1100]].map(([x, y], i) => <Brillo key={i} x={x} y={y} s={0.6 * pop(f, 100 + i * 6)} seed={i} />)}
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [76, P2, 'destello'], [121, P3, 'barrido'], [207, P4, 'zoom'], [274, P5, 'iris'], [353, P6, 'zoom'], [416, P7, 'barrido'], [508, P8, 'empuje'],
  [631, P9, 'zoom'], [770, P10, 'barrido'], [844, P11, 'iris'], [914, P12, 'fundido'], [1020, P13, 'destello'], [1162, P14, 'barrido'], [1204, P15, 'iris'], [1255, P16, 'destello'],
];
const CLAVES = ['textura', 'propósito', 'huevo', 'útero', 'hormonas', 'seco', 'yogur', 'elástico', 'nadar', 'días', 'espeso', 'huele', 'médico', 'sucio', 'clima'];

export const Componente: React.FC = () => <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />;
