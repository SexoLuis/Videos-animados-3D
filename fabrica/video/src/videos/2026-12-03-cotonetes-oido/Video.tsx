/**
 * Limpiarte los oídos con cotonete empuja la cera hacia adentro (2026-12-03) — 44,6 s + remate
 * Protagonista: El Godín (oficina y baño). Secundaria: la Dra. Lupe (otorrina con espejo frontal).
 * Interior del oído = túnel en corte con el tímpano como tambor con ojitos; cera = bolitas ámbar con ojitos y casco de guardia;
 * la piel del canal es una banda transportadora que avanza hacia afuera.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Gota, Video, PlanoDef, mix } from '../../lib/base';
import { Persona, REPARTO } from '../../lib/Reparto';
import type { Rasgos } from '../../lib/Reparto';
import { Ojitos, Boquita } from '../../lib/Cuerpo';
import type { Ojos } from '../../lib/Cuerpo';
import { Bacteria } from '../../lib/Utileria';
import { Oficina } from '../../lib/Lugares';
import { Consultorio } from '../../lib/Invierno';
import { Bano, Lupa } from '../../lib/Escenas2';
import tiempos from './tiempos.json';

export const TOTAL = 1391;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const GODIN = REPARTO.oficinista, LUPE = REPARTO.doctora;
const GODIN_CASA: Rasgos = { ...GODIN, ropa: 'playera', color: '#ffc83d', colorS: '#e0a820', manga: 'corta', extras: [] };
type Brazo = { e: [number, number]; m: [number, number]; mano?: 'abierta' | 'puño' | 'señala'; rot?: number };
type BocaN = 'sonrisa' | 'o' | 'bostezo' | 'plana' | 'triste' | 'grande';
const CERA = '#e8a83a';
const PIEL_CANAL = '#f4b89a';

// ---------- utilería ----------
/** Cotonete (palito blanco con dos puntas de algodón) */
const Cotonete: React.FC<{ x: number; y: number; s?: number; r?: number; sucio?: number }> = ({ x, y, s = 1, r = 0, sucio = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <rect x={-150} y={-9} width={300} height={18} rx={9} fill="#f4f6f8" {...P} strokeWidth={5} />
    {[-1, 1].map((sg) => (
      <g key={sg}>
        <ellipse cx={sg * 160} cy={0} rx={40} ry={26} fill="#fff" {...P} strokeWidth={5} />
        {[-14, 0, 14].map((k) => <path key={k} d={`M${sg * 150 + k},-18 q6,18 0,36`} fill="none" stroke="#dfe6ee" strokeWidth={4} />)}
        {sg > 0 && sucio > 0 && <ellipse cx={176} cy={4} rx={24 * sucio} ry={18 * sucio} fill={CERA} stroke={INK} strokeWidth={3} />}
      </g>
    ))}
  </g>
);

/** Bolita de cera con ojitos (opcional casco de guardia) */
const Cera: React.FC<{ x: number; y: number; s?: number; ojos?: Ojos; boca?: BocaN; casco?: boolean; aplastada?: number; seed?: number; brazos?: boolean }> = ({ x, y, s = 1, ojos = 'feliz', boca = 'sonrisa', casco = false, aplastada = 0, seed = 0, brazos = false }) => {
  const f = useCurrentFrame();
  const w = 1 + aplastada * 0.4, h = 1 - aplastada * 0.3;
  const b = Math.sin(f / 7 + seed) * 4;
  return (
    <g transform={`translate(${x},${y + b}) scale(${s * w},${s * h})`}>
      {brazos && [-1, 1].map((sg) => <g key={sg}><path d={`M${sg * 56},10 L${sg * 96},${-30 + Math.sin(f / 4 + sg) * 10}`} stroke={INK} strokeWidth={20} strokeLinecap="round" /><path d={`M${sg * 56},10 L${sg * 96},${-30 + Math.sin(f / 4 + sg) * 10}`} stroke={CERA} strokeWidth={12} strokeLinecap="round" /></g>)}
      <path d="M0,-62 C46,-64 70,-30 68,6 C66,46 36,64 0,64 C-38,64 -68,44 -68,4 C-68,-34 -44,-62 0,-62 Z" fill={CERA} {...P} />
      <path d="M30,-44 C54,-20 54,20 34,44" fill="none" stroke="#c8862a" strokeWidth={8} strokeLinecap="round" />
      <ellipse cx={-24} cy={-36} rx={18} ry={9} fill="#fff" opacity={0.55} />
      <Ojitos y={-4} sep={22} r={14} tipo={ojos} piel={CERA} />
      <Boquita y={30} tipo={boca} w={12} />
      {casco && <g><path d="M-52,-34 Q-52,-92 0,-92 Q52,-92 52,-34 Z" fill="#3f7fe0" {...P} strokeWidth={5} /><rect x={-60} y={-40} width={120} height={14} rx={7} fill="#2f5ab0" stroke={INK} strokeWidth={4} /><circle cx={0} cy={-70} r={10} fill="#ffd23f" stroke={INK} strokeWidth={3} /></g>}
    </g>
  );
};

/** Tímpano: tambor rosado con ojitos */
const Timpano: React.FC<{ x: number; y: number; s?: number; ojos?: Ojos; boca?: BocaN; vibra?: number; roto?: number }> = ({ x, y, s = 1, ojos = 'normal', boca = 'sonrisa', vibra = 0, roto = 0 }) => {
  const f = useCurrentFrame();
  const k = 1 + Math.sin(f * 1.3) * 0.03 * vibra;
  return (
    <g transform={`translate(${x},${y}) scale(${s * k},${s})`}>
      <ellipse cx={0} cy={0} rx={60} ry={230} fill="#c8a060" {...P} />
      <ellipse cx={0} cy={0} rx={44} ry={210} fill="#ffd0d8" {...P} strokeWidth={5} />
      <ellipse cx={-14} cy={-120} rx={10} ry={36} fill="#fff" opacity={0.5} />
      {[-150, -50, 50, 150].map((ty) => <rect key={ty} x={-70} y={ty - 8} width={20} height={16} rx={4} fill="#a87a3a" stroke={INK} strokeWidth={3} />)}
      <g transform="scale(0.6,1)"><Ojitos y={-30} sep={30} r={20} tipo={ojos} piel="#ffd0d8" /></g>
      <g transform="scale(0.6,1)"><Boquita y={40} tipo={boca} w={14} /></g>
      {roto > 0 && <g opacity={roto}><path d="M-30,60 L0,90 L-20,120 L10,150 L-10,180" fill="none" stroke={INK} strokeWidth={8} strokeLinejoin="round" /><ellipse cx={-4} cy={120} rx={14 * roto} ry={30 * roto} fill="#3a0a18" /></g>}
    </g>
  );
};

/** Canal del oído en corte: túnel de piel de izquierda (afuera) a derecha (tímpano). La piel del piso avanza hacia afuera (banda). */
const Canal: React.FC<{ banda?: number; children?: React.ReactNode; timpano?: React.ReactNode; vellos?: boolean }> = ({ banda = 0, children, timpano, vellos = true }) => {
  const f = useCurrentFrame();
  const off = (f * 3 * banda) % 120;
  return (
    <g>
      {/* hueso y tejido alrededor */}
      <rect x={-400} y={-300} width={1880} height={2600} fill="#7a2a3a" />
      {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M-400,${-200 + i * 180} Q540,${-260 + i * 180} 1480,${-200 + i * 180}`} fill="none" stroke="#fff" strokeOpacity={0.05} strokeWidth={30} />)}
      <path d="M-400,640 C100,600 700,700 1100,760 L1480,760 L1480,-300 L-400,-300 Z" fill="#f0d8b0" opacity={0.25} />
      {/* túnel */}
      <path d="M-400,700 C100,660 600,760 920,820 L920,1340 C600,1400 100,1500 -400,1460 Z" fill="#3a0a18" {...P} />
      <path d="M-400,760 C100,720 600,800 920,860 L920,1300 C600,1360 100,1440 -400,1400 Z" fill="#5a1a2a" />
      <circle cx={-100} cy={1080} r={360} fill="#fff6c0" opacity={0.06} />
      {/* pared superior e inferior de piel con banda */}
      <path d="M-400,700 C100,660 600,760 920,820 L920,860 C600,800 100,720 -400,760 Z" fill={PIEL_CANAL} {...P} strokeWidth={5} />
      <path d="M-400,1400 C100,1440 600,1360 920,1300 L920,1340 C600,1400 100,1500 -400,1460 Z" fill={PIEL_CANAL} {...P} strokeWidth={5} />
      {Array.from({ length: 14 }).map((_, i) => {
        const x = 920 - ((i * 120 + off) % 1320);
        const t = (x + 400) / 1320;
        const yb = 1400 + (1300 - 1400) * t + 30, yt = 760 + (860 - 760) * t - 30;
        return <g key={i}><line x1={x} x2={x - 40} y1={yb} y2={yb} stroke="#d08a70" strokeWidth={6} strokeLinecap="round" /><line x1={x} x2={x - 40} y1={yt} y2={yt} stroke="#d08a70" strokeWidth={6} strokeLinecap="round" /></g>;
      })}
      {vellos && Array.from({ length: 6 }).map((_, i) => <path key={'v' + i} d={`M${-360 + i * 50},${770 + i * 2} q${10 + Math.sin(f / 10 + i) * 6},40 ${4},70`} fill="none" stroke="#5a3a2a" strokeWidth={5} strokeLinecap="round" />)}
      {timpano ?? <Timpano x={960} y={1080} />}
      {children}
    </g>
  );
};

/** Partícula de polvo (bolita gris con ojitos asustados) */
const Polvo: React.FC<{ x: number; y: number; s?: number; seed?: number }> = ({ x, y, s = 1, seed = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {Array.from({ length: 6 }).map((_, i) => { const a = (i / 6) * Math.PI * 2 + seed; return <circle key={i} cx={Math.cos(a) * 22} cy={Math.sin(a) * 22} r={14} fill="#b8b8c0" stroke={INK} strokeWidth={3} />; })}
    <circle r={22} fill="#c8c8d0" />
    <circle cx={-7} cy={-2} r={4} fill={INK} /><circle cx={7} cy={-2} r={4} fill={INK} />
  </g>
);

/** Espejo frontal de otorrino (sobre la frente de la Persona en x,y) */
const EspejoFrontal: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-170} y={-300} width={340} height={26} rx={12} fill="#3a3a4a" {...P} strokeWidth={4} />
      <circle cx={-40} cy={-300} r={64} fill="#dfe6ee" {...P} />
      <circle cx={-40} cy={-300} r={20} fill="#3a3a4a" />
      <circle cx={-40} cy={-300} r={90 + Math.sin(f / 5) * 6} fill="#fff6c0" opacity={0.2} />
    </g>
  );
};

/** Sala de urgencias: consultorio con monitor de signos, camilla, luz roja giratoria */
const Urgencias: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  return (
    <Consultorio piso={1440}>
      <g transform="translate(560,460)">
        <rect x={-60} y={-24} width={120} height={48} rx={14} fill="#3a3a4a" {...P} strokeWidth={4} />
        <path d="M-40,-24 L-40,-70 Q0,-110 40,-70 L40,-24 Z" fill="#ff5a5a" {...P} strokeWidth={5} />
        <g transform={`rotate(${(f * 10) % 360})`}><path d="M0,-50 L500,-160 L500,60 Z" fill="#ff5a5a" opacity={0.1} /></g>
      </g>
      <g transform="translate(120,860)">
        <rect x={-110} y={-90} width={220} height={170} rx={14} fill="#2a2a36" {...P} />
        <rect x={-92} y={-72} width={184} height={134} rx={8} fill="#0e2a2e" />
        <path d={Array.from({ length: 12 }).map((_, k) => `${k ? 'L' : 'M'}${-84 + k * 15},${(k % 4 === 2 ? -40 : k % 4 === 3 ? 30 : 0) * (Math.floor(f / 4 + k) % 2 ? 1 : 0.6)}`).join(' ')} fill="none" stroke="#7ed957" strokeWidth={5} />
      </g>
      {children}
    </Consultorio>
  );
};

/** Oreja grande vista de lado (para el remate) */
const Oreja: React.FC<{ x: number; y: number; s?: number; piel?: string; pielS?: string }> = ({ x, y, s = 1, piel = GODIN.piel, pielS = GODIN.pielS }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-20,-200 C120,-230 200,-120 180,0 C170,90 100,120 80,180 C60,240 -40,250 -70,190 C-90,150 -40,120 -40,80 C-40,40 -110,0 -110,-80 C-110,-160 -80,-190 -20,-200 Z" fill={piel} {...P} />
    <path d="M-40,-150 C60,-170 120,-100 110,-10 C104,50 60,70 40,110" fill="none" stroke={pielS} strokeWidth={22} strokeLinecap="round" />
    <ellipse cx={10} cy={20} rx={44} ry={56} fill={mix(pielS, '#000', 0.25)} {...P} strokeWidth={5} />
    <ellipse cx={14} cy={24} rx={20} ry={28} fill="#3a0a18" />
  </g>
);

// =============== planos ===============
const P1: React.FC = () => { // Limpiarte los oídos con cotonete empuja la cera hacia adentro.
  const f = useCurrentFrame();
  const corte = f > 50;
  const mete = ip(f, [60, 115], [0, 1]);
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      {!corte ? (
        <Cam cx={600} cy={ip(f, [0, 50], [930, 960])} s={ip(f, [0, 50], [2.1, 1.8])}>
          <Bano lavaboY={1460}>
            <Persona r={GODIN_CASA} x={540} y={1200} cabeza={{ boca: 'sonrisa', cejas: 'picaro', mira: [0.6, 0], parpado: 0.3 }}
              brazoD={{ e: [250, 40], m: [160, -190], mano: 'puño' }} />
            <Cotonete x={700} y={1010} s={0.6} r={-15} />
          </Bano>
        </Cam>
      ) : (
        <Cam cx={540} cy={1080} s={ip(f, [50, 70, 122], [1.6, 1.05, 1.1])}>
          <Canal timpano={<Timpano x={960} y={1080} ojos={mete > 0.6 ? 'susto' : 'normal'} boca={mete > 0.6 ? 'o' : 'sonrisa'} vibra={mete} />}>
            <Cotonete x={lin(mete, [0, 1], [-260, 420])} y={1080} s={1.3} />
            {[0, 1, 2].map((k) => <Cera key={k} x={lin(mete, [0, 1], [380 + k * 90, 720 + k * 50])} y={1080 + (k - 1) * 90} s={0.7} ojos="susto" boca="o" aplastada={mete * 0.5} seed={k} />)}
            {mete > 0.3 && [0, 1, 2].map((k) => <line key={'f' + k} x1={460} x2={560} y1={980 + k * 100} y2={980 + k * 100} stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.5} />)}
          </Canal>
        </Cam>
      )}
    </Stage>
  );
};

const P2: React.FC = () => { // Pero lo curioso es que tus oídos ya se limpian solos.
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 110], [1.0, 1.12])}>
        <Canal banda={1}>
          {/* cerita saliendo sola con brillos */}
          {[0, 1, 2].map((k) => <Cera key={k} x={800 - ((f * 3 + k * 260) % 1100)} y={1300 - k * 4} s={0.8} ojos="feliz" boca="grande" seed={k} />)}
          {[0, 1, 2, 3].map((k) => <path key={'b' + k} transform={`translate(${200 + k * 180},${900 + Math.sin(f / 6 + k) * 30}) scale(${0.6 + 0.3 * Math.abs(Math.sin(f / 5 + k))})`} d="M0,-26 C3,-8 8,-3 26,0 C8,3 3,8 0,26 C-3,8 -8,3 -26,0 C-8,-3 -3,-8 0,-26 Z" fill="#fff6c0" />)}
        </Canal>
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // La cera no es mugre:
  const f = useCurrentFrame();
  const limpia = ip(f, [15, 45], [0, 1]);
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={560} cy={1080} s={ip(f, [0, 53], [1.4, 1.6])}>
        <Canal>
          {/* mancha de "mugre" que se convierte en guardia */}
          <g opacity={1 - limpia}><circle cx={560} cy={1080} r={110} fill="#6a5a3a" /><path d="M500,1020 l30,40 M600,1040 l-20,50" stroke="#3a2a1a" strokeWidth={10} /></g>
          <Cera x={560} y={1090} s={1.4 * (0.6 + 0.4 * limpia)} ojos={limpia > 0.5 ? 'feliz' : 'normal'} boca="grande" casco={limpia > 0.5} brazos={limpia > 0.5} />
          {limpia > 0.5 && <path transform="translate(720,920) scale(0.9)" d="M0,-26 C3,-8 8,-3 26,0 C8,3 3,8 0,26 C-3,8 -8,3 -26,0 C-8,-3 -3,-8 0,-26 Z" fill="#fff6c0" />}
        </Canal>
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // atrapa polvo, protege la piel y tiene sustancias que frenan bacterias.
  const f = useCurrentFrame();
  const escudo = f > 48, frena = f > 85;
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={ip(f, [0, 144], [420, 600])} cy={1080} s={ip(f, [0, 144], [1.15, 1.25])}>
        <Canal>
          {/* polvo que entra y queda pegado */}
          {[0, 1, 2].map((k) => { const x = lin(f, [0, 30 + k * 6], [-300, 220 + k * 60]); return <Polvo key={k} x={x} y={960 + k * 110} s={0.8} seed={k} />; })}
          <Cera x={300} y={1080} s={1.1} casco brazos ojos="feliz" boca="grande" />
          {/* escudo sobre la piel */}
          {escudo && <g opacity={pop(f, 48)}><path d="M440,1250 Q560,1220 680,1250" fill="none" stroke="#6ec8ff" strokeWidth={22} strokeLinecap="round" opacity={0.7} /><Cera x={560} y={1240} s={0.6} ojos="feliz" casco /></g>}
          {/* bacterias frenadas por chispitas */}
          {frena && [0, 1].map((k) => (
            <g key={k}>
              <Bacteria x={lin(f, [85, 120], [760, 700]) + k * 40} y={940 + k * 260} s={0.6} c="#7ed957" ojos="susto" boca="o" seed={k} />
              <path transform={`translate(${640 + k * 40},${980 + k * 240}) scale(${0.6 + 0.3 * Math.abs(Math.sin(f / 3 + k))})`} d="M0,-30 L8,-8 L30,0 L8,8 L0,30 L-8,8 L-30,0 L-8,-8 Z" fill="#ffd23f" stroke={INK} strokeWidth={3} />
              <path d={`M${600 + k * 40},${1020 + k * 240} L${660 + k * 40},${1080 + k * 240}`} stroke="#ffd23f" strokeWidth={8} strokeLinecap="round" />
            </g>
          ))}
        </Canal>
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // Y el canal del oído funciona como una banda transportadora:
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 108], [1180, 1150])} s={ip(f, [0, 108], [1.35, 1.25])}>
        {/* fábrica: banda transportadora real que se transforma en el canal */}
        <rect x={-400} y={-300} width={1880} height={2600} fill="#3a3050" />
        {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={-400 + i * 160} y={-300} width={80} height={1700} fill="#40365a" />)}
        <rect x={-400} y={1400} width={1880} height={900} fill="#2a2238" {...P} />
        <g transform="translate(0,1200)">
          <rect x={-200} y={-40} width={1480} height={80} rx={40} fill="#5a6a9a" {...P} />
          {Array.from({ length: 14 }).map((_, i) => <g key={i} transform={`translate(${-160 + i * 100},0) rotate(${-f * 6})`}><circle r={26} fill="#8a9ac8" stroke={INK} strokeWidth={4} /><line x1={-20} x2={20} y1={0} y2={0} stroke={INK} strokeWidth={4} /></g>)}
          {Array.from({ length: 8 }).map((_, i) => <rect key={'p' + i} x={1080 - ((f * 4 + i * 190) % 1500)} y={-64} width={120} height={24} rx={8} fill={PIEL_CANAL} stroke={INK} strokeWidth={4} />)}
        </g>
        {[0, 1, 2].map((k) => <Cera key={k} x={1000 - ((f * 4 + k * 380) % 1300)} y={1080} s={0.7} ojos="feliz" boca="grande" seed={k} />)}
        {/* flecha hacia afuera */}
        <g transform="translate(300,1400)" opacity={pop(f, 30)}>
          <circle r={110} fill="#7ed957" opacity={0.15} />
          <path d="M90,-30 L-20,-30 L-20,-70 L-100,0 L-20,70 L-20,30 L90,30 Z" fill="#7ed957" {...P} />
        </g>
        {/* oreja grande al fondo (salida) */}
        <Oreja x={-60} y={860} s={0.9} />
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // la piel crece hacia afuera y saca la cera poco a poco.
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={ip(f, [0, 115], [760, 260])} cy={1220} s={ip(f, [0, 115], [1.5, 1.4])}>
        <Canal banda={1.5}>
          {[0, 1].map((k) => <Cera key={k} x={lin(f, [0, 115], [740 - k * 220, 140 - k * 220])} y={1310} s={0.9} ojos="feliz" boca="sonrisa" seed={k} />)}
          {/* células de piel nuevas apareciendo junto al tímpano */}
          {[0, 1, 2].map((k) => <circle key={k} cx={880 - ((f + k * 30) % 90)} cy={1290 + k * 6} r={14} fill="#ffd0c0" stroke={INK} strokeWidth={3} opacity={0.9} />)}
        </Canal>
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // Cuando metes un cotonete, empujas la cera hacia el tímpano y se forma un tapón.
  const f = useCurrentFrame();
  const mete = ip(f, [20, 90], [0, 1]);
  const tapon = ip(f, [100, 125], [0, 1]);
  const [sx] = shake(f, tapon > 0 && tapon < 1 ? 6 : 0);
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540 + sx} cy={1080} s={ip(f, [0, 149], [1.0, 1.15])}>
        <Canal timpano={<Timpano x={960} y={1080} ojos={tapon > 0.5 ? 'susto' : 'normal'} boca={tapon > 0.5 ? 'o' : 'plana'} vibra={tapon} />}>
          <Cotonete x={lin(mete, [0, 1], [-260, 520])} y={1080} s={1.3} sucio={mete} />
          {/* las ceras se juntan en un tapón */}
          {tapon < 1 && [0, 1, 2, 3].map((k) => <Cera key={k} x={lin(mete, [0, 1], [360 + k * 60, 800 + (k % 2) * 30])} y={lin(mete, [0, 1], [960 + k * 80, 1000 + k * 50])} s={0.6} ojos="susto" boca="o" aplastada={mete * 0.6} seed={k} />)}
          {tapon > 0 && (
            <g transform={`translate(850,1080) scale(${pop(f, 100)})`}>
              <path d="M-80,-200 C20,-210 60,-120 60,0 C60,120 20,210 -80,200 C-120,120 -120,-120 -80,-200 Z" fill={CERA} {...P} />
              <path d="M-40,-160 C10,-120 20,120 -40,160" fill="none" stroke="#c8862a" strokeWidth={10} />
              <Ojitos x={-30} y={-20} sep={22} r={16} tipo="enojo" piel={CERA} />
              <Boquita x={-30} y={30} tipo="plana" w={14} />
            </g>
          )}
        </Canal>
        {tapon > 0.5 && <g transform="translate(300,560)" opacity={pop(f, 110)}><circle r={80} fill="#fff" {...P} /><path d="M-40,-10 Q-40,-50 0,-50 Q40,-50 40,-10 Q40,20 10,30 L10,50" fill="none" stroke={INK} strokeWidth={10} /><line x1={-50} y1={50} x2={50} y2={-50} stroke="#ff5a5a" strokeWidth={12} strokeLinecap="round" /></g>}
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // En un estudio de urgencias, casi la mitad de los tímpanos perforados por objetos fueron por cotonetes.
  const f = useCurrentFrame();
  const fase2 = f > 85;
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 182], [1040, 1080])} s={ip(f, [0, 182], [1.05, 1.15])}>
        <Urgencias>
          {!fase2 ? (
            <g>
              <Persona r={LUPE} x={300} y={1260} s={0.85} cabeza={{ boca: 'o', cejas: 'preocupado', mira: [1, 0] }} brazoD={{ e: [220, 60], m: [300, -40], mano: 'abierta' }} />
              <Persona r={GODIN} x={790} y={1290} s={0.85} cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [-1, 0], sudor: 1 }} brazoD={{ e: [220, 40], m: [150, -190], mano: 'abierta' }} />
              <g transform={`translate(${950},${1030}) scale(${pop(f, 20)})`}><circle r={60} fill="#ff3a3a" opacity={0.25 + 0.15 * Math.sin(f / 3)} /></g>
            </g>
          ) : (
            <g>
              {/* tímpano perforado gigante */}
              <Timpano x={360} y={1080} s={1.4} ojos="susto" boca="o" roto={ip(f, [85, 100], [0, 1])} />
              {/* barra comparativa: casi la mitad = cotonetes */}
              <g transform="translate(760,1080)">
                <rect x={-150} y={-280} width={300} height={560} rx={20} fill="#f4f1ea" {...P} />
                <rect x={-110} y={-240} width={220} height={480} rx={10} fill="#c8ccd8" stroke={INK} strokeWidth={4} />
                <rect x={-110} y={240 - 480 * 0.48 * ip(f, [100, 150], [0, 1])} width={220} height={480 * 0.48 * ip(f, [100, 150], [0, 1])} rx={10} fill="#ff8ac0" stroke={INK} strokeWidth={4} />
                <Cotonete x={0} y={120} s={0.55} r={-30} />
              </g>
            </g>
          )}
        </Urgencias>
      </Cam>
    </Stage>
  );
};

const P9: React.FC = () => { // Los otorrinos lo resumen así: no metas nada más chico que tu codo.
  const f = useCurrentFrame();
  const codo = f > 60;
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={ip(f, [0, 135], [520, 600])} cy={1040} s={ip(f, [0, 135], [1.15, 1.3])}>
        <Consultorio piso={1440}>
          <Persona r={LUPE} x={300} y={1260} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'picaro', mira: [1, 0] }}
            brazoD={codo ? { e: [230, -60], m: [120, -170], mano: 'puño' } : { e: [200, 60], m: [170, -150], mano: 'señala' }} />
          <EspejoFrontal x={300} y={1260 - 200 * 0.85 + 30} s={0.85} />
          {/* el Godín intentando meter el codo en su oído (imposible) */}
          <Persona r={GODIN} x={800} y={1290} s={0.85} cabeza={{ boca: codo ? 'dientes' : 'o', cejas: codo ? 'preocupado' : 'arriba', mira: [-0.6, 0], sudor: codo ? 1 : 0 }}
            brazoI={codo ? { e: [-120, -160 + Math.sin(f / 3) * 10], m: [40, -40], mano: 'abierta' } : undefined} />
          {codo && <g transform="translate(960,720)" opacity={pop(f, 62)}><circle r={70} fill="#fff" {...P} /><path d="M-30,-20 L30,40 M30,-20 L-30,40" stroke="#7ed957" strokeWidth={0} /><path d="M-26,0 l18,22 l34,-40" fill="none" stroke="#7ed957" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" /></g>}
          <g transform="translate(560,760)"><Cotonete x={0} y={0} s={0.5} r={30} /><line x1={-80} y1={-60} x2={80} y2={60} stroke="#ff5a5a" strokeWidth={14} strokeLinecap="round" /></g>
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P10: React.FC = () => { // Si sientes el oído tapado o te duele, ve al médico.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={ip(f, [0, 112], [560, 520])} cy={1040} s={ip(f, [0, 112], [1.15, 1.28])}>
        <Consultorio piso={1440}>
          <Persona r={LUPE} x={300} y={1260} s={0.85} cabeza={{ boca: 'sonrisa', mira: [1, 0] }} brazoD={{ e: [220, 40], m: [330, -40], mano: 'abierta' }} />
          <EspejoFrontal x={300} y={1290 - 200 * 0.85} s={0.85} />
          <Persona r={GODIN} x={790} y={1290} s={0.85} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [-1, 0] }} brazoD={{ e: [220, 40], m: [150, -190], mano: 'abierta' }} />
          {/* nubecita de oído tapado: ondas tachadas */}
          <g transform="translate(980,980)" opacity={pop(f, 10)}>{[0, 1, 2].map((k) => <path key={k} d={`M${k * 24},-40 q24,40 0,80`} fill="none" stroke="#fff" strokeWidth={8} opacity={0.4} />)}<line x1={-10} y1={-50} x2={70} y2={50} stroke="#ff5a5a" strokeWidth={10} strokeLinecap="round" /></g>
          <g transform={`translate(560,520) scale(${pop(f, 50)})`}>
            <circle r={100} fill="#fff" opacity={0.15} /><circle r={64} fill="#fff" {...P} />
            <path d="M-16,-44 L16,-44 L16,-16 L44,-16 L44,16 L16,16 L16,44 L-16,44 L-16,16 L-44,16 L-44,-16 L-16,-16 Z" fill="#e8453a" {...P} strokeWidth={5} />
          </g>
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P11: React.FC = () => { // Así que el cotonete, solo para la orejita de afuera.
  const f = useCurrentFrame();
  const guino = f > 100;
  const limpia = Math.sin(f / 5);
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={ip(f, [0, 153], [560, 540])} cy={ip(f, [0, 153], [1120, 1020])} s={ip(f, [0, 80, 153], [1.0, 1.25, 1.4])}>
        <Oficina mesaY={1440}>
          <Persona r={GODIN} x={540} y={1200} s={0.95} cabeza={{ boca: guino ? 'sonrisa' : 'grande', cejas: guino ? 'picaro' : 'normal', mira: [0, 0], ojoGuino: guino && f < 150 }}
            brazoD={{ e: [250, 40], m: [175 + limpia * 8, -175], mano: 'puño' }} />
          {/* cotonete limpiando solo la parte de afuera de la oreja */}
          <Cotonete x={720 + limpia * 8} y={1030} s={0.45} r={-60} />
          <circle cx={690} cy={1010} r={60} fill="#7ed957" opacity={0.15 + 0.1 * Math.abs(limpia)} />
          {guino && <path transform="translate(820,880) scale(0.9)" d="M0,-26 C3,-8 8,-3 26,0 C8,3 3,8 0,26 C-3,8 -8,3 -26,0 C-8,-3 -3,-8 0,-26 Z" fill="#fff6c0" />}
        </Oficina>
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [130, P2, 'barrido'], [240, P3, 'zoom'], [293, P4, 'iris'], [437, P5, 'destello'], [545, P6, 'empuje'],
  [660, P7, 'zoom'], [809, P8, 'barrido'], [991, P9, 'destello'], [1126, P10, 'fundido'], [1238, P11, 'destello'],
];
const CLAVES = ['cotonete', 'adentro', 'solos', 'mugre', 'polvo', 'bacterias', 'banda', 'afuera', 'tapón', 'cotonetes', 'codo', 'médico', 'afuera'];

export const Componente: React.FC = () => <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />;
