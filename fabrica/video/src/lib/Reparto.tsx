/**
 * Reparto de personajes humanos en el estilo del barbudo (caricatura plana, contorno grueso, ojos grandes, sombreado).
 * <Persona rasgos={REPARTO.doctora} .../> funciona igual que <Barbudo>: (x,y) = hombros; la cabeza queda ~200 px arriba.
 * Las expresiones (boca, cejas, mira, parpado, sudor, dormido…) son las mismas que las del barbudo. Nunca hablan.
 */
import React, { useId, createContext, useContext } from 'react';
import { useCurrentFrame } from 'remotion';
import { INK, SW, Gota } from './base';
import type { CabezaProps } from './Barbudo';

export type Peinado = 'afro' | 'calvo' | 'coleta' | 'gorra' | 'chongo' | 'raya' | 'copete' | 'greñas';
export type Ropa = 'playera' | 'bata' | 'tirantes' | 'sueter' | 'camisa' | 'mandil' | 'albornoz' | 'sudadera' | 'piel' | 'saco' | 'vestido' | 'navideno' | 'chamarra';
export type Extra = 'aretes' | 'aros' | 'perlas' | 'collar' | 'gafete' | 'cordon' | 'pluma' | 'reloj' | 'smartwatch' | 'audifonos' | 'mochila' | 'curita' | 'coderas' | 'cadena' | 'cuchara' | 'hueso' | 'colmillo';
export interface Rasgos {
  nombre: string;
  piel: string; pielS: string; cachete: string;
  peinado: Peinado; pelo: string; peloBrillo: string;
  bigote?: string; barba?: string; lentes?: boolean; pecas?: boolean; arrugas?: boolean; pestañas?: boolean; labios?: string;
  ropa: Ropa; color: string; colorS: string; color2?: string; manga: 'corta' | 'larga' | 'ninguna';
  accesorio?: string; // color de la banda (deportista) o de la gorra (niño)
  iris?: string; // color del iris
  lentesPasta?: string; // lentes cuadrados de pasta gruesa de este color (en vez de los redondos)
  extras?: Extra[]; // accesorios de detalle
  cara?: [number, number]; // radios de la cara
}

export const REPARTO: Record<'doctora' | 'abuelo' | 'deportista' | 'nino' | 'abuela' | 'oficinista' | 'pareja' | 'leo', Rasgos> = {
  doctora: { nombre: 'Dra. Lupe', piel: '#a8673f', pielS: '#8a5030', cachete: '#d0606a', peinado: 'afro', pelo: '#2a1a14', peloBrillo: '#4a3226',
    lentes: true, pestañas: true, labios: '#b8404a', ropa: 'bata', color: '#f4f6f8', colorS: '#d4dae2', color2: '#3fb8a8', manga: 'larga', iris: '#4a2a14', extras: ['aretes', 'gafete', 'pluma'] },
  abuelo: { nombre: 'Don Chema', piel: '#f0c8a0', pielS: '#d8a47c', cachete: '#f08a80', peinado: 'calvo', pelo: '#eeeeee', peloBrillo: '#ffffff',
    bigote: '#f4f4f4', lentes: true, arrugas: true, ropa: 'sueter', color: '#c8a878', colorS: '#a8885a', color2: '#7a9ac8', manga: 'larga', iris: '#4a6a8a', extras: ['coderas', 'cadena'] },
  deportista: { nombre: 'Vale', piel: '#e8b088', pielS: '#cc9068', cachete: '#f07a7a', peinado: 'coleta', pelo: '#6a3a1e', peloBrillo: '#8a5430',
    pestañas: true, ropa: 'tirantes', color: '#4ccf6a', colorS: '#36a852', manga: 'ninguna', accesorio: '#ff5aa0', iris: '#3a7a4a', extras: ['smartwatch', 'audifonos'] },
  nino: { nombre: 'Tito', piel: '#f5c49a', pielS: '#dca27a', cachete: '#f5857f', peinado: 'gorra', pelo: '#3a2416', peloBrillo: '#5a3a26',
    pecas: true, ropa: 'playera', color: '#ffc83d', colorS: '#e0a820', manga: 'corta', accesorio: '#3f7fe0', cara: [158, 160], iris: '#5a3418', extras: ['mochila', 'curita'] },
  abuela: { nombre: 'Doña Rosa', piel: '#c8885a', pielS: '#aa6c42', cachete: '#e0707a', peinado: 'chongo', pelo: '#b8b8c0', peloBrillo: '#dcdce4',
    arrugas: true, labios: '#e05a8a', pestañas: true, ropa: 'mandil', color: '#9a5ab8', colorS: '#7a4098', color2: '#f4ecd8', manga: 'larga', iris: '#3a2414', extras: ['perlas', 'cuchara'] },
  pareja: { nombre: 'Sofi', piel: '#c8885a', pielS: '#aa6c42', cachete: '#e0707a', peinado: 'coleta', pelo: '#1d1416', peloBrillo: '#3e2c30',
    pestañas: true, labios: '#c0506a', ropa: 'playera', color: '#8a7ae0', colorS: '#6a5ac0', manga: 'corta', accesorio: '#f59ac0', iris: '#3a2418', extras: ['aros', 'collar'] },
  oficinista: { nombre: 'El Godín', piel: '#f1b38a', pielS: '#dc9670', cachete: '#f0857f', peinado: 'raya', pelo: '#3a2a1e', peloBrillo: '#5a4434',
    ropa: 'camisa', color: '#cfe4f8', colorS: '#a8c4e0', color2: '#d0404a', manga: 'larga', iris: '#4a3018', extras: ['cordon', 'pluma'] },
  leo: { nombre: 'Leo', piel: '#d9a273', pielS: '#bd8558', cachete: '#e8807a', peinado: 'copete', pelo: '#241a16', peloBrillo: '#4a3a32',
    lentes: true, lentesPasta: '#1d191a', ropa: 'sudadera', color: '#2fb5a6', colorS: '#21948a', color2: '#f4f1ea', manga: 'larga', iris: '#5a3a1a', extras: ['audifonos'] },
};

const CEJAS: Record<string, [number, number, number, number]> = {
  normal: [0, 0, 0, 0], arriba: [-6, 6, -16, -16], enojo: [18, -18, 6, 6], preocupado: [-16, 16, -4, -4], cansado: [8, -8, 8, 8], picaro: [0, 16, -14, 4],
};

const tiene = (r: Rasgos, e: Extra) => !!r.extras?.includes(e);

/** Realce (pedido del usuario, 12-dic-2026): más brillo, sombra y contorno en el reparto. Se activa por video con <Realce>. */
const RealceCtx = createContext(false);
export const Realce: React.FC<{ on?: boolean; children: React.ReactNode }> = ({ on = true, children }) => <RealceCtx.Provider value={on}>{children}</RealceCtx.Provider>;
export const useRealce = () => useContext(RealceCtx);
/** Ceja afilada: gruesa por dentro, fina por fuera. sg = -1 izquierda, 1 derecha */
export const cejaPath = (sg: number, dy: number) =>
  `M${sg * 18},${-102 + dy} Q${sg * 55},${-116 + dy} ${sg * 94},${-96 + dy} Q${sg * 96},${-90 + dy} ${sg * 90},${-89 + dy} Q${sg * 55},${-100 + dy} ${sg * 20},${-84 + dy} Q${sg * 12},${-92 + dy} ${sg * 18},${-102 + dy} Z`;

/** Cabeza de cualquier personaje del reparto, centrada en (0,0) */
export const CabezaPersona: React.FC<CabezaProps & { r: Rasgos }> = ({ r, boca = 'sonrisa', cejas = 'normal', mira = [0, 0], parpado = 0, ojoGuino = false,
  parpadea = true, sudor = 0, rubor = 0, dormido = false, ojeras = 0 }) => {
  const f = useCurrentFrame();
  const uid = 'p' + useId().replace(/[^a-zA-Z0-9]/g, '');
  const realce = useRealce();
  const [rx, ry] = r.cara ?? [146, 166];
  const ph = (f + 41) % 110;
  const bl = parpadea && !dormido && ph < 6 ? Math.abs(ph - 3) / 3 : 1;
  const [ai, ad, hi, hd] = CEJAS[cejas] ?? CEJAS.normal;
  const ch = Math.sin(f * 2.4) > 0 ? 1 : 0;
  const mast = Math.abs(Math.sin(f / 3));
  const sway = Math.sin(f / 9) * 8;
  const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
  const by = 100; // altura de la boca

  const ojo = (x: number, cerrado: boolean) => {
    const ery = 42;
    if (cerrado || bl < 0.15) return <path key={x} d={`M${x - 32},-24 Q${x},-6 ${x + 32},-24`} fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />;
    const ly = -28 - ery + parpado * ery * 1.4;
    return (
      <g key={x}>
        <ellipse cx={x} cy={-28} rx={36} ry={ery * bl} fill="#fff" stroke={INK} strokeWidth={SW} />
        <path d={`M${x - 30},${-28 + ery * bl * 0.55} Q${x},${-28 + ery * bl * 0.95} ${x + 30},${-28 + ery * bl * 0.55}`} fill="none" stroke="#c8d4e4" strokeWidth={5} strokeLinecap="round" />
        <circle cx={x + mira[0] * 13} cy={-28 + mira[1] * 13 * bl} r={19 * Math.min(1, bl + 0.2)} fill={r.iris ?? '#5a3418'} stroke={INK} strokeWidth={3} />
        <circle cx={x + mira[0] * 13} cy={-28 + mira[1] * 13 * bl + 3} r={13 * Math.min(1, bl + 0.2)} fill="#fff" opacity={0.18} />
        <circle cx={x + mira[0] * 13} cy={-28 + mira[1] * 13 * bl} r={10 * Math.min(1, bl + 0.2)} fill={INK} />
        <circle cx={x + mira[0] * 13 - 6} cy={-28 + mira[1] * 13 * bl - 7} r={6} fill="#fff" />
        <circle cx={x + mira[0] * 13 + 7} cy={-28 + mira[1] * 13 * bl + 6} r={2.5} fill="#fff" />
        <path d={`M${x - 36},-30 Q${x},${-28 - ery * bl - 8} ${x + 36},-30`} fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
        {parpado > 0.02 && <path d={`M${x - 40},-28 L${x - 40},${-28 - ery - 4} L${x + 40},${-28 - ery - 4} L${x + 40},-28 L${x + 38},${ly} Q${x},${ly + 8} ${x - 38},${ly} Z`} fill={r.piel} />}
        {parpado > 0.02 && <path d={`M${x - 38},${ly} Q${x},${ly + 8} ${x + 38},${ly}`} fill="none" stroke={INK} strokeWidth={SW} strokeLinecap="round" />}
        {r.pestañas && parpado < 0.3 && [0, 1, 2].map((k) => {
          const sg = x < 0 ? -1 : 1;
          return <line key={k} x1={x + sg * (22 + k * 7)} y1={-28 - ery * bl * (0.92 - k * 0.12)} x2={x + sg * (32 + k * 10)} y2={-28 - ery * bl * (1.14 - k * 0.12)} stroke={INK} strokeWidth={5} strokeLinecap="round" />;
        })}
      </g>
    );
  };

  // ---------- pelo de atrás ----------
  const peloAtras = (() => {
    switch (r.peinado) {
      case 'afro':
        return (
          <g>
            {Array.from({ length: 11 }).map((_, k) => {
              const a = Math.PI * (0.95 + (k / 10) * 1.1);
              return <circle key={k} cx={Math.cos(a) * 170} cy={Math.sin(a) * 160 - 40} r={78} fill={r.pelo} {...P} />;
            })}
            <ellipse cx={0} cy={-60} rx={200} ry={170} fill={r.pelo} />
            {[[-90, -170], [60, -190], [150, -80], [-170, -60]].map(([x, y], k) => <path key={k} d={`M${x},${y} q16,-14 30,0`} fill="none" stroke={r.peloBrillo} strokeWidth={7} strokeLinecap="round" />)}
          </g>
        );
      case 'coleta':
        return (
          <g transform={`rotate(${sway},120,-120)`}>
            <path d="M120,-130 C260,-150 300,40 250,200 C230,250 190,260 180,220 C220,90 200,-40 110,-60 Z" fill={r.pelo} {...P} />
            <path d="M190,-60 C230,20 230,120 210,190" fill="none" stroke={r.peloBrillo} strokeWidth={8} strokeLinecap="round" />
            <rect x={96} y={-150} width={40} height={44} rx={12} fill={r.accesorio} {...P} transform="rotate(20,116,-128)" />
          </g>
        );
      case 'chongo':
        return (
          <g>
            <circle cx={0} cy={-200} r={70} fill={r.pelo} {...P} />
            <path d="M-40,-230 Q0,-260 40,-230" fill="none" stroke={r.peloBrillo} strokeWidth={7} strokeLinecap="round" />
            <rect x={-60} y={-160} width={120} height={20} rx={10} fill="#e05a8a" {...P} strokeWidth={4} />
          </g>
        );
      case 'greñas':
        return (
          <g>
            <path d={`M${-rx - 40},120 L${-rx - 70},40 L${-rx - 40},20 L${-rx - 80},-60 L${-rx - 30},-80 L${-rx - 50},-170 L-60,${-ry - 50} L-20,${-ry - 90} L40,${-ry - 50} L100,${-ry - 80} L120,${-ry - 30} L${rx + 50},-170 L${rx + 30},-80 L${rx + 80},-60 L${rx + 40},20 L${rx + 70},40 L${rx + 40},120 L${rx - 10},60 L${-rx + 10},60 Z`} fill={r.pelo} {...P} />
            {[[-rx - 30, -40], [rx + 20, -60], [-60, -ry - 40], [70, -ry - 30]].map(([x, y], k) => <path key={k} d={`M${x},${y} q14,-24 30,-30`} fill="none" stroke={r.peloBrillo} strokeWidth={7} strokeLinecap="round" />)}
          </g>
        );
      case 'calvo':
        return (
          <g>
            {[-1, 1].map((s) => <path key={s} d={`M${s * 120},-60 C${s * 190},-80 ${s * 200},20 ${s * 160},70 C${s * 150},30 ${s * 130},0 ${s * 120},-60 Z`} fill={r.pelo} {...P} />)}
          </g>
        );
      default:
        return null;
    }
  })();

  // ---------- pelo de enfrente ----------
  const peloFrente = (() => {
    switch (r.peinado) {
      case 'afro':
        return <path d={`M${-rx + 4},-40 Q${-rx + 10},${-ry - 10} 0,${-ry - 14} Q${rx - 10},${-ry - 10} ${rx - 4},-40 Q${rx - 30},-110 60,-118 Q0,-96 -60,-118 Q${-rx + 30},-110 ${-rx + 4},-40 Z`} fill={r.pelo} {...P} />;
      case 'coleta':
        return (
          <g>
            <path d={`M${-rx + 2},-30 Q${-rx},${-ry - 20} 0,${-ry - 18} Q${rx},${-ry - 20} ${rx - 2},-30 Q${rx - 20},-100 40,-118 Q-40,-140 ${-rx + 2},-30 Z`} fill={r.pelo} {...P} />
            <path d={`M${-rx + 6},-96 Q0,-150 ${rx - 6},-96`} fill="none" stroke={INK} strokeWidth={36} strokeLinecap="round" />
            <path d={`M${-rx + 6},-96 Q0,-150 ${rx - 6},-96`} fill="none" stroke={r.accesorio} strokeWidth={26} strokeLinecap="round" />
            <path d="M-80,-150 Q-40,-170 0,-166" fill="none" stroke={r.peloBrillo} strokeWidth={7} strokeLinecap="round" />
          </g>
        );
      case 'gorra':
        return (
          <g>
            <path d={`M${-rx - 6},-60 Q${-rx},${-ry - 60} 0,${-ry - 62} Q${rx},${-ry - 60} ${rx + 6},-60 Z`} fill={r.accesorio} {...P} />
            <path d={`M${-rx - 10},-64 Q0,-96 ${rx + 10},-64 Q${rx + 90},-60 ${rx + 110},-30 Q0,-40 ${-rx - 10},-64 Z`} fill={r.accesorio} {...P} />
            <path d={`M${-rx - 10},-64 Q0,-96 ${rx + 10},-64`} fill="none" stroke="#000" strokeOpacity={0.25} strokeWidth={8} />
            <circle cx={0} cy={-ry - 60} r={14} fill={r.accesorio} {...P} strokeWidth={4} />
            <path d="M-60,-200 Q-10,-224 40,-210" fill="none" stroke="#fff" strokeOpacity={0.35} strokeWidth={10} strokeLinecap="round" />
            {[-120, -90, 110].map((x, k) => <path key={k} d={`M${x},-60 l${k === 2 ? 14 : -14},30 l${k === 2 ? 8 : -8},-26`} fill={r.pelo} {...P} strokeWidth={4} />)}
          </g>
        );
      case 'chongo':
        return <path d={`M${-rx + 2},-30 Q${-rx},${-ry - 10} 0,${-ry - 12} Q${rx},${-ry - 10} ${rx - 2},-30 Q${rx - 30},-120 0,-122 Q${-rx + 30},-120 ${-rx + 2},-30 Z`} fill={r.pelo} {...P} />;
      case 'copete':
        return (
          <g>
            <path d={`M${-rx + 2},-24 Q${-rx - 12},${-ry - 20} -20,${-ry - 30} Q40,${-ry - 70} 100,${-ry - 40} Q${rx + 16},${-ry - 10} ${rx - 2},-30 Q${rx - 24},-96 70,-104 Q90,-130 40,-128 Q20,-104 -10,-112 Q-20,-140 -60,-118 Q${-rx + 30},-110 ${-rx + 2},-24 Z`} fill={r.pelo} {...P} />
            <path d="M-30,-196 Q30,-236 90,-206" fill="none" stroke={r.peloBrillo} strokeWidth={8} strokeLinecap="round" />
            <path d="M-110,-120 Q-90,-170 -40,-186 M110,-110 Q120,-150 90,-180" fill="none" stroke={r.peloBrillo} strokeWidth={6} strokeLinecap="round" />
          </g>
        );
      case 'greñas':
        return (
          <g>
            <path d={`M${-rx + 2},-10 Q${-rx - 10},${-ry - 20} 0,${-ry - 22} Q${rx + 10},${-ry - 20} ${rx - 2},-10 L${rx - 30},-70 L${rx - 60},-50 L${rx - 80},-110 L60,-80 L30,-128 L0,-86 L-40,-126 L-60,-80 L${-rx + 80},-110 L${-rx + 60},-50 L${-rx + 30},-70 Z`} fill={r.pelo} {...P} />
            <path d="M-90,-170 Q-40,-196 20,-188 M40,-180 Q90,-170 110,-140" fill="none" stroke={r.peloBrillo} strokeWidth={7} strokeLinecap="round" />
          </g>
        );
      case 'raya':
        return (
          <g>
            <path d={`M${-rx},-20 Q${-rx - 10},${-ry - 30} -10,${-ry - 34} Q${rx + 10},${-ry - 26} ${rx},-30 Q${rx - 20},-110 -20,-112 L-40,-150 Q${-rx + 20},-120 ${-rx},-20 Z`} fill={r.pelo} {...P} />
            <path d="M-40,-150 Q-20,-180 30,-196" fill="none" stroke={r.peloBrillo} strokeWidth={7} strokeLinecap="round" />
            <path d="M40,-150 Q90,-170 120,-120" fill="none" stroke={r.peloBrillo} strokeWidth={7} strokeLinecap="round" />
          </g>
        );
      default:
        return null;
    }
  })();

  return (
    <g>
      {peloAtras}
      {[-1, 1].map((s) => (
        <g key={s}>
          <circle cx={s * (rx - 2)} cy={4} r={34} fill={r.piel} {...P} />
          <circle cx={s * (rx + 2)} cy={8} r={16} fill={r.pielS} opacity={0.6} />
          <path d={`M${s * (rx - 8)},-12 Q${s * (rx + 14)},4 ${s * (rx - 8)},20`} fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
          {tiene(r, 'aretes') && <circle cx={s * (rx + 2)} cy={44} r={9} fill="#ffd23f" stroke={INK} strokeWidth={3} />}
          {tiene(r, 'aros') && <circle cx={s * (rx + 2)} cy={56} r={18} fill="none" stroke="#ffd23f" strokeWidth={6} />}
          {tiene(r, 'perlas') && <circle cx={s * (rx + 2)} cy={44} r={9} fill="#f8f4ec" stroke={INK} strokeWidth={3} />}
          {tiene(r, 'audifonos') && <g><ellipse cx={s * (rx - 4)} cy={6} rx={14} ry={16} fill="#f4f6f8" stroke={INK} strokeWidth={4} /><rect x={s * (rx - 4) - 5} y={18} width={10} height={34} rx={5} fill="#f4f6f8" stroke={INK} strokeWidth={3} /></g>}
        </g>
      ))}
      <defs><clipPath id={uid}><ellipse cx={0} cy={0} rx={rx} ry={ry} /></clipPath></defs>
      <ellipse cx={0} cy={0} rx={rx} ry={ry} fill={r.piel} />
      <g clipPath={`url(#${uid})`}>
        <ellipse cx={rx + 55} cy={20} rx={120} ry={220} fill={r.pielS} opacity={0.55} />
        <ellipse cx={-55} cy={-108} rx={58} ry={26} fill="#fff" opacity={r.peinado === 'calvo' ? 0.4 : 0.2} />
        <ellipse cx={0} cy={ry + 10} rx={rx + 20} ry={50} fill={r.pielS} opacity={0.5} />
        {realce && <g>
          <path d={`M${rx * 0.34},${-ry - 10} C${rx * 0.72},${-ry * 0.35} ${rx * 0.66},${ry * 0.45} ${rx * 0.12},${ry + 10} L${rx + 20},${ry + 10} L${rx + 20},${-ry - 10} Z`} fill={r.pielS} opacity={0.85} />
          {r.peinado !== 'calvo' && <ellipse cx={0} cy={-ry * 0.62} rx={rx * 1.05} ry={42} fill={r.pielS} opacity={0.5} />}
          <path d={`M${-rx * 0.9},${ry * 0.55} Q0,${ry * 1.05} ${rx * 0.9},${ry * 0.55} L${rx},${ry + 20} L${-rx},${ry + 20} Z`} fill={r.pielS} opacity={0.55} />
          <ellipse cx={-rx + 6} cy={10} rx={16} ry={ry * 0.75} fill="none" stroke="#fff" strokeWidth={12} opacity={0.45} />
        </g>}
      </g>
      <ellipse cx={0} cy={0} rx={rx} ry={ry} fill="none" stroke={INK} strokeWidth={realce ? SW + 3 : SW} />
      {realce && <g fill="#fff">
        <ellipse cx={-42} cy={-96} rx={34} ry={13} opacity={0.6} transform="rotate(-12,-42,-96)" />
        <ellipse cx={-96} cy={18} rx={14} ry={7} opacity={0.5} />
      </g>}
      {r.arrugas && (
        <g fill="none" stroke={r.pielS} strokeWidth={6} strokeLinecap="round">
          <path d="M-60,-132 Q0,-144 60,-132" /><path d="M-44,-114 Q0,-124 44,-114" />
          <path d="M-112,-30 l-14,-8 M-112,-16 l-16,0 M112,-30 l14,-8 M112,-16 l16,0" />
          <path d="M-70,60 Q-80,90 -64,118 M70,60 Q80,90 64,118" />
        </g>
      )}
      {peloFrente}
      {tiene(r, 'hueso') && <g transform={`translate(70,${-ry - 20}) rotate(-25)`}>
        <rect x={-60} y={-11} width={120} height={22} rx={10} fill="#f8f4e8" stroke={INK} strokeWidth={5} />
        {[-1, 1].map((sg) => [-1, 1].map((sv) => <circle key={sg + '' + sv} cx={sg * 62} cy={sv * 12} r={16} fill="#f8f4e8" stroke={INK} strokeWidth={5} />))}
        {[-1, 1].map((sg) => <rect key={sg} x={sg * 62 - 10} y={-12} width={20} height={24} fill="#f8f4e8" />)}
      </g>}
      {realce && r.peinado !== 'calvo' && r.peinado !== 'gorra' && <g fill="none" strokeLinecap="round">
        <path d={`M${-rx * 0.62},${-ry * 0.8} Q${-rx * 0.1},${-ry - 34} ${rx * 0.45},${-ry * 0.92}`} stroke="#fff" strokeWidth={11} opacity={0.5} />
        <path d={`M${-rx * 0.42},${-ry * 0.62} Q${-rx * 0.1},${-ry * 0.82} ${rx * 0.1},${-ry * 0.78}`} stroke="#fff" strokeWidth={6} opacity={0.4} />
      </g>}
      {realce && r.peinado === 'calvo' && <ellipse cx={-40} cy={-130} rx={40} ry={16} fill="#fff" opacity={0.6} />}
      <g fill="none" stroke={r.peloBrillo} strokeWidth={5} strokeLinecap="round" opacity={0.9}>
        {r.peinado === 'afro' && [[-120, -150], [-50, -205], [40, -210], [120, -160], [-170, -90], [170, -100], [-100, -230], [100, -235]].map(([x, y], k) => <path key={k} d={`M${x},${y} q10,-14 22,-4 q8,8 -2,16`} />)}
        {r.peinado === 'coleta' && [-110, -70, -30, 20, 70, 110].map((x, k) => <path key={k} d={`M${x * 0.3},${-ry - 10} Q${x * 0.8},${-150} ${x},${-110 + Math.abs(x) * 0.3}`} />)}
        {r.peinado === 'chongo' && <><path d="M-120,-90 Q-80,-150 -20,-160" /><path d="M120,-90 Q80,-150 20,-160" /><path d="M-40,-200 Q0,-180 40,-200" /></>}
        {r.peinado === 'raya' && [[-120, -60], [-90, -120], [60, -160], [100, -110], [130, -60]].map(([x, y], k) => <path key={k} d={`M${x},${y} q${x > 0 ? -10 : 10},-30 ${x > 0 ? -30 : 30},-40`} />)}
        {r.peinado === 'calvo' && [-1, 1].map((sg) => <path key={sg} d={`M${sg * 150},-30 q${sg * 16},20 ${sg * 6},50`} />)}
      </g>
      {[-1, 1].map((s) => (
        <g key={s}>
          <ellipse cx={s * 88} cy={38} rx={30} ry={20} fill={r.cachete} opacity={0.8 + rubor * 0.2} />
          <line x1={s * 96 - 10} y1={28} x2={s * 96 - 2} y2={20} stroke="#fff" strokeWidth={5} strokeLinecap="round" />
          <line x1={s * 96 + 4} y1={30} x2={s * 96 + 12} y2={22} stroke="#fff" strokeWidth={5} strokeLinecap="round" />
        </g>
      ))}
      {r.pecas && [[-100, 14], [-84, 24], [-110, 30], [100, 14], [84, 24], [110, 30], [-20, 30], [20, 30]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={4} fill={r.pielS} />)}
      {ojeras > 0 && [-54, 54].map((x) => (
        <g key={'oj' + x} opacity={ojeras}>
          <path d={`M${x - 44},4 Q${x},${52} ${x + 44},4 Q${x},${26} ${x - 44},4 Z`} fill="#6a4a8a" opacity={0.55} />
          <path d={`M${x - 38},10 Q${x},${40} ${x + 38},10`} fill="none" stroke="#4a2a5a" strokeWidth={5} strokeLinecap="round" opacity={0.6} />
        </g>
      ))}
      {ojo(-54, dormido)}
      {ojoGuino ? <path d="M22,-26 Q54,-42 86,-26" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" /> : ojo(54, dormido)}
      {r.lentes && r.lentesPasta && (
        <g>
          <line x1={-112} y1={-40} x2={-rx + 2} y2={-48} stroke={r.lentesPasta} strokeWidth={12} strokeLinecap="round" />
          <line x1={112} y1={-40} x2={rx - 2} y2={-48} stroke={r.lentesPasta} strokeWidth={12} strokeLinecap="round" />
          {[-56, 56].map((x) => <rect key={x} x={x - 54} y={-80} width={108} height={92} rx={22} fill="#cfeaff" fillOpacity={0.2} stroke={r.lentesPasta} strokeWidth={14} />)}
          <path d="M-4,-40 Q0,-50 4,-40" fill="none" stroke={r.lentesPasta} strokeWidth={12} />
          {[-56, 56].map((x) => <path key={x} d={`M${x - 36},-58 L${x - 16},-70 M${x - 38},-40 L${x - 8},-62`} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.6} />)}
          {[-56, 56].map((x) => <rect key={'b' + x} x={x - 54} y={-80} width={108} height={92} rx={22} fill="none" stroke={INK} strokeWidth={3} />)}
        </g>
      )}
      {r.lentes && !r.lentesPasta && (
        <g fill="#cfeaff" fillOpacity={0.18} stroke={INK} strokeWidth={7}>
          <circle cx={-54} cy={-28} r={50} /><circle cx={54} cy={-28} r={50} />
          <path d="M-4,-34 Q0,-42 4,-34" fill="none" />
          <line x1={-104} y1={-34} x2={-rx + 4} y2={-44} /><line x1={104} y1={-34} x2={rx - 4} y2={-44} />
          <path d="M-80,-56 L-64,-66" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.7} />
        </g>
      )}
      <path d={cejaPath(-1, hi)} fill={r.peinado === 'calvo' ? '#d8d8d8' : r.pelo} stroke={INK} strokeWidth={3} strokeLinejoin="round" transform={`rotate(${ai},-55,${-94 + hi})`} />
      <path d={cejaPath(1, hd)} fill={r.peinado === 'calvo' ? '#d8d8d8' : r.pelo} stroke={INK} strokeWidth={3} strokeLinejoin="round" transform={`rotate(${ad},55,${-94 + hd})`} />
      <path d="M-18,16 Q-24,44 0,48 Q24,44 18,16" fill={r.pielS} stroke={INK} strokeWidth={5} strokeLinecap="round" />
      <path d="M-12,38 q4,4 8,2 M12,38 q-4,4 -8,2" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <ellipse cx={-6} cy={24} rx={4} ry={6} fill="#fff" opacity={realce ? 0.85 : 0.45} />
      {realce && <ellipse cx={-4} cy={40} rx={6} ry={4} fill="#fff" opacity={0.7} />}
      {tiene(r, 'curita') && <g transform="translate(-92,8) rotate(-20)"><rect x={-26} y={-11} width={52} height={22} rx={10} fill="#f8d0a8" stroke={INK} strokeWidth={4} /><rect x={-9} y={-7} width={18} height={14} rx={3} fill="#e8b088" />{[-18, 18].map((dx) => <circle key={dx} cx={dx} cy={0} r={2} fill="#c89070" />)}</g>}
      {r.barba && <g>
        <path d={`M${-rx + 4},10 Q${-rx - 14},${ry + 40} -20,${ry + 80} L0,${ry + 60} L20,${ry + 80} Q${rx + 14},${ry + 40} ${rx - 4},10 Q${rx - 20},60 70,70 Q0,56 -70,70 Q${-rx + 20},60 ${-rx + 4},10 Z`} fill={r.barba} {...P} />
        <ellipse cx={0} cy={104} rx={58} ry={34} fill={r.piel} stroke={INK} strokeWidth={4} />
        {[[-100, 90], [-80, 150], [80, 150], [100, 90], [-30, 190], [30, 190]].map(([x, y], k) => <path key={k} d={`M${x},${y} l${x > 0 ? 10 : -10},16`} stroke="#fff" strokeOpacity={0.18} strokeWidth={5} strokeLinecap="round" />)}
      </g>}
      {r.bigote && <path d="M-74,74 Q-36,52 0,68 Q36,52 74,74 Q50,96 0,84 Q-50,96 -74,74 Z" fill={r.bigote} {...P} />}
      <g transform={`translate(0,${by})`}>
        {boca === 'sonrisa' && <g>
          <path d="M-32,-4 Q0,24 32,-4" fill="none" stroke={r.labios ?? INK} strokeWidth={r.labios ? 10 : 7} strokeLinecap="round" />
          <path d="M-38,-8 l-6,-3 M38,-8 l6,-3" stroke={INK} strokeWidth={4} strokeLinecap="round" />
          <path d="M-12,22 Q0,26 12,22" fill="none" stroke={r.pielS} strokeWidth={4} strokeLinecap="round" />
        </g>}
        {boca === 'grande' && <path d="M-38,-10 Q0,40 38,-10 Z" fill="#7a2030" stroke={INK} strokeWidth={6} strokeLinejoin="round" />}
        {boca === 'culpable' && <path d="M-34,-2 Q-10,10 6,2 Q22,-6 34,-12" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />}
        {boca === 'plana' && <path d="M-26,0 L26,0" stroke={r.labios ?? INK} strokeWidth={r.labios ? 10 : 7} strokeLinecap="round" />}
        {boca === 'triste' && <path d="M-28,12 Q0,-10 28,12" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />}
        {boca === 'ondulada' && <path d="M-34,4 Q-22,-8 -10,4 Q2,14 12,2 Q22,-10 34,4" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />}
        {boca === 'o' && <ellipse cx={0} cy={4} rx={15} ry={20} fill="#7a2030" stroke={INK} strokeWidth={6} />}
        {boca === 'abierta' && <g><ellipse cx={0} cy={6} rx={36} ry={26} fill="#7a2030" stroke={INK} strokeWidth={6} /><ellipse cx={0} cy={20} rx={18} ry={9} fill="#f07080" /></g>}
        {boca === 'bostezo' && <g><ellipse cx={0} cy={8} rx={32} ry={36} fill="#5a1424" stroke={INK} strokeWidth={6} /><ellipse cx={0} cy={28} rx={16} ry={8} fill="#f07080" /></g>}
        {boca === 'mastica' && <path d={`M-30,${-2 + mast * 4} Q0,${12 - mast * 8} 30,${-2 + mast * 4}`} fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />}
        {boca === 'dientes' && (
          <g>
            <rect x={-40} y={-16} width={80} height={36} rx={10} fill="#fff" stroke={INK} strokeWidth={6} />
            <line x1={-40} x2={40} y1={2 + ch * 2} y2={2 + ch * 2} stroke={INK} strokeWidth={4} />
            {[-20, 0, 20].map((x) => <line key={x} x1={x} x2={x} y1={-16} y2={20} stroke={INK} strokeWidth={4} />)}
          </g>
        )}
      </g>
      {sudor > 0 && [[-118, -60], [126, -40], [-100, 40]].map(([x, y], i) => <Gota key={i} x={x} y={y + ((f * 1.4 + i * 30) % 60)} s={0.9} o={sudor} />)}
    </g>
  );
};

/** Brazo con manga configurable */
export const BrazoPersona: React.FC<{ r: Rasgos; s: [number, number]; e: [number, number]; m: [number, number]; mano?: 'abierta' | 'puño' | 'señala'; rot?: number }> = ({ r, s, e, m, mano = 'abierta', rot = 0 }) => {
  const realce = useRealce();
  const mangaHasta: [number, number] = r.manga === 'larga' ? [(e[0] * 0.2 + m[0] * 0.8), (e[1] * 0.2 + m[1] * 0.8)] : [(s[0] + e[0] * 2) / 3, (s[1] + e[1] * 2) / 3];
  return (
    <g strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path d={`M${s[0]},${s[1]} L${e[0]},${e[1]} L${m[0]},${m[1]}`} stroke={INK} strokeWidth={60 + SW * 2} />
      <path d={`M${s[0]},${s[1]} L${e[0]},${e[1]} L${m[0]},${m[1]}`} stroke={r.piel} strokeWidth={48} />
      {realce && <path d={`M${s[0]},${s[1]} L${e[0]},${e[1]} L${m[0]},${m[1]}`} stroke={r.pielS} strokeWidth={18} transform="translate(10,8)" opacity={0.75} />}
      {realce && <path d={`M${s[0]},${s[1]} L${e[0]},${e[1]} L${m[0]},${m[1]}`} stroke="#fff" strokeWidth={8} transform="translate(-11,-9)" opacity={0.4} />}
      {r.manga !== 'ninguna' && (
        <>
          <path d={r.manga === 'larga' ? `M${s[0]},${s[1]} L${e[0]},${e[1]} L${mangaHasta[0]},${mangaHasta[1]}` : `M${s[0]},${s[1]} L${mangaHasta[0]},${mangaHasta[1]}`} stroke={r.color} strokeWidth={60} />
          <circle cx={mangaHasta[0]} cy={mangaHasta[1]} r={31} fill={r.colorS} stroke={INK} strokeWidth={4} />
          <circle cx={mangaHasta[0]} cy={mangaHasta[1]} r={23} fill="none" stroke={r.color} strokeWidth={3} strokeDasharray="6 6" />
          {r.extras?.includes('coderas') && <ellipse cx={e[0]} cy={e[1]} rx={30} ry={24} fill={r.color2 ?? r.colorS} stroke={INK} strokeWidth={4} />}
        </>
      )}
      {r.manga === 'ninguna' && <path d={`M${e[0] - 12},${e[1] - 6} q12,8 24,0`} stroke={r.pielS} strokeWidth={5} />}
      {(r.extras?.includes('reloj') || r.extras?.includes('smartwatch')) && s[0] < 0 && (() => {
        const wx = e[0] * 0.25 + m[0] * 0.75, wy = e[1] * 0.25 + m[1] * 0.75;
        return <g><circle cx={wx} cy={wy} r={27} fill={r.extras?.includes('smartwatch') ? '#ff5aa0' : '#5a4a3a'} stroke={INK} strokeWidth={4} />
          <rect x={wx - 14} y={wy - 12} width={28} height={24} rx={6} fill={r.extras?.includes('smartwatch') ? '#1a1a2a' : '#f4f1ea'} stroke={INK} strokeWidth={3} />
          {r.extras?.includes('smartwatch') && <path d={`M${wx - 8},${wy} l5,-5 l4,8 l5,-6`} stroke="#7eff8a" strokeWidth={3} />}</g>;
      })()}
      <g transform={`translate(${m[0]},${m[1]}) rotate(${rot})`}>
        {mano === 'señala' && <rect x={-9} y={-78} width={20} height={60} rx={10} fill={r.piel} stroke={INK} strokeWidth={SW} />}
        <circle r={34} fill={r.piel} stroke={INK} strokeWidth={SW} />
        {mano === 'abierta' && [-23, -8, 7, 22].map((x) => <g key={x}><rect x={x - 8} y={-56} width={16} height={32} rx={8} fill={r.piel} stroke={INK} strokeWidth={5} /><rect x={x - 4} y={-52} width={8} height={8} rx={3} fill="#fff" opacity={0.45} /></g>)}
        {mano !== 'señala' && <path d="M-34,-6 Q-50,-16 -46,-34 Q-38,-38 -30,-24" fill={r.piel} stroke={INK} strokeWidth={4} strokeLinejoin="round" />}
        {mano === 'puño' && <path d="M-20,-14 q6,-6 12,0 M-4,-14 q6,-6 12,0 M12,-14 q6,-6 12,0 M-20,4 L20,4" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />}
        <ellipse cx={10} cy={10} rx={16} ry={12} fill={r.pielS} opacity={0.5} />
      </g>
    </g>
  );
};

/** Torso según el tipo de ropa (hombros en y=0) */
export const TorsoPersona: React.FC<{ r: Rasgos; panza?: number; alto?: number }> = ({ r, panza = 0, alto = 430 }) => {
  const realce = useRealce();
  const f = useCurrentFrame();
  const p = panza * 90;
  const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
  const cuerpo = `M-170,40 Q-168,-6 -108,-10 L108,-10 Q168,-6 170,40 Q${186 + p},${alto * 0.6} 186,${alto} L-186,${alto} Q${-186 - p},${alto * 0.6} -170,40 Z`;
  const sombra = `M60,-8 L108,-10 Q168,-6 170,40 Q${186 + p},${alto * 0.6} 186,${alto} L120,${alto} Q${140 + p * 0.7},${alto * 0.5} 60,-8 Z`;
  return (
    <g>
      <rect x={-32} y={-40} width={64} height={60} fill={r.piel} {...P} />
      <path d="M-32,-12 Q0,14 32,-12 L32,-30 L-32,-30 Z" fill={r.pielS} opacity={0.7} />
      {r.ropa === 'tirantes' ? (
        <g>
          <path d={cuerpo} fill={r.piel} {...P} />
          <path d={`M-110,${alto * 0.18} Q0,${alto * 0.3} 110,${alto * 0.18} L150,${alto} L-150,${alto} Z`} fill={r.color} {...P} />
          <path d={`M-110,${alto * 0.18} L-80,-10 L-50,-10 L-60,${alto * 0.22} M110,${alto * 0.18} L80,-10 L50,-10 L60,${alto * 0.22}`} fill={r.color} {...P} />
          <path d={`M60,${alto * 0.24} L110,${alto * 0.18} L150,${alto} L110,${alto} Z`} fill={r.colorS} />
        </g>
      ) : (
        <g>
          <path d={cuerpo} fill={r.color} />
          <path d={sombra} fill={r.colorS} />
          {r.ropa === 'playera' && <path d="M-50,-10 Q0,36 50,-10" fill="none" stroke={r.colorS} strokeWidth={14} strokeLinecap="round" />}
          {r.ropa === 'playera' && <path transform="translate(-10,160) scale(1.6)" d="M0,-30 L9,-9 L31,-9 L13,4 L20,26 L0,12 L-20,26 L-13,4 L-31,-9 L-9,-9 Z" fill="#fff" fillOpacity={0.85} stroke={INK} strokeWidth={3} />}
          {r.ropa === 'bata' && (
            <g>
              <path d={`M-40,-10 L0,${alto * 0.45} L40,-10 Z`} fill={r.color2} {...P} />
              <path d={`M-40,-10 L0,${alto * 0.45} L-70,${alto * 0.2} Z M40,-10 L0,${alto * 0.45} L70,${alto * 0.2} Z`} fill="#e4e8ee" {...P} strokeWidth={4} />
              <line x1={0} y1={alto * 0.45} x2={0} y2={alto} stroke={INK} strokeWidth={5} />
              <rect x={-150} y={alto * 0.58} width={70} height={60} rx={8} fill="none" stroke={r.colorS} strokeWidth={6} />
              <rect x={80} y={alto * 0.3} width={60} height={50} rx={6} fill="none" stroke={r.colorS} strokeWidth={6} />
              <rect x={100} y={alto * 0.22} width={10} height={44} rx={4} fill="#3f7fe0" {...P} strokeWidth={3} />
              {/* estetoscopio */}
              <path d={`M-60,-6 Q-110,${alto * 0.3} -40,${alto * 0.4}`} fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" />
              <path d={`M-60,-6 Q-110,${alto * 0.3} -40,${alto * 0.4}`} fill="none" stroke="#4a4f66" strokeWidth={5} strokeLinecap="round" />
              <circle cx={-36} cy={alto * 0.42} r={16} fill="#c8ccd8" {...P} strokeWidth={4} />
            </g>
          )}
          {r.ropa === 'sueter' && (
            <g>
              <path d="M-44,-10 L0,60 L44,-10" fill={r.color2} {...P} />
              <line x1={0} y1={60} x2={0} y2={alto} stroke={INK} strokeWidth={5} />
              {[110, 190, 270, 350].map((y) => <circle key={y} cx={16} cy={y} r={9} fill="#7a5a3a" stroke={INK} strokeWidth={3} />)}
              <path d={`M-186,${alto - 30} L186,${alto - 30}`} stroke={r.colorS} strokeWidth={10} />
            </g>
          )}
          {r.ropa === 'camisa' && (
            <g>
              <path d="M-46,-12 L-8,40 L-60,30 Z M46,-12 L8,40 L60,30 Z" fill="#fff" {...P} strokeWidth={4} />
              <path d={`M-12,30 L12,30 L22,${alto * 0.7} L0,${alto * 0.8} L-22,${alto * 0.7} Z`} fill={r.color2} {...P} strokeWidth={4} />
              <rect x={-16} y={20} width={32} height={22} rx={6} fill={r.color2} {...P} strokeWidth={4} />
              <rect x={70} y={90} width={60} height={50} rx={6} fill="none" stroke={r.colorS} strokeWidth={6} />
            </g>
          )}
          {r.ropa === 'sudadera' && (
            <g>
              {/* capucha detrás del cuello, cordones, bolsillo canguro */}
              <path d="M-110,-8 Q-120,-50 -60,-46 Q0,-30 60,-46 Q120,-50 110,-8 Q60,30 0,30 Q-60,30 -110,-8 Z" fill={r.colorS} {...P} strokeWidth={5} />
              <path d="M-50,-10 Q0,30 50,-10" fill="none" stroke={INK} strokeWidth={5} />
              {[-26, 26].map((x) => <g key={x}><path d={`M${x},14 q${x > 0 ? 6 : -6},50 0,${100 + (x > 0 ? 10 : 0)}`} fill="none" stroke={r.color2} strokeWidth={8} strokeLinecap="round" /><rect x={x - 6} y={110 + (x > 0 ? 10 : 0)} width={12} height={20} rx={4} fill="#c8ccd8" stroke={INK} strokeWidth={3} /></g>)}
              <path d={`M-110,${alto * 0.62} L-80,${alto * 0.46} L80,${alto * 0.46} L110,${alto * 0.62} L110,${alto - 20} L-110,${alto - 20} Z`} fill="none" stroke={r.colorS} strokeWidth={7} strokeLinejoin="round" />
              <path d={`M-182,${alto - 30} L182,${alto - 30}`} stroke={r.colorS} strokeWidth={12} />
            </g>
          )}
          {r.ropa === 'albornoz' && (
            <g>
              {/* bata de baño: cuello en V con solapas cruzadas y cinturón anudado (color2 = solapas/cinturón) */}
              <path d={`M-58,-10 L4,${alto * 0.3} L58,-10 Z`} fill={r.piel} {...P} strokeWidth={4} />
              <path d={`M58,-10 L4,${alto * 0.3} L-12,${alto * 0.62} L-40,${alto * 0.62} L-6,${alto * 0.24} L30,-10 Z`} fill={r.color2 ?? r.colorS} {...P} strokeWidth={5} />
              <path d={`M-58,-10 L4,${alto * 0.3} L60,${alto * 0.62} L92,${alto * 0.62} L14,${alto * 0.2} L-30,-10 Z`} fill={r.color2 ?? r.colorS} {...P} strokeWidth={5} />
              <rect x={-182} y={alto * 0.6} width={364} height={40} rx={14} fill={r.color2 ?? r.colorS} {...P} strokeWidth={5} />
              <path d={`M30,${alto * 0.64} l-30,110 l36,6 Z M40,${alto * 0.64} l40,104 l32,-14 Z`} fill={r.color2 ?? r.colorS} {...P} strokeWidth={5} />
              <ellipse cx={36} cy={alto * 0.64} rx={26} ry={22} fill={r.color2 ?? r.colorS} {...P} strokeWidth={5} />
              {[[-120, 0.82], [-60, 0.9], [100, 0.86], [140, 0.95]].map(([x, k], i) => <path key={i} d={`M${x},${alto * k} q8,-10 16,0`} fill="none" stroke={r.colorS} strokeWidth={5} strokeLinecap="round" />)}
            </g>
          )}
          {r.ropa === 'piel' && (
            <g>
              <path d={`M40,-10 L108,-10 Q168,-6 170,40 L172,${alto * 0.34} Q100,${alto * 0.2} 40,-10 Z`} fill={r.piel} stroke={INK} strokeWidth={5} />
              {[[-110, 0.3, 20], [-40, 0.55, 26], [60, 0.45, 18], [-120, 0.75, 22], [40, 0.8, 24], [110, 0.7, 18], [-60, 0.2, 16], [0, 0.95, 18]].map(([x, k, rr], i) => <ellipse key={i} cx={x} cy={alto * k} rx={rr} ry={rr * 0.75} fill={r.colorS} transform={`rotate(${i * 30},${x},${alto * k})`} />)}
              <path d={`M-150,${alto * 0.15} L40,-10`} stroke={r.colorS} strokeWidth={10} strokeLinecap="round" opacity={0.7} />
            </g>
          )}
          {r.ropa === 'mandil' && (
            <g>
              <path d={`M-110,${alto * 0.22} L110,${alto * 0.22} L140,${alto} L-140,${alto} Z`} fill={r.color2} {...P} />
              <path d={`M-90,${alto * 0.22} L-60,-6 M90,${alto * 0.22} L60,-6`} stroke={r.color2} strokeWidth={14} />
              <rect x={-60} y={alto * 0.55} width={120} height={70} rx={10} fill="none" stroke="#d8ccb0" strokeWidth={6} />
              {[[-70, 0.4], [40, 0.7], [-20, 0.85], [90, 0.45]].map(([x, k], i) => <circle key={i} cx={x} cy={alto * k} r={9} fill="#e05a8a" opacity={0.6} />)}
            </g>
          )}
          {r.ropa === 'saco' && (
            <g>
              {/* saco de fiesta: camisa blanca, corbata (accesorio = color), solapas (colorS), pañuelo (color2) y botones */}
              <path d={`M-58,-10 L0,${alto * 0.5} L58,-10 Z`} fill="#f8f8fa" {...P} strokeWidth={4} />
              <path d={`M-12,8 L12,8 L22,${alto * 0.4} L0,${alto * 0.5} L-22,${alto * 0.4} Z`} fill={r.accesorio ?? '#d0404a'} {...P} strokeWidth={4} />
              <path d={`M-4,30 L4,30 L10,${alto * 0.36}`} stroke="#fff" strokeWidth={4} opacity={0.35} fill="none" />
              <path d="M-16,-6 L16,-6 L12,14 L-12,14 Z" fill={r.accesorio ?? '#d0404a'} {...P} strokeWidth={4} />
              <path d={`M-60,-10 L-4,${alto * 0.52} L-60,${alto * 0.36} L-96,${alto * 0.16} L-80,${alto * 0.06} Z`} fill={r.colorS} {...P} strokeWidth={5} />
              <path d={`M60,-10 L4,${alto * 0.52} L60,${alto * 0.36} L96,${alto * 0.16} L80,${alto * 0.06} Z`} fill={r.colorS} {...P} strokeWidth={5} />
              <line x1={0} y1={alto * 0.52} x2={0} y2={alto} stroke={INK} strokeWidth={5} />
              {[0.62, 0.78].map((k) => <circle key={k} cx={-14} cy={alto * k} r={9} fill="#1d191a" stroke="#fff" strokeOpacity={0.4} strokeWidth={2} />)}
              <path d={`M92,${alto * 0.3} l16,-26 l14,22 l14,-20 l10,24 Z`} fill={r.color2 ?? '#ffd23f'} {...P} strokeWidth={3} />
              <path d={`M80,${alto * 0.3} L146,${alto * 0.3}`} stroke={r.colorS} strokeWidth={6} />
              <path d={`M-150,${alto * 0.74} L-80,${alto * 0.7} M80,${alto * 0.7} L150,${alto * 0.74}`} stroke={r.colorS} strokeWidth={6} strokeLinecap="round" />
            </g>
          )}
          {r.ropa === 'vestido' && (
            <g>
              {/* vestido de fiesta: escote, cinturón (color2) con broche y lentejuelas que brillan */}
              <path d={`M-74,-10 Q0,${alto * 0.24} 74,-10 Z`} fill={r.piel} {...P} strokeWidth={4} />
              {Array.from({ length: 26 }).map((_, i) => {
                const x = -160 + ((i * 53) % 320), y = 30 + ((i * 71) % Math.round(alto - 60));
                const br = 0.35 + 0.65 * Math.abs(Math.sin(f / 6 + i * 1.7));
                return <g key={i} opacity={br}><circle cx={x} cy={y} r={6} fill="#fff" /><path d={`M${x - 12},${y} L${x + 12},${y} M${x},${y - 12} L${x},${y + 12}`} stroke="#fff" strokeWidth={3} strokeLinecap="round" opacity={br > 0.85 ? 1 : 0} /></g>;
              })}
              <rect x={-184} y={alto * 0.52} width={368} height={38} rx={12} fill={r.color2 ?? '#1d191a'} {...P} strokeWidth={5} />
              <path d={`M-22,${alto * 0.52 + 19} l22,-16 l22,16 l-22,16 Z`} fill="#ffd23f" {...P} strokeWidth={4} />
              {[-110, -40, 40, 110].map((x) => <path key={x} d={`M${x},${alto * 0.62} Q${x * 1.15},${alto * 0.8} ${x * 1.3},${alto}`} fill="none" stroke={r.colorS} strokeWidth={6} strokeLinecap="round" />)}
            </g>
          )}
          {r.ropa === 'navideno' && (
            <g>
              {/* suéter navideño: cuello y puños tejidos, franja zigzag (color2), copos y pinito al centro */}
              <path d="M-52,-10 Q0,34 52,-10" fill="none" stroke={r.colorS} strokeWidth={20} strokeLinecap="round" />
              <path d="M-52,-10 Q0,34 52,-10" fill="none" stroke="#fff" strokeWidth={4} strokeDasharray="4 8" opacity={0.5} />
              <rect x={-186} y={alto * 0.18} width={372} height={alto * 0.14} fill={r.color2 ?? '#f4f1ea'} />
              <path d={Array.from({ length: 16 }).map((_, i) => `${i ? 'L' : 'M'}${-186 + i * 24.8},${alto * (0.25 + (i % 2 ? -0.04 : 0.04))}`).join(' ')} fill="none" stroke={r.color} strokeWidth={8} strokeLinejoin="round" />
              {[[-120, 0.48], [110, 0.5], [-60, 0.86], [140, 0.82], [-150, 0.7]].map(([x, k], i) => <g key={i} transform={`translate(${x},${alto * k})`} stroke="#fff" strokeWidth={5} strokeLinecap="round">
                <path d="M-14,0 L14,0 M-7,-12 L7,12 M-7,12 L7,-12" /></g>)}
              <g transform={`translate(0,${alto * 0.62})`}>
                <path d="M0,-70 L52,20 L-52,20 Z M0,-30 L64,60 L-64,60 Z" fill="#2f9a5a" {...P} strokeWidth={4} />
                <rect x={-12} y={60} width={24} height={22} fill="#7a4a2a" {...P} strokeWidth={3} />
                <path d="M0,-92 l7,14 l15,2 l-11,10 l3,15 l-14,-7 l-14,7 l3,-15 l-11,-10 l15,-2 Z" fill="#ffd23f" {...P} strokeWidth={3} />
                {[[-20, 0, '#ff4a5a'], [18, 34, '#6ec8ff'], [-30, 44, '#ffd23f'], [10, -24, '#ff9ab0']].map(([x, y, c], i) => <circle key={i} cx={x as number} cy={y as number} r={8} fill={c as string} stroke={INK} strokeWidth={2} />)}
              </g>
              {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={-180 + i * 32} y1={alto - 40} x2={-180 + i * 32} y2={alto - 4} stroke={r.colorS} strokeWidth={6} />)}
            </g>
          )}
          {r.ropa === 'chamarra' && (
            <g>
              {/* chamarra abierta sobre playera (color2), cuello levantado, cierre y bolsillos */}
              <path d={`M-62,-10 L62,-10 L66,${alto} L-66,${alto} Z`} fill={r.color2 ?? '#f4f1ea'} {...P} strokeWidth={4} />
              <path d="M-40,-8 Q0,26 40,-8" fill="none" stroke={INK} strokeWidth={4} opacity={0.5} />
              <circle cx={0} cy={alto * 0.42} r={40} fill={r.accesorio ?? '#ffd23f'} stroke={INK} strokeWidth={4} />
              <path d={`M-16,${alto * 0.42} l10,10 l20,-22`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
              {[-1, 1].map((sg) => <g key={sg}>
                <path d={`M${sg * 62},-10 L${sg * 66},${alto}`} stroke="#c8ccd8" strokeWidth={8} strokeDasharray="6 5" />
                <path d={`M${sg * 40},-14 L${sg * 70},-40 L${sg * 120},-16 L${sg * 70},${alto * 0.14} Z`} fill={r.colorS} {...P} strokeWidth={5} />
                <path d={`M${sg * 90},${alto * 0.62} L${sg * 150},${alto * 0.52}`} stroke={r.colorS} strokeWidth={8} strokeLinecap="round" />
              </g>)}
              <rect x={-186} y={alto - 34} width={372} height={30} fill={r.colorS} />
            </g>
          )}
          {/* tela: brillo lateral, pliegues, costuras de hombro y dobladillo */}
          <path d={`M-150,60 Q-160,${alto * 0.5} -150,${alto - 20}`} fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.22} />
          <path d={`M-120,${alto * 0.62} q30,14 60,4 M70,${alto * 0.78} q30,-12 56,2 M-60,${alto * 0.9} q20,-10 40,0`} fill="none" stroke={r.colorS} strokeWidth={5} strokeLinecap="round" />
          <path d="M-150,30 Q-128,8 -104,-4 M150,30 Q128,8 104,-4" fill="none" stroke={r.colorS} strokeWidth={4} strokeDasharray="7 7" />
          <path d={`M-182,${alto - 14} L182,${alto - 14}`} stroke={r.colorS} strokeWidth={4} strokeDasharray="10 8" />
          {realce && <g>
            <path d={sombra} fill="#000" opacity={0.14} />
            <ellipse cx={0} cy={4} rx={120} ry={36} fill="#000" opacity={0.2} />
            <path d={`M-156,70 Q-166,${alto * 0.5} -156,${alto - 30}`} fill="none" stroke="#fff" strokeWidth={22} strokeLinecap="round" opacity={0.3} />
            <ellipse cx={-118} cy={22} rx={34} ry={14} fill="#fff" opacity={0.35} transform="rotate(-20,-118,22)" />
          </g>}
          <path d={cuerpo} fill="none" stroke={INK} strokeWidth={realce ? SW + 3 : SW} strokeLinejoin="round" />
        </g>
      )}
      {/* accesorios de detalle */}
      {tiene(r, 'collar') && <g><path d="M-34,-4 Q0,40 34,-4" fill="none" stroke="#ffd23f" strokeWidth={4} /><path transform="translate(0,40) scale(0.6)" d="M0,10 C-30,-12 -20,-34 0,-20 C20,-34 30,-12 0,10 Z" fill="#ff5a7a" stroke={INK} strokeWidth={4} /></g>}
      {tiene(r, 'perlas') && [...Array(9)].map((_, k) => { const t = k / 8; const x = -40 + t * 80; const y = -4 + Math.sin(t * Math.PI) * 44; return <circle key={k} cx={x} cy={y} r={8} fill="#f8f4ec" stroke={INK} strokeWidth={3} />; })}
      {tiene(r, 'cadena') && <path d="M-60,70 Q-30,110 0,90" fill="none" stroke="#d4a83a" strokeWidth={5} strokeDasharray="6 4" />}
      {tiene(r, 'cordon') && <g><path d={`M-40,-6 L-60,${alto * 0.42} M40,-6 L-30,${alto * 0.42}`} stroke="#3f7fe0" strokeWidth={7} /><rect x={-80} y={alto * 0.42} width={70} height={90} rx={8} fill="#fff" stroke={INK} strokeWidth={4} /><rect x={-70} y={alto * 0.42 + 12} width={28} height={32} rx={4} fill="#a8c4e0" /><path d={`M-36,${alto * 0.42 + 20} h18 M-36,${alto * 0.42 + 32} h14 M-70,${alto * 0.42 + 60} h50 M-70,${alto * 0.42 + 72} h36`} stroke={INK} strokeWidth={3} /></g>}
      {tiene(r, 'gafete') && <g><rect x={78} y={alto * 0.3 + 54} width={66} height={44} rx={6} fill="#fff" stroke={INK} strokeWidth={4} /><circle cx={94} cy={alto * 0.3 + 76} r={10} fill={r.color2 ?? '#3fb8a8'} /><path d={`M110,${alto * 0.3 + 70} h24 M110,${alto * 0.3 + 82} h18`} stroke={INK} strokeWidth={3} /></g>}
      {tiene(r, 'pluma') && r.ropa !== 'bata' && <g><rect x={88} y={58} width={10} height={44} rx={4} fill="#d0404a" stroke={INK} strokeWidth={3} /><rect x={104} y={64} width={10} height={38} rx={4} fill="#3f7fe0" stroke={INK} strokeWidth={3} /></g>}
      {tiene(r, 'cuchara') && <g transform={`translate(30,${alto * 0.55 - 40}) rotate(12)`}><rect x={-6} y={0} width={12} height={70} rx={5} fill="#c89060" stroke={INK} strokeWidth={4} /><ellipse cx={0} cy={-6} rx={18} ry={24} fill="#c89060" stroke={INK} strokeWidth={4} /></g>}
      {tiene(r, 'mochila') && <g>{[-1, 1].map((sg) => <path key={sg} d={`M${sg * 120},-6 Q${sg * 140},${alto * 0.4} ${sg * 150},${alto * 0.75}`} fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" />)}{[-1, 1].map((sg) => <path key={sg} d={`M${sg * 120},-6 Q${sg * 140},${alto * 0.4} ${sg * 150},${alto * 0.75}`} fill="none" stroke="#e05a3a" strokeWidth={22} strokeLinecap="round" />)}{[-1, 1].map((sg) => <rect key={sg} x={sg * 138 - 14} y={alto * 0.4} width={28} height={18} rx={4} fill="#c8ccd8" stroke={INK} strokeWidth={3} />)}</g>}
    </g>
  );
};

/** Personaje del reparto de medio cuerpo. Misma API que <Barbudo>. */
export const Persona: React.FC<{
  r: Rasgos; x: number; y: number; s?: number; cabeza?: CabezaProps; panza?: number; inclina?: number; cabezaDy?: number; cabezaDx?: number;
  brazoI?: { e: [number, number]; m: [number, number]; mano?: 'abierta' | 'puño' | 'señala'; rot?: number };
  brazoD?: { e: [number, number]; m: [number, number]; mano?: 'abierta' | 'puño' | 'señala'; rot?: number };
  brazosDelante?: boolean; alto?: number;
}> = ({ r, x, y, s = 1, cabeza = {}, panza = 0, inclina = 0, cabezaDy = 0, cabezaDx = 0, brazoI, brazoD, brazosDelante = true, alto }) => {
  const bi = brazoI ?? { e: [-230, 200], m: [-200, 380] };
  const bd = brazoD ?? { e: [230, 200], m: [200, 380] };
  const brazos = (
    <>
      <BrazoPersona r={r} s={[-148, 40]} e={bi.e} m={bi.m} mano={bi.mano} rot={bi.rot} />
      <BrazoPersona r={r} s={[148, 40]} e={bd.e} m={bd.m} mano={bd.mano} rot={bd.rot} />
    </>
  );
  const realce = useRealce();
  const fid = 'rc' + useId().replace(/[^a-zA-Z0-9]/g, '');
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} filter={realce ? `url(#${fid})` : undefined}>
      {realce && <defs><filter id={fid} x="-30%" y="-30%" width="160%" height="160%">
        <feMorphology in="SourceAlpha" operator="dilate" radius={5} result="g" />
        <feFlood floodColor={INK} /><feComposite in2="g" operator="in" result="borde" />
        <feGaussianBlur in="g" stdDeviation={12} result="b" /><feOffset in="b" dx={10} dy={14} result="bo" />
        <feFlood floodColor="#000" floodOpacity={0.35} /><feComposite in2="bo" operator="in" result="sombra" />
        <feMerge><feMergeNode in="sombra" /><feMergeNode in="borde" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter></defs>}
      {!brazosDelante && brazos}
      <TorsoPersona r={r} panza={panza} alto={alto} />
      <g transform={`translate(${cabezaDx},${-200 + cabezaDy}) rotate(${inclina},0,160)`}><CabezaPersona r={r} {...cabeza} /></g>
      {brazosDelante && brazos}
    </g>
  );
};
