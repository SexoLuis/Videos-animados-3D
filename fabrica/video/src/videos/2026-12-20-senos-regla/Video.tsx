/**
 * ¿Por qué te duelen y se hinchan los senos antes de la regla? (2026-12-20, tanda extra pedida por el usuario).
 * Protagonista: Vale. Secundarias: Mariana (amiga), la Dra. Lupe; grupo de mujeres en el gimnasio.
 * Ciencia (Cleveland Clinic, Johns Hopkins): mastalgia cíclica, ~1 semana antes de la regla; ~70 % de las mujeres tendrá dolor
 * de senos alguna vez; receptores de estrógeno y progesterona; conductos y lóbulos crecen, retención de líquido; al bajar
 * las hormonas se va. Alivio y señales de alarma. Nada explícito: el interior se cuenta con un «árbol de conductos» esquemático.
 * Escenarios variados: recámara, parque, gimnasio, bodega, consultorio, cocina.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, rnd, mix, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Persona, CabezaPersona, REPARTO, Realce, Rasgos, pose, susto, rebote, salto } from '../../lib/Reparto';
import { Consultorio } from '../../lib/Invierno';
import { Parque } from '../../lib/Escenas2';
import { Recamara } from '../../lib/Escenarios';
import { Cocina, Gimnasio, CalendarioPared } from '../../lib/Lugares';
import { Cifra, Hormona, Cobija } from '../../lib/Utileria';
import { Ojitos, Boquita } from '../../lib/Cuerpo';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { Palomita, Tache } from '../../lib/Cancer';
import { LaminaDoc, Escala } from '../../lib/Anatomia';
import { RuedaCiclo } from '../../lib/Mujeres';
import { CurvasCiclo } from '../../lib/Ciencia';
import { BolsaCaliente, Pastilla } from '../../lib/Intimo';
import tiempos from './tiempos.json';

export const TOTAL = 2149;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const VALE: Rasgos = { ...REPARTO.deportista, ropa: 'sudadera', color: '#4ccf6a', colorS: '#36a852', color2: '#f4f1ea', manga: 'larga' };
const VALE_PIJ: Rasgos = { ...REPARTO.deportista, ropa: 'playera', color: '#ffb0d0', colorS: '#e890b0', manga: 'corta' };
const MARIANA: Rasgos = REPARTO.mariana;
const LUPE: Rasgos = REPARTO.doctora;
const EST = '#ff8ac0', PRO = '#8a7ae0';

// =============== utilería ===============
/** Brasier de caricatura en un gancho; aprieta 0-1 (prensa que lo estruja), deportivo = con soporte ancho */
const Brasier: React.FC<{ x: number; y: number; s?: number; aprieta?: number; deportivo?: boolean; ojos?: 'feliz' | 'susto' | 'enojo' | 'normal' }> = ({ x, y, s = 1, aprieta = 0, deportivo = false, ojos = 'normal' }) => {
  const f = useCurrentFrame();
  const sq = 1 - aprieta * 0.25 * (0.7 + 0.3 * Math.sin(f / 2));
  const c = deportivo ? '#4ccf6a' : '#ffb0d0';
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {/* gancho */}
      <path d="M0,-260 q0,-40 30,-40 q30,0 30,30" fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" />
      <path d="M0,-260 L-220,-170 L220,-170 Z" fill="none" stroke="#c8a060" strokeWidth={14} strokeLinejoin="round" />
      <g transform={`scale(${sq},1)`}>
        {[-1, 1].map((sg) => <path key={'t' + sg} d={`M${sg * 160},-170 L${sg * 120},-60`} stroke={c} strokeWidth={deportivo ? 34 : 14} strokeLinecap="round" />)}
        {[-1, 1].map((sg) => <path key={sg} d={`M0,0 Q${sg * 40},-80 ${sg * 130},-70 Q${sg * 200},-50 ${sg * 190},40 L0,40 Z`} fill={c} {...P} />)}
        {deportivo ? <rect x={-200} y={30} width={400} height={50} rx={16} fill={mix(c, '#000', 0.2)} {...P} strokeWidth={5} />
          : <path d="M-190,40 L190,40" stroke={INK} strokeWidth={8} />}
      </g>
      {aprieta > 0 && [-1, 1].map((sg) => (
        <g key={'p' + sg} transform={`translate(${sg * (210 * sq + 40)},-20)`}>
          <rect x={-30} y={-80} width={60} height={160} rx={10} fill="#8a9aa8" {...P} />
          <rect x={sg * 30} y={-14} width={sg * 120} height={28} fill="#5a6a78" {...P} strokeWidth={5} />
        </g>
      ))}
    </g>
  );
};

/** Árbol de conductos y lóbulos (esquema): estira 0-1, agranda 0-1, liquido 0-1 */
const Arbol: React.FC<{ x?: number; y?: number; s?: number; estira?: number; agranda?: number; liquido?: number; caras?: boolean; dolor?: number }> = ({ x = 540, y = 1080, s = 1, estira = 0, agranda = 0, liquido = 0, caras = true, dolor = 0 }) => {
  const f = useCurrentFrame();
  const w = 20 + estira * 14;
  const L = 1 + estira * 0.18;
  const ramas: [number, number][] = [[-260, -330], [-120, -420], [40, -440], [190, -380], [290, -250]];
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <defs><radialGradient id="srLob" cx="35%" cy="30%" r="70%"><stop offset="0" stopColor="#ffe0ec" /><stop offset="1" stopColor="#f08ab0" /></radialGradient></defs>
      {liquido > 0 && <ellipse cx={0} cy={-260} rx={420 + liquido * 30} ry={330 + liquido * 30} fill="#6ec8ff" opacity={0.15 * liquido} />}
      {/* tronco */}
      <path d={`M0,300 L0,40`} stroke={INK} strokeWidth={w + 14} strokeLinecap="round" />
      <path d={`M0,300 L0,40`} stroke="#ffd0dc" strokeWidth={w} strokeLinecap="round" />
      {ramas.map(([rx, ry], i) => {
        const ex = rx * L, ey = ry * L;
        const d = `M0,60 Q${ex * 0.2},${ey * 0.4} ${ex},${ey}`;
        return <g key={i}>
          <path d={d} fill="none" stroke={INK} strokeWidth={w * 0.8 + 12} strokeLinecap="round" />
          <path d={d} fill="none" stroke="#ffd0dc" strokeWidth={w * 0.8} strokeLinecap="round" />
          {estira > 0 && <path d={d} fill="none" stroke="#fff" strokeWidth={4} strokeDasharray="12 16" strokeDashoffset={-f * 3} opacity={0.6 * estira} />}
          {/* racimo de lóbulos */}
          {[[0, 0], [-40, -30], [40, -30], [0, -60], [-30, 30], [34, 28]].map(([dx, dy], k) => {
            const r = (26 + agranda * 16) * (1 + Math.sin(f / 8 + i + k) * 0.03 * (1 + agranda));
            return <circle key={k} cx={ex + dx * (1 + agranda * 0.5)} cy={ey + dy * (1 + agranda * 0.5)} r={r} fill="url(#srLob)" stroke={INK} strokeWidth={5} />;
          })}
          {caras && <g transform={`translate(${ex},${ey - 10}) scale(${0.45 + agranda * 0.15})`}><Ojitos sep={26} r={14} tipo={dolor > 0.5 ? 'susto' : 'feliz'} piel="#f8b0c8" /></g>}
        </g>;
      })}
      {liquido > 0 && Array.from({ length: 10 }).map((_, i) => {
        const a = i * 0.63 + f / 40;
        return <path key={i} transform={`translate(${Math.cos(a) * 360},${-260 + Math.sin(a) * 280})`} d="M0,-22 C12,-6 18,4 18,12 A18,18 0 0 1 -18,12 C-18,4 -12,-6 0,-22 Z" fill="#6ec8ff" stroke={INK} strokeWidth={4} opacity={liquido} />;
      })}
      {dolor > 0 && [[-300, -500], [320, -440], [0, -620]].map(([dx, dy], i) => <g key={'d' + i} transform={`translate(${dx},${dy}) scale(${dolor * (1 + Math.sin(f / 2 + i) * 0.1)})`}>
        <path d="M-10,-50 L22,-50 L8,-10 L30,-10 L-18,58 L-4,8 L-24,8 Z" fill="#ffd23f" stroke="#e8303a" strokeWidth={6} strokeLinejoin="round" /></g>)}
    </g>
  );
};

/** Célula con receptores (cerraduras) y llaves-hormona */
const CelulaReceptores: React.FC<{ llaves?: number; brilla?: number }> = ({ llaves = 0, brilla = 0 }) => {
  const f = useCurrentFrame();
  const recs = [-60, -20, 20, 60].map((g) => (g * Math.PI) / 180 - Math.PI / 2);
  return (
    <g>
      <defs><radialGradient id="srCel" cx="40%" cy="35%" r="70%"><stop offset="0" stopColor="#ffe6f0" /><stop offset="1" stopColor="#f0a0c0" /></radialGradient></defs>
      <ellipse cx={560} cy={1420} rx={330} ry={40} fill="#000" opacity={0.3} />
      <circle cx={540} cy={1160} r={340} fill="url(#srCel)" {...P} strokeWidth={8} />
      <circle cx={540} cy={1200} r={110} fill="#c878a8" {...P} />
      <g transform="translate(540,1200) scale(0.8)"><Ojitos sep={40} r={20} tipo={brilla > 0.5 ? 'feliz' : 'normal'} piel="#c878a8" /></g>
      {brilla > 0 && <circle cx={540} cy={1160} r={360} fill="#fff6a0" opacity={0.2 * brilla} />}
      {recs.map((a, i) => {
        const x = 540 + Math.cos(a) * 340, y = 1160 + Math.sin(a) * 340;
        const c = i % 2 ? PRO : EST;
        const k = Math.min(1, Math.max(0, llaves * 2 - i * 0.25));
        return <g key={i}>
          <g transform={`translate(${x},${y}) rotate(${(a * 180) / Math.PI + 90})`}>
            <rect x={-40} y={-30} width={80} height={60} rx={14} fill={c} {...P} strokeWidth={5} />
            <circle cx={0} cy={-6} r={10} fill={INK} /><rect x={-5} y={-6} width={10} height={24} fill={INK} />
          </g>
          {k > 0 && <g transform={`translate(${x + Math.cos(a) * 160 * (1 - k)},${y + Math.sin(a) * 160 * (1 - k)}) rotate(${(a * 180) / Math.PI + 90})`}>
            <circle cx={0} cy={-70} r={28} fill={c} {...P} strokeWidth={5} /><rect x={-8} y={-50} width={16} height={46} fill={c} {...P} strokeWidth={4} />
            <circle cx={0} cy={-70} r={10} fill="#fff" />
          </g>}
        </g>;
      })}
    </g>
  );
};

/** Esponja con cara: moja 0-1 (se hincha y gotea) */
const Esponja: React.FC<{ x: number; y: number; s?: number; moja?: number; exprime?: number }> = ({ x, y, s = 1, moja = 0, exprime = 0 }) => {
  const f = useCurrentFrame();
  const k = 1 + moja * 0.25 - exprime * 0.35;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={0} cy={170} rx={240} ry={24} fill="#000" opacity={0.25} />
      <g transform={`scale(${1 + (k - 1) * 0.5},${k})`}>
        <rect x={-200} y={-140} width={400} height={280} rx={40} fill={mix('#ffd23f', '#7ac8e8', moja * 0.4)} {...P} />
        {Array.from({ length: 14 }).map((_, i) => <ellipse key={i} cx={-150 + (i % 5) * 75 + rnd(i) * 20} cy={-90 + Math.floor(i / 5) * 80 + rnd(i + 3) * 20} rx={14} ry={10} fill="#d8a820" />)}
        <g transform="translate(0,10)"><Ojitos sep={50} r={20} tipo={exprime > 0.3 ? 'feliz' : moja > 0.5 ? 'susto' : 'normal'} piel="#ffd23f" /></g>
      </g>
      {(moja > 0.3 || exprime > 0) && Array.from({ length: 6 }).map((_, i) => {
        const p = ((f / 16 + i / 6) % 1);
        return <path key={i} transform={`translate(${-160 + i * 64},${150 + p * 200})`} d="M0,-20 C12,-6 16,4 16,12 A16,16 0 0 1 -16,12 C-16,4 -12,-6 0,-20 Z" fill="#6ec8ff" stroke={INK} strokeWidth={4} opacity={1 - p} />;
      })}
    </g>
  );
};

/** Caja de bodega */
const Caja: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = '#c89a5a' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-80} y={-70} width={160} height={140} rx={8} fill={c} {...P} />
    <path d="M-80,-30 L80,-30 M0,-70 L0,-30" stroke="#8a6a3a" strokeWidth={6} />
    <rect x={-24} y={-70} width={48} height={40} fill="#e8d0a0" opacity={0.7} />
  </g>
);

/** Bodega con estantes */
const Bodega: React.FC<{ llena?: number; children?: React.ReactNode }> = ({ llena = 0.5, children }) => (
  <g>
    <rect x={-400} y={-300} width={1880} height={2600} fill="#4a3a32" />
    {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={-400 + i * 180} y={-300} width={90} height={1800} fill="#54443a" />)}
    <rect x={-400} y={1440} width={1880} height={900} fill="#6a5a4a" {...P} />
    {[700, 1000, 1300].map((yy, j) => <g key={yy}>
      <rect x={40} y={yy} width={1000} height={20} fill="#8a6a4a" {...P} strokeWidth={5} />
      {Array.from({ length: Math.round(llena * 6) }).map((_, i) => <Caja key={i} x={120 + i * 160} y={yy - 70} s={0.9} c={['#c89a5a', '#d8aa6a', '#b88a4a'][(i + j) % 3]} />)}
    </g>)}
    {[60, 1020].map((x) => <rect key={x} x={x - 10} y={600} width={20} height={850} fill="#6a4a30" {...P} strokeWidth={5} />)}
    {children}
  </g>
);

/** Tarjeta */
const Tarjeta: React.FC<{ x: number; y: number; s: number; c?: string; children: React.ReactNode }> = ({ x, y, s, c = '#fff7ea', children }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-170} y={-170} width={340} height={340} rx={44} fill={c} {...P} strokeWidth={8} />
    <rect x={-150} y={-152} width={300} height={24} rx={12} fill="#fff" opacity={0.6} />
    {children}
  </g>
);

const Rayo: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x},${y}) scale(${s * (1 + Math.sin(f / 2) * 0.1)})`}><circle r={70} fill="#ff3a3a" opacity={0.2} />
    <path d="M-10,-70 L30,-70 L10,-14 L40,-14 L-24,80 L-6,10 L-34,10 Z" fill="#ffd23f" stroke="#e8303a" strokeWidth={8} strokeLinejoin="round" /></g>;
};

/** Ícono de mujer (para el 7 de cada 10) */
const Mujer: React.FC<{ x: number; y: number; s?: number; c: string }> = ({ x, y, s = 1, c }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <circle cx={0} cy={-70} r={34} fill={c} {...P} strokeWidth={5} />
    <path d="M-50,90 L-30,-20 Q0,-36 30,-20 L50,90 Z" fill={c} {...P} strokeWidth={5} />
  </g>
);

// =============== planos ===============
const P1: React.FC = () => { // ¿Por qué te duelen y se hinchan los senos…
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1000} s={ip(f, [0, 56], [1.0, 1.08])}>
        <Recamara hora={0.3}>
          <Persona r={VALE_PIJ} x={540} y={1020} s={0.95} mov={susto(f, 20)} cabeza={f < 20 ? { boca: 'bostezo', cejas: 'cansado', parpado: 0.4 } : { boca: 'ondulada', cejas: 'preocupado', sudor: 1 }} {...pose('cruzados', f)} />
        </Recamara>
      </Cam>
      {f > 22 && <Rayo x={540 + 150} y={1020 + 100} s={0.6 * pop(f, 22)} />}
    </Stage>
  );
};

const P2: React.FC = () => { // …antes de la regla? (zoom extremo al ciclo)
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="vino">
      <Cam cx={540} cy={1060} s={ip(f, [0, 16], [2.4, 1.0])}>
        <RuedaCiclo x={540} y={1060} s={1.5} dia={ip(f, [0, 30], [18, 25])} ojos="susto" />
      </Cam>
      <Impacto x={540} y={1060} t={f / 14} r={320} />
      <Callout x={540 + 240} y={1060 - 120} tx={760} ty={600} t="Antes de la regla" o={lin(f, [10, 18], [0, 1])} s={1.0} />
    </LaminaDoc>
  );
};

const P3: React.FC = () => { // Culpa de dos hormonas que los ponen en modo bodega.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 96], [1.0, 1.1])}>
        <Bodega llena={ip(f, [0, 90], [0.3, 1])}>
          <Hormona x={ip(f, [0, 40], [-100, 330])} y={1320} s={0.9} c={EST} acc="corona" baila={1} />
          <Hormona x={ip(f, [10, 50], [1200, 760])} y={1320} s={0.9} c={PRO} acc="casco" baila={1} seed={3} />
          <Caja x={ip(f, [0, 40], [-100, 330]) + 90} y={1220} s={0.7} />
          <Caja x={ip(f, [10, 50], [1200, 760]) - 90} y={1220} s={0.7} c="#d8aa6a" />
        </Bodega>
      </Cam>
      <Callout x={330} y={1300} tx={200} ty={1600} t="Estrógeno" o={lin(f, [20, 30], [0, 1])} s={1.0} />
      <Callout x={760} y={1300} tx={640} ty={1620} t="Progesterona" o={lin(f, [40, 50], [0, 1])} s={1.0} />
    </Stage>
  );
};

const P4: React.FC = () => { // Pasa casi siempre la semana antes de que baje:
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="petroleo">
      <RuedaCiclo x={540} y={900} s={1.1 * pop(f, 0)} dia={ip(f, [0, 80], [20, 27])} />
      {/* semana resaltada */}
      {Array.from({ length: 7 }).map((_, i) => (
        <g key={i} transform={`translate(${150 + i * 130},1420) scale(${pop(f, 10 + i * 4)})`}>
          <rect x={-55} y={-55} width={110} height={110} rx={16} fill={i < 6 ? '#ff8ac0' : '#e8323c'} {...P} strokeWidth={5} />
          {i < 6 && <g transform="scale(0.4)"><Rayo x={0} y={0} s={0.9} /></g>}
        </g>
      ))}
      <Callout x={150} y={1420} tx={260} ty={1620} t="7 días antes" o={lin(f, [40, 50], [0, 1])} s={1.0} />
    </LaminaDoc>
  );
};

const P5: React.FC = () => { // el brasier aprieta,
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="vino">
      <Brasier x={540} y={1100} s={1.4 * pop(f, 0)} aprieta={lin(f, [8, 20], [0, 1])} ojos={f > 14 ? 'enojo' : 'normal'} />
    </LaminaDoc>
  );
};

const P6: React.FC = () => { // abrazar duele
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso">
      <Cam cx={540} cy={1020} s={1.0}>
        <Parque camino={1500}>
          <Persona r={MARIANA} x={ip(f, [0, 16], [900, 720])} y={1000} s={0.8} mov={rebote(f, 1, 0.4)} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [-1, 0] }} {...pose('celebra', f)} />
          <Persona r={VALE} x={360} y={1000} s={0.8} mov={f > 18 ? susto(f, 18) : undefined} cabeza={{ boca: f > 18 ? 'o' : 'sonrisa', cejas: f > 18 ? 'preocupado' : 'normal', mira: [1, 0], sudor: f > 18 ? 1 : 0 }}
            brazoI={{ e: [-200, 200], m: [-60, 300] }} brazoD={{ e: [220, 40], m: [320, -60], mano: 'abierta' }} />
          <rect x={-400} y={1340} width={1880} height={700} fill="#4a8a3a" {...P} />
          {Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={-300 + i * 120} cy={1340} r={60} fill="#5aa04a" {...P} strokeWidth={5} />)}
        </Parque>
      </Cam>
      {f > 18 && <Rayo x={360} y={740} s={0.7 * pop(f, 18)} />}
    </Stage>
  );
};

const P7: React.FC = () => { // y hasta dormir boca abajo es misión imposible.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1000} s={ip(f, [0, 94], [1.0, 1.1])}>
        <Recamara hora={2}>
          <Persona r={VALE_PIJ} x={540} y={1020} s={0.85} mov={f > 30 ? salto(f, 30, 120) : undefined} cabeza={{ boca: f > 30 ? 'abierta' : 'bostezo', cejas: f > 30 ? 'arriba' : 'cansado', parpado: f > 30 ? 0 : 0.5 }} {...pose(f > 30 ? 'encoge' : 'reposo', f)} />
          <Cobija y={1250} c="#3f6fae" />
        </Recamara>
      </Cam>
      {/* ícono: persona boca abajo tachada */}
      <g transform={`translate(800,640) scale(${pop(f, 10)})`}>
        <rect x={-130} y={-80} width={260} height={160} rx={30} fill="#fff7ea" {...P} />
        <circle cx={-70} cy={10} r={26} fill={VALE.piel} {...P} strokeWidth={5} />
        <rect x={-40} y={-10} width={140} height={40} rx={18} fill={VALE_PIJ.color} {...P} strokeWidth={5} />
        <path d="M-110,50 L110,50" stroke={INK} strokeWidth={6} />
        <Tache x={110} y={-70} s={0.7} />
      </g>
    </Stage>
  );
};

const P8: React.FC = () => { // Y no le pasa solo a unas cuantas.
  const f = useCurrentFrame();
  const gente: Rasgos[] = [REPARTO.ana, REPARTO.ximena, VALE, REPARTO.mariana, REPARTO.pareja];
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={1000} s={1.0}>
        <Gimnasio piso={1480}>
          {gente.map((r, i) => <Persona key={i} r={r} x={120 + i * 210} y={1040 + (i % 2) * 30} s={0.5} mov={rebote(f, 0.8, 0.5)} cabeza={{ boca: 'ondulada', cejas: 'preocupado' }} {...pose('cruzados', f)} />)}
        </Gimnasio>
      </Cam>
    </Stage>
  );
};

const P9: React.FC = () => { // Según la Clínica Cleveland, unas siete de cada diez mujeres tendrán dolor de senos en algún momento.
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="noche">
      {Array.from({ length: 10 }).map((_, i) => (
        <Mujer key={i} x={160 + (i % 5) * 190} y={820 + Math.floor(i / 5) * 300} s={1.1 * pop(f, i * 4)} c={i < 7 && f > 60 + i * 6 ? EST : '#c8ccd8'} />
      ))}
      <Cifra x={540} y={1580} texto={f > 100 ? '7 de 10' : ''} s={0.55 * pop(f, 100)} />
    </LaminaDoc>
  );
};

const P10: React.FC = () => { // ¿Qué está pasando por dentro? (zoom extremo al interior)
  const f = useCurrentFrame();
  if (f < 16) {
    return (
      <Stage fondo="grisMorado" bokeh={false}>
        <Cam cx={540} cy={ip(f, [0, 16], [1000, 1040 - 200 * 0.9])} s={ip(f, [0, 16], [1.0, 3.6])}>
          <Gimnasio piso={1480}><Persona r={VALE} x={540} y={1040} s={0.9} cabeza={{ boca: 'o', cejas: 'arriba' }} {...pose('reposo', f)} /></Gimnasio>
        </Cam>
        <rect width={1080} height={1920} fill="#fff" opacity={lin(f, [10, 16], [0, 0.8])} />
      </Stage>
    );
  }
  const g = f - 16;
  return (
    <LaminaDoc tono="vino">
      <Cam cx={540} cy={1000} s={ip(g, [0, 20], [1.6, 1.0])}>
        <Arbol x={540} y={1200} s={1.0} />
      </Cam>
      <Impacto x={540} y={1000} t={g / 12} r={300} c="#fff6a0" />
      <Escala texto="esquema" o={lin(g, [0, 8], [0, 1])} />
    </LaminaDoc>
  );
};

const P11: React.FC = () => { // Tus senos tienen receptores para dos hormonas:
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="petroleo">
      <Cam cx={540} cy={ip(f, [0, 80], [1160, 1080])} s={ip(f, [0, 80], [1.0, 1.15])}>
        <CelulaReceptores llaves={0} />
      </Cam>
      <Callout x={540 + 170} y={1160 - 300} tx={760} ty={560} t="Receptores" o={lin(f, [16, 26], [0, 1])} s={1.1} />
      <Escala texto="10 µm" o={lin(f, [0, 8], [0, 1])} />
    </LaminaDoc>
  );
};

const P12: React.FC = () => { // el estrógeno y la progesterona.
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="petroleo">
      <CelulaReceptores llaves={ip(f, [0, 50], [0, 1])} brilla={lin(f, [40, 60], [0, 1])} />
      <Hormona x={200} y={620} s={0.6} c={EST} acc="corona" baila={1} />
      <Hormona x={880} y={620} s={0.6} c={PRO} acc="casco" baila={1} seed={2} />
      <Callout x={200} y={660} tx={200} ty={1660} t="Estrógeno" o={lin(f, [4, 12], [0, 1])} s={1.0} />
      <Callout x={880} y={660} tx={880} ty={1660} t="Progesterona" o={lin(f, [26, 34], [0, 1])} s={0.95} />
    </LaminaDoc>
  );
};

const P13: React.FC = () => { // Después de la ovulación, estas hormonas suben.
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="ambar">
      <rect x={90} y={720} width={900} height={820} rx={40} fill="#fffaf0" {...P} />
      <CurvasCiclo x={170} y={1420} w={760} h={560} t={ip(f, [0, 70], [0.4, 1])} dia={ip(f, [0, 80], [14, 22])} />
      <Callout x={170 + 760 * 14 / 28} y={1000} tx={420} ty={600} t="Ovulación" o={lin(f, [4, 12], [0, 1])} s={1.0} />
    </LaminaDoc>
  );
};

const P14: React.FC = () => { // El estrógeno estira los conductos de la leche
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="vino">
      <Cam cx={540} cy={1000} s={1.0}>
        <Arbol x={540} y={1200} estira={ip(f, [6, 60], [0, 1])} />
        <Hormona x={200} y={ip(f, [0, 40], [1500, 1350])} s={0.5} c={EST} acc="corona" baila={1} />
      </Cam>
      <Callout x={540} y={1150} tx={700} ty={1560} t="Conductos" o={lin(f, [12, 20], [0, 1])} s={1.1} />
    </LaminaDoc>
  );
};

const P15: React.FC = () => { // y la progesterona agranda las glándulas.
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="vino">
      <Cam cx={ip(f, [0, 72], [540, 460])} cy={ip(f, [0, 72], [1000, 820])} s={ip(f, [0, 72], [1.0, 1.4])}>
        <Arbol x={540} y={1200} estira={1} agranda={ip(f, [4, 60], [0, 1])} />
        <Hormona x={880} y={1400} s={0.5} c={PRO} acc="casco" baila={1} />
      </Cam>
      <Callout x={540 + (540 - 120 * 1.18 - ip(f, [0, 72], [540, 460])) * ip(f, [0, 72], [1.0, 1.4])} y={960 + (1200 - 420 * 1.18 - ip(f, [0, 72], [1000, 820])) * ip(f, [0, 72], [1.0, 1.4])}
        tx={300} ty={1500} t="Lóbulos" o={lin(f, [16, 24], [0, 1])} s={1.1} />
    </LaminaDoc>
  );
};

const P16: React.FC = () => { // Además, el tejido retiene líquido, como una esponja.
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="petroleo">
      <Arbol x={320} y={1040} s={0.5} estira={1} agranda={1} liquido={lin(f, [6, 30], [0, 1])} />
      <Esponja x={760} y={1150} s={0.8 * pop(f, 30)} moja={lin(f, [36, 80], [0, 1])} />
      <Callout x={320} y={900} tx={420} ty={600} t="Retiene líquido" o={lin(f, [14, 22], [0, 1])} s={1.05} />
    </LaminaDoc>
  );
};

const P17: React.FC = () => { // Resultado: senos más grandes, pesados y sensibles.
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor">
      <Tarjeta x={290} y={780} s={pop(f, 0)}>
        {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b], i) => <path key={i} d={`M${a * 30},${b * 30} L${a * 110},${b * 110} M${a * 110},${b * 70} L${a * 110},${b * 110} L${a * 70},${b * 110}`} fill="none" stroke={EST} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />)}
      </Tarjeta>
      <Tarjeta x={790} y={780} s={pop(f, 14)}>
        <path d="M-90,-60 L90,-60 L120,110 L-120,110 Z" fill="#4a4a5a" {...P} /><rect x={-40} y={-100} width={80} height={46} rx={20} fill="none" stroke={INK} strokeWidth={16} />
        <path d="M0,-20 L0,60 M-30,30 L0,66 L30,30" fill="none" stroke="#ffd23f" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
      </Tarjeta>
      <Tarjeta x={540} y={1280} s={pop(f, 40)}><Rayo x={0} y={0} s={1.3} /></Tarjeta>
    </Stage>
  );
};

const P18: React.FC = () => { // Y cuando llega la regla, las hormonas bajan,
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="ambar">
      <rect x={90} y={720} width={900} height={820} rx={40} fill="#fffaf0" {...P} />
      <CurvasCiclo x={170} y={1420} w={760} h={560} t={1} dia={ip(f, [0, 70], [22, 27.5])} />
      <Hormona x={ip(f, [0, 70], [700, 900])} y={ip(f, [0, 70], [900, 1340])} s={0.4} c={EST} acc="corona" ojos="feliz" rot={30} />
      <Hormona x={ip(f, [6, 70], [620, 820])} y={ip(f, [6, 70], [940, 1360])} s={0.4} c={PRO} acc="casco" ojos="feliz" rot={30} />
    </LaminaDoc>
  );
};

const P19: React.FC = () => { // el líquido se va y el dolor desaparece…
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="petroleo">
      <Arbol x={320} y={1060} s={0.5} estira={ip(f, [0, 60], [1, 0])} agranda={ip(f, [0, 60], [1, 0])} liquido={ip(f, [0, 40], [1, 0])} />
      <Esponja x={760} y={1150} s={0.8} moja={0} exprime={lin(f, [0, 30], [0, 1])} />
      {f > 50 && <Palomita x={540} y={640} s={pop(f, 50) * 1.2} />}
    </LaminaDoc>
  );
};

const P20: React.FC = () => { // hasta el próximo mes.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1000} s={1.0}>
        <Recamara hora={2}>
          <CalendarioPared x={540} y={820} s={1.0} cara mira={Math.sin(f / 6)} hojas={1} />
        </Recamara>
      </Cam>
      <g transform={`translate(860,1300) rotate(${f * 6})`}><RuedaCiclo x={0} y={0} s={0.5} dia={(f / 2) % 28} /></g>
    </Stage>
  );
};

const P21: React.FC = () => { // Para aliviarlo: un brasier que sujete bien,
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="petroleo">
      <Brasier x={540} y={1100} s={1.4 * pop(f, 0)} deportivo ojos="feliz" />
      {f > 40 && <Palomita x={860} y={680} s={pop(f, 40)} />}
      <Callout x={540} y={1160} tx={620} ty={1520} t="Buen soporte" o={lin(f, [30, 40], [0, 1])} s={1.05} />
    </LaminaDoc>
  );
};

const P22: React.FC = () => { // compresas tibias o frías
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="ambar">
      <BolsaCaliente x={320} y={1060} s={1.3 * pop(f, 0)} r={-10} />
      <g transform={`translate(760,1060) scale(${1.2 * pop(f, 20)}) rotate(10)`}>
        <rect x={-120} y={-90} width={240} height={180} rx={40} fill="#9ad8ff" {...P} />
        {[[-50, -30], [40, -40], [0, 30]].map(([a, b], i) => <path key={i} transform={`translate(${a},${b})`} d="M0,-20 L0,20 M-17,-10 L17,10 M-17,10 L17,-10" stroke="#fff" strokeWidth={6} strokeLinecap="round" />)}
        <g transform="translate(0,40) scale(0.7)"><Ojitos sep={40} r={16} tipo="feliz" piel="#9ad8ff" /></g>
      </g>
    </LaminaDoc>
  );
};

const P23: React.FC = () => { // y, si hace falta, un analgésico.
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="noche">
      <Pastilla x={430} y={1060} s={1.3 * pop(f, 0)} r={-15} />
      <g transform={`translate(800,1100) scale(${pop(f, 14)})`}>
        <path d="M-70,-110 L70,-110 L56,110 L-56,110 Z" fill="#dff4ff" fillOpacity={0.7} {...P} />
        <path d="M-62,-20 L62,-20 L56,110 L-56,110 Z" fill="#6ec8ff" />
      </g>
    </LaminaDoc>
  );
};

const P24: React.FC = () => { // Pero ojo: si sientes una bolita,
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1000} s={1.0}>
        <Consultorio piso={1420}>
          <Persona r={LUPE} x={380} y={1000} s={0.85} cabeza={{ boca: 'plana', cejas: 'arriba', mira: [1, 0] }} {...pose('señala', f)} />
        </Consultorio>
      </Cam>
      {/* lupa sobre una bolita (canica) */}
      <g transform={`translate(780,760) scale(${pop(f, 8)})`}>
        <circle r={130} fill="#bfe6ff" fillOpacity={0.4} stroke={INK} strokeWidth={14} />
        <circle r={30} fill="#f08ab0" stroke={INK} strokeWidth={5} /><circle cx={-10} cy={-10} r={8} fill="#fff" opacity={0.7} />
        <path d="M92,92 L200,200" stroke="#8a5a3a" strokeWidth={34} strokeLinecap="round" />
      </g>
    </Stage>
  );
};

const P25: React.FC = () => { // el dolor está en un solo punto y no se va,
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="vino">
      <g transform={`translate(540,1000) scale(${pop(f, 0)})`}>
        {[260, 190, 120, 50].map((r, i) => <circle key={r} r={r} fill={i % 2 ? '#fff' : '#e8323c'} {...P} />)}
      </g>
      <g transform={`translate(540,${ip(f, [0, 16], [600, 980])})`}><path d="M0,0 L-30,-80 A40,40 0 1 1 30,-80 Z" fill="#ffd23f" {...P} /></g>
      <g transform="translate(820,1450)"><circle r={90} fill="#fff6e6" {...P} /><line x1={0} y1={0} x2={0} y2={-64} stroke={INK} strokeWidth={8} strokeLinecap="round" transform={`rotate(${f * 8})`} /><circle r={10} fill={INK} /></g>
      <Callout x={540} y={1000} tx={300} ty={1500} t="Un solo punto" o={lin(f, [16, 24], [0, 1])} s={1.05} />
    </LaminaDoc>
  );
};

const P26: React.FC = () => { // o notas alguna secreción, ve al médico.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1000} s={1.0}>
        <Consultorio piso={1420}>
          <Persona r={LUPE} x={720} y={1000} s={0.85} mov={rebote(f, 0.4, 0.3)} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-1, 0] }} {...pose('saluda', f)} />
          <Persona r={VALE} x={ip(f, [30, 60], [-120, 320])} y={1000} s={0.85} mov={rebote(f, 1.2, 0.5)} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [1, 0] }} {...pose('reposo', f)} />
        </Consultorio>
      </Cam>
      <g transform={`translate(300,620) scale(${pop(f, 0) * 0.8})`}><path d="M0,-80 C40,-30 64,6 64,34 A64,64 0 0 1 -64,34 C-64,6 -40,-30 0,-80 Z" fill="#f4ecd8" {...P} /></g>
    </Stage>
  );
};

const P27: React.FC = () => { // Así que no estás exagerando:
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1000} s={ip(f, [0, 51], [1.0, 1.08])}>
        <Cocina barraY={1400}>
          <Persona r={VALE} x={540} y={1040} s={0.95} cabeza={{ boca: 'sonrisa', cejas: 'arriba' }} {...pose('encoge', f)} />
        </Cocina>
        <g transform="translate(780,1330)"><rect x={-50} y={-70} width={100} height={110} rx={20} fill="#ff8ac0" {...P} /><path d="M50,-40 q40,0 30,40 q-6,20 -30,20" fill="none" stroke={INK} strokeWidth={10} />
          {[0, 1].map((k) => <path key={k} d={`M${-20 + k * 30},-90 q-14,-20 0,-40`} fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.6} />)}</g>
      </Cam>
    </Stage>
  );
};

const P28: React.FC = () => { // son tus senos haciendo inventario. (remate)
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 118], [1060, 980])} s={ip(f, [0, 118], [1.0, 1.15])}>
        <Bodega llena={1}>
          <Hormona x={300} y={1320} s={0.8} c={EST} acc="lentes" baila={0.5} />
          <Hormona x={540} y={1320} s={0.8} c={PRO} acc="casco" baila={0.5} seed={2} />
          {/* tabla de inventario */}
          <g transform="translate(420,1250) rotate(-10)"><rect x={-50} y={-70} width={100} height={130} rx={8} fill="#c8a060" {...P} strokeWidth={5} /><rect x={-36} y={-50} width={72} height={96} fill="#fff" />
            {[0, 1, 2].map((k) => <path key={k} d={`M-26,${-34 + k * 28} l10,10 l18,-18`} fill="none" stroke="#3fb85a" strokeWidth={6} opacity={f > 20 + k * 20 ? 1 : 0} />)}</g>
          <Persona r={VALE} x={820} y={1080} s={0.8} cabeza={f > 60 ? { boca: 'sonrisa', cejas: 'picaro', ojoGuino: true } : { boca: 'sonrisa', cejas: 'arriba', mira: [-1, 0] }} {...pose(f > 60 ? 'pulgar' : 'jarras', f)} />
        </Bodega>
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [56, P2, 'zoom'], [96, P3, 'destello'], [192, P4, 'barrido'], [275, P5, 'zoom'], [315, P6, 'barrido'], [348, P7, 'fundido'], [442, P8, 'barrido'],
  [500, P9, 'iris'], [677, P10, 'zoom'], [730, P11, 'empuje'], [810, P12, 'fundido'], [876, P13, 'barrido'], [958, P14, 'zoom'], [1035, P15, 'empuje'],
  [1107, P16, 'iris'], [1208, P17, 'destello'], [1332, P18, 'barrido'], [1406, P19, 'fundido'], [1488, P20, 'barrido'], [1536, P21, 'destello'], [1622, P22, 'barrido'],
  [1668, P23, 'iris'], [1740, P24, 'destello'], [1809, P25, 'zoom'], [1890, P26, 'barrido'], [1980, P27, 'fundido'], [2031, P28, 'iris'],
];
const CLAVES = ['senos', 'bodega.', 'semana', 'aprieta,', 'abrazar', 'imposible.', 'cuantas.', 'siete', 'dentro?', 'receptores', 'progesterona.', 'ovulación,',
  'estira', 'agranda', 'esponja.', 'pesados', 'bajan,', 'desaparece…', 'próximo', 'brasier', 'compresas', 'analgésico.', 'bolita,', 'punto', 'secreción,',
  'exagerando:', 'inventario.'];

export const Componente: React.FC = () => (
  <Realce>
    <Caricatura>
      <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />
    </Caricatura>
  </Realce>
);
