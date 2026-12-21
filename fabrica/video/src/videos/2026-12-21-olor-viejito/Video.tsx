/**
 * ¿Por qué las personas mayores tienen ese olor a viejito y desde qué edad empieza? (2026-12-21, guion del usuario, 1:10).
 * Protagonista: Don Beto (abuelo). Secundarios: Tito (nieto), Kevin (el joven que huele peor) y la Dra. Lupe.
 * Ciencia: Haze et al. 2001 (2-nonenal solo en ≥40 años; 22 personas; oxidación de ácidos grasos omega-7 del sebo);
 * Mitro et al. 2012 (el olor de los mayores se reconoce y se califica menos desagradable que el de jóvenes).
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, rnd, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Persona, REPARTO, Realce, Rasgos, pose, susto, rebote, salto } from '../../lib/Reparto';
import { Sala, Consultorio } from '../../lib/Invierno';
import { Laboratorio, Cocina, Gimnasio } from '../../lib/Lugares';
import { Bano, Parque, Lab3D } from '../../lib/Escenas2';
import { Recamara, Comedor } from '../../lib/Escenarios';
import { Cifra } from '../../lib/Utileria';
import { Ojitos, Boquita } from '../../lib/Cuerpo';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { Tache, Palomita } from '../../lib/Cancer';
import { LaminaDoc, Escala, PielReal, Carita } from '../../lib/Anatomia';
import { Ejes, Etiq } from '../../lib/Ciencia';
import { Bola, H2O } from '../2026-12-17-nervios-bano/Video';
import tiempos from './tiempos.json';

export const TOTAL = 2100;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const BETO: Rasgos = { ...REPARTO.beto, ropa: 'sueter', color: '#c8a878', colorS: '#a8885a', color2: '#7a9ac8', manga: 'larga', arrugas: true, barba: '#d8d8dc', pelo: '#d8d8dc', peloBrillo: '#fff' };
const BETO_TOALLA: Rasgos = { ...BETO, ropa: 'albornoz', color: '#f4f6f8', colorS: '#d0d8e0', color2: '#6ec8ff' };
const BETO_JOVEN: Rasgos = { ...REPARTO.beto, peinado: 'copete', pelo: '#2a1a14', peloBrillo: '#4a3226', barba: '#2a1a14', complexion: 'normal' };
const TITO: Rasgos = REPARTO.nino;
const KEVIN: Rasgos = { ...REPARTO.kevin, ropa: 'tirantes', color: '#3a3a4c', colorS: '#2a2a36', manga: 'ninguna' };
const LUPE: Rasgos = REPARTO.doctora;
const SEBO = '#ffd86a', OLOR = '#b8d84a', OXI = '#ff4a4a';

// =============== utilería ===============
/** Nubecita de olor (ondas verdosas que suben) */
const Olor: React.FC<{ x: number; y: number; s?: number; o?: number; c?: string }> = ({ x, y, s = 1, o = 1, c = OLOR }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      {[-50, 0, 50].map((dx, i) => <g key={i} transform={`translate(0,${-((f * 2 + i * 20) % 60)})`} opacity={1 - ((f * 2 + i * 20) % 60) / 80}>
        <path d={`M${dx},0 q-18,-25 0,-50 q18,-25 0,-50`} fill="none" stroke={INK} strokeWidth={16} strokeLinecap="round" />
        <path d={`M${dx},0 q-18,-25 0,-50 q18,-25 0,-50`} fill="none" stroke={c} strokeWidth={9} strokeLinecap="round" />
      </g>)}
    </g>
  );
};

/** Molécula de 2-nonenal: cadena de 9 carbonos en zigzag, doble enlace en C2 y grupo aldehído (C=O) con carita */
const Nonenal: React.FC<{ x: number; y: number; s?: number; r?: number; cara?: boolean; o?: number }> = ({ x, y, s = 1, r = 0, cara = true, o = 1 }) => {
  const f = useCurrentFrame();
  const pts = Array.from({ length: 9 }).map((_, i) => [i * 52, i % 2 ? -30 : 0] as [number, number]);
  return (
    <g transform={`translate(${x},${y}) rotate(${r + Math.sin(f / 10) * 3}) scale(${s})`} opacity={o}>
      <path d={pts.map(([px, py], i) => `${i ? 'L' : 'M'}${px},${py}`).join(' ')} fill="none" stroke={INK} strokeWidth={12} />
      <path d="M52,-30 L104,0" fill="none" stroke={INK} strokeWidth={12} transform="translate(0,-10)" />
      <path d="M0,0 L-34,-44" stroke={INK} strokeWidth={10} /><path d="M-8,6 L-42,-38" stroke={INK} strokeWidth={10} />
      {pts.map(([px, py], i) => <Bola key={i} x={px} y={py} r={20} c="#4a4a58" />)}
      <Bola x={-40} y={-50} r={24} c="#ff4a5a" />
      {cara && <Carita x={-40} y={-52} k={0.55} ojos="feliz" boca="sonrisa" piel="#ff4a5a" />}
    </g>
  );
};

/** Ácido graso omega-7 (palmitoleico): cadena de 16 con un codo (doble enlace) */
const Omega7: React.FC<{ x: number; y: number; s?: number; r?: number; roto?: number; cara?: boolean }> = ({ x, y, s = 1, r = 0, roto = 0, cara = true }) => {
  const pts = Array.from({ length: 16 }).map((_, i) => {
    const codo = i > 9 ? (i - 9) * 18 : 0;
    return [i * 30, (i % 2 ? -16 : 0) + codo] as [number, number];
  });
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
      {pts.slice(0, -1).map(([px, py], i) => {
        const [qx, qy] = pts[i + 1];
        const sep = i === 9 ? roto * 60 : 0;
        return <line key={i} x1={px + (i >= 9 ? sep : 0)} y1={py + (i >= 9 ? sep * 0.6 : 0)} x2={qx + (i + 1 > 9 ? sep : 0)} y2={qy + (i + 1 > 9 ? sep * 0.6 : 0)} stroke={roto > 0 && i === 9 ? 'none' : INK} strokeWidth={7} />;
      })}
      {pts.map(([px, py], i) => <circle key={i} cx={px + (i > 9 ? roto * 60 : 0)} cy={py + (i > 9 ? roto * 36 : 0)} r={11} fill={i === 0 ? '#ff4a5a' : SEBO} stroke={INK} strokeWidth={3} />)}
      {cara && <Carita x={0} y={-30} k={0.5} ojos={roto > 0 ? 'susto' : 'feliz'} boca={roto > 0 ? 'o' : 'sonrisa'} piel="#ff4a5a" />}
    </g>
  );
};

/** Oxígeno villano (O2: dos bolitas rojas con antifaz y cejas de enojo) */
const Oxigeno: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y + Math.sin(f / 4 + x) * 8}) rotate(${r}) scale(${s})`}>
      <circle r={70} fill={OXI} opacity={0.15} />
      <Bola x={-26} y={0} r={34} c={OXI} /><Bola x={26} y={0} r={34} c={OXI} />
      <rect x={-56} y={-16} width={112} height={26} rx={12} fill={INK} />
      <circle cx={-26} cy={-3} r={7} fill="#fff" /><circle cx={26} cy={-3} r={7} fill="#fff" />
      <path d="M-46,-26 L-10,-16 M46,-26 L10,-16" stroke={INK} strokeWidth={7} strokeLinecap="round" />
      <path d="M-14,22 Q0,14 14,22" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
    </g>
  );
};

/** Tarjeta */
const Tarjeta: React.FC<{ x: number; y: number; s: number; c?: string; children: React.ReactNode }> = ({ x, y, s, c = '#fff7ea', children }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-170} y={-170} width={340} height={340} rx={44} fill={c} {...P} strokeWidth={8} />
    <rect x={-150} y={-152} width={300} height={24} rx={12} fill="#fff" opacity={0.6} />
    {children}
  </g>
);

/** Botella de aceite con carita; rancio = amarillento y apestoso */
const Aceite: React.FC<{ x: number; y: number; s?: number; rancio?: number }> = ({ x, y, s = 1, rancio = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={210} rx={110} ry={16} fill="#000" opacity={0.3} />
    <rect x={-30} y={-230} width={60} height={70} rx={10} fill="#2f9a5a" {...P} />
    <path d="M-30,-160 Q-100,-120 -100,-40 L-100,180 Q-100,210 -70,210 L70,210 Q100,210 100,180 L100,-40 Q100,-120 30,-160 Z" fill="#fff6c8" fillOpacity={0.6} {...P} />
    <path d="M-92,-20 L92,-20 L92,180 Q92,202 70,202 L-70,202 Q-92,202 -92,180 Z" fill={rancio > 0.5 ? '#c8a830' : '#ffd23f'} />
    <path d="M-70,-60 L-70,170" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.6} />
    <g transform="translate(0,80)"><Ojitos sep={34} r={18} tipo={rancio > 0.5 ? 'sueño' : 'feliz'} piel="#ffd23f" /><Boquita y={44} tipo={rancio > 0.5 ? 'triste' : 'sonrisa'} w={18} /></g>
    {rancio > 0.5 && <Olor x={0} y={-250} s={1.2} />}
  </g>
);

/** Pastel con velas y cifra de edad */
const Pastel: React.FC<{ x: number; y: number; s?: number; edad: string }> = ({ x, y, s = 1, edad }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={0} cy={150} rx={280} ry={30} fill="#000" opacity={0.25} />
      <ellipse cx={0} cy={130} rx={260} ry={36} fill="#f4f6f8" {...P} />
      <path d="M-200,-20 L-200,110 Q0,160 200,110 L200,-20 Z" fill="#ff9ac0" {...P} />
      <path d="M-200,40 Q-150,70 -100,40 Q-50,70 0,40 Q50,70 100,40 Q150,70 200,40" fill="none" stroke="#fff" strokeWidth={14} />
      <ellipse cx={0} cy={-20} rx={200} ry={40} fill="#ffd0e0" {...P} />
      {[-110, 0, 110].map((dx, i) => <g key={i}>
        <rect x={dx - 10} y={-110} width={20} height={80} rx={6} fill={['#6ec8ff', '#7ed957', '#ffd23f'][i]} stroke={INK} strokeWidth={4} />
        <path d={`M${dx},${-150 + Math.sin(f / 3 + i) * 4} Q${dx + 14},-128 ${dx},-114 Q${dx - 14},-128 ${dx},${-150 + Math.sin(f / 3 + i) * 4} Z`} fill="#ffb03a" stroke={INK} strokeWidth={3} />
      </g>)}
      <text x={0} y={100} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={90} fill="#fff" stroke={INK} strokeWidth={12} paintOrder="stroke">{edad}</text>
    </g>
  );
};

/** Almohada con carita */
const Almohada: React.FC<{ x: number; y: number; s?: number; sucia?: number }> = ({ x, y, s = 1, sucia = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-200,-90 Q0,-130 200,-90 Q230,0 200,90 Q0,130 -200,90 Q-230,0 -200,-90 Z" fill="#f4f6f8" {...P} />
    <path d="M-160,-70 Q0,-100 160,-70" fill="none" stroke="#fff" strokeWidth={14} opacity={0.8} />
    {sucia > 0 && <ellipse cx={20} cy={20} rx={120 * sucia} ry={50 * sucia} fill="#e8d890" opacity={0.6} />}
    <g transform="translate(0,10)"><Ojitos sep={40} r={18} tipo={sucia > 0.5 ? 'sueño' : 'feliz'} piel="#f4f6f8" /><Boquita y={44} tipo={sucia > 0.5 ? 'plana' : 'sonrisa'} w={18} /></g>
  </g>
);

/** Playera */
const Playera: React.FC<{ x: number; y: number; s?: number; c?: string; r?: number }> = ({ x, y, s = 1, c = '#7a9ac8', r = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <path d="M-80,-120 L-180,-60 L-140,10 L-100,-10 L-100,150 L100,150 L100,-10 L140,10 L180,-60 L80,-120 Q0,-70 -80,-120 Z" fill={c} {...P} />
    <path d="M-60,-110 Q0,-80 60,-110" fill="none" stroke="#fff" strokeWidth={6} opacity={0.5} />
  </g>
);

/** Frasco de muestra de olor con etiqueta de cara (mayor/joven) */
const Frasco: React.FC<{ x: number; y: number; s?: number; quien: 'mayor' | 'joven'; olor?: number }> = ({ x, y, s = 1, quien, olor = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={160} rx={110} ry={16} fill="#000" opacity={0.3} />
    <rect x={-70} y={-170} width={140} height={40} rx={10} fill="#8a9aa8" {...P} />
    <path d="M-90,-130 L90,-130 L90,140 Q90,160 70,160 L-70,160 Q-90,160 -90,140 Z" fill="#dff4ff" fillOpacity={0.7} {...P} />
    <rect x={-80} y={-90} width={20} height={200} rx={10} fill="#fff" opacity={0.6} />
    <Playera x={0} y={40} s={0.42} c={quien === 'mayor' ? '#c8a878' : '#3a3a4c'} />
    <circle cx={0} cy={-60} r={40} fill={quien === 'mayor' ? '#c8885a' : '#e8b890'} {...P} strokeWidth={4} />
    {quien === 'mayor' ? <path d="M-30,-40 Q0,0 30,-40" fill="#d8d8dc" stroke={INK} strokeWidth={3} /> : <path d="M-6,-104 L0,-130 L6,-104" fill="#3ad07a" stroke={INK} strokeWidth={3} />}
    <circle cx={-12} cy={-66} r={5} fill={INK} /><circle cx={12} cy={-66} r={5} fill={INK} />
    {olor > 0 && <Olor x={0} y={-180} s={0.8 + olor * 0.6} o={Math.min(1, olor)} c={olor > 1 ? '#7ab030' : OLOR} />}
  </g>
);

/** Lavadora con ropa girando */
const Lavadora: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={0} cy={260} rx={240} ry={24} fill="#000" opacity={0.3} />
      <rect x={-220} y={-250} width={440} height={500} rx={36} fill="#f4f6f8" {...P} />
      <rect x={-220} y={-250} width={440} height={90} rx={30} fill="#dfe6ee" {...P} />
      {[0, 1, 2].map((k) => <circle key={k} cx={100 + k * 40} cy={-205} r={12} fill={['#ff5a5a', '#ffd23f', '#7ed957'][k]} stroke={INK} strokeWidth={3} />)}
      <circle cx={0} cy={40} r={150} fill="#c8ccd8" {...P} />
      <circle cx={0} cy={40} r={118} fill="#6ec8ff" stroke={INK} strokeWidth={5} />
      <g transform={`translate(0,40) rotate(${f * 12})`}>
        <Playera x={-30} y={-20} s={0.35} c="#c8a878" />
        <rect x={10} y={10} width={80} height={50} rx={16} fill="#f4f6f8" stroke={INK} strokeWidth={4} />
        {[0, 1, 2, 3].map((k) => <circle key={k} cx={Math.cos(k * 1.6) * 80} cy={Math.sin(k * 1.6) * 80} r={14} fill="#fff" opacity={0.8} stroke={INK} strokeWidth={2} />)}
      </g>
      <ellipse cx={-50} cy={-10} rx={40} ry={16} fill="#fff" opacity={0.5} />
    </g>
  );
};

/** Barra de jabón con burbujas */
const Jabon: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-90} y={-50} width={180} height={100} rx={40} fill="#ff9ac0" {...P} />
      <ellipse cx={-30} cy={-24} rx={40} ry={12} fill="#fff" opacity={0.6} />
      <Carita x={0} y={10} k={1} ojos="feliz" boca="sonrisa" piel="#ff9ac0" />
      {[0, 1, 2, 3].map((k) => <circle key={k} cx={-60 + k * 40} cy={-70 - ((f * 2 + k * 15) % 80)} r={12 + k * 3} fill="#fff" fillOpacity={0.4} stroke={INK} strokeWidth={3} />)}
    </g>
  );
};

/** Queso con hoyos y carita; viejo = más amarillo y con corteza */
const Queso: React.FC<{ x: number; y: number; s?: number; r?: number; ojos?: 'feliz' | 'normal' | 'sueño' }> = ({ x, y, s = 1, r = 0, ojos = 'feliz' }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <ellipse cx={0} cy={110} rx={200} ry={20} fill="#000" opacity={0.25} />
    <path d="M-180,100 L-180,-20 L160,-100 L180,-80 L180,100 Z" fill="#ffc83d" {...P} />
    <path d="M-180,-20 L160,-100 L180,-80 L-150,-0 Z" fill="#ffe08a" stroke={INK} strokeWidth={5} />
    {[[-100, 40, 24], [20, 60, 18], [100, 10, 22], [-30, 0, 14], [140, 70, 14]].map(([cx, cy, rr], i) => <circle key={i} cx={cx} cy={cy} r={rr} fill="#e0a020" stroke={INK} strokeWidth={3} />)}
    <g transform="translate(-20,50)"><Ojitos sep={30} r={15} tipo={ojos} piel="#ffc83d" /><Boquita y={36} tipo="sonrisa" w={16} /></g>
  </g>
);

/** Ícono de persona */
const Persa: React.FC<{ x: number; y: number; s?: number; c: string }> = ({ x, y, s = 1, c }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <circle cy={-40} r={22} fill="#f1b38a" stroke={INK} strokeWidth={4} />
    <path d="M-30,30 Q-30,-14 0,-14 Q30,-14 30,30 Z" fill={c} stroke={INK} strokeWidth={4} />
  </g>
);

/** Capa de sebo sobre la piel (en el mundo de PielReal, S=600) con omega-7 que aumenta (n) y oxígeno (oxi) */
const SeboCapa: React.FC<{ n: number; oxi?: number; roto?: number; libera?: number }> = ({ n, oxi = 0, roto = 0, libera = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <path d={`M-400,600 ${Array.from({ length: 30 }).map((_, i) => `L${-400 + i * 66},${560 + Math.sin(i * 0.9 + f / 20) * 8}`).join(' ')} L1480,600 Z`} fill={SEBO} opacity={0.85} stroke={INK} strokeWidth={5} />
      <path d="M-400,568 Q540,548 1480,568" fill="none" stroke="#fff" strokeWidth={10} opacity={0.5} />
      {Array.from({ length: Math.round(n) }).map((_, i) => <Omega7 key={i} x={-60 + (i % 6) * 220 + rnd(i) * 40} y={470 - Math.floor(i / 6) * 80} s={0.55} r={-6 + rnd(i + 3) * 12} roto={i % 2 === 0 ? roto : 0} cara={i < 4} />)}
      {oxi > 0 && [0, 1, 2].map((k) => <Oxigeno key={k} x={ip(f, [0, 30], [-200 + k * 80, 60 + k * 440])} y={300 - (k % 2) * 60} s={0.8 * oxi} />)}
      {libera > 0 && [0, 1, 2].map((k) => <Nonenal key={k} x={120 + k * 400} y={420 - libera * 220 - k * 10} s={0.55} r={-10 + k * 8} />)}
    </g>
  );
};

// =============== planos ===============
const P1: React.FC = () => { // ¿Por qué las personas mayores tienen ese olor a viejito
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 89], [1040, 980])} s={ip(f, [0, 89], [1.0, 1.12])}>
        <Sala piso={1500}>
          <Persona r={BETO} x={700} y={1060} s={0.95} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [-1, 0] }} {...pose('saluda', f)} />
          <Persona r={TITO} x={300} y={1180} s={0.8} mov={f > 30 ? susto(f, 30) : undefined} cabeza={{ boca: 'ondulada', cejas: 'arriba', mira: [1, -0.3], mejillasLlenas: f > 34 ? 1 : 0 }}
            brazoD={{ e: [150, 40], m: [40, -150], mano: 'puño' }} brazoI={{ e: [-200, 220], m: [-150, 360] }} />
        </Sala>
        <Olor x={620} y={760} s={0.9} o={lin(f, [10, 24], [0, 0.9])} />
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // y desde qué edad empieza?
  const f = useCurrentFrame();
  const edad = Math.round(ip(f, [0, 55], [20, 70], (t) => t) / 10) * 10;
  return (
    <LaminaDoc tono="vino">
      <Cam cx={540} cy={1050} s={ip(f, [0, 60], [1.0, 1.1])}>
        <Pastel x={540} y={1100} s={1.4 * pop(f, 0)} edad={`${edad}`} />
      </Cam>
      {[0, 1, 2].map((k) => <text key={k} x={760 + k * 60} y={720 - k * 50} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={90 + k * 20} fill="#ffd23f" stroke={INK} strokeWidth={10} paintOrder="stroke" opacity={lin(f, [10 + k * 8, 16 + k * 8], [0, 1])}>?</text>)}
    </LaminaDoc>
  );
};

const P3: React.FC = () => { // Ese olor tiene nombre:
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1000} s={ip(f, [0, 51], [1.0, 1.1])}>
        <Laboratorio>
          <Persona r={LUPE} x={ip(f, [0, 14], [1200, 680])} y={1020} s={0.9} mov={salto(f, 0, 100)} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [-1, 0] }} {...pose('señala', f)} />
        </Laboratorio>
      </Cam>
      {/* matraz con nubecita */}
      <g transform={`translate(300,1060) scale(${pop(f, 10)})`}>
        <path d="M-40,-160 L40,-160 L40,-60 L130,120 Q140,150 110,150 L-110,150 Q-140,150 -130,120 L-40,-60 Z" fill="#dff4ff" fillOpacity={0.7} {...P} />
        <path d="M-96,60 L96,60 L130,120 Q140,150 110,150 L-110,150 Q-140,150 -130,120 Z" fill={OLOR} />
        <Olor x={0} y={-180} s={1} />
      </g>
    </Stage>
  );
};

const P4: React.FC = () => { // 2-nonenal.
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="petroleo">
      <Cam cx={540} cy={1060} s={ip(f, [0, 38], [1.3, 1.05])}>
        <Nonenal x={220} y={1120} s={1.35 * pop(f, 0)} r={-6} />
        <Olor x={760} y={900} s={1.1} />
      </Cam>
      <Impacto x={540} y={1060} t={f / 14} r={320} c="#fff6a0" />
      <Callout x={360} y={1080} tx={480} ty={1480} t="2-nonenal" o={lin(f, [6, 12], [0, 1])} s={1.3} />
      <Callout x={180} y={1020} tx={300} ty={640} t="Aldehído" o={lin(f, [16, 22], [0, 1])} s={0.9} />
    </LaminaDoc>
  );
};

const P5: React.FC = () => { // Y no es falta de baño,
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 43], [1000, 960])} s={ip(f, [0, 43], [1.0, 1.15])}>
        <Bano lavaboY={1380}>
          <Persona r={BETO_TOALLA} x={540} y={1060} s={0.95} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0, 0] }} {...pose('pulgar', f)} />
          {/* toalla en la cabeza */}
          <path d="M420,780 Q540,700 660,780 Q680,820 640,830 L440,830 Q400,820 420,780 Z" fill="#6ec8ff" {...P} />
        </Bano>
      </Cam>
      {[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={200 + k * 170} cy={1500 - ((f * 3 + k * 40) % 500)} r={20 + (k % 3) * 8} fill="#fff" fillOpacity={0.35} stroke={INK} strokeWidth={4} />)}
      <Palomita x={860} y={620} s={pop(f, 12) * 0.8} />
    </Stage>
  );
};

const P6: React.FC = () => { // así que deja de culpar a tu abuelo.
  const f = useCurrentFrame();
  const pide = f > 30;
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={1000} s={1.0}>
        <Sala piso={1500}>
          <Persona r={BETO} x={720} y={1060} s={0.95} cabeza={{ boca: pide ? 'sonrisa' : 'o', cejas: pide ? 'normal' : 'arriba', mira: [-1, 0.3] }} {...pose(pide ? 'cruzados' : 'encoge', f)} />
          <Persona r={TITO} x={300} y={1180} s={0.8} mov={rebote(f, 0.8, 0.3)} cabeza={{ boca: pide ? 'culpable' : 'abierta', cejas: pide ? 'preocupado' : 'enojo', mira: [1, -0.3], rubor: pide ? 1 : 0 }}
            {...(pide ? pose('encoge', f) : { brazoD: { e: [200, 60], m: [340, 20], mano: 'señala' as const }, brazoI: { e: [-200, 220], m: [-150, 360] } })} />
        </Sala>
      </Cam>
      {!pide && <Tache x={540} y={640} s={pop(f, 4) * 0.7} />}
    </Stage>
  );
};

const P7: React.FC = () => { // Tu piel está cubierta por una capa de grasa que la protege. (zoom extremo)
  const f = useCurrentFrame();
  if (f < 14) {
    return (
      <Stage fondo="grisMorado" bokeh={false}>
        <Cam cx={ip(f, [0, 14], [540, 850])} cy={ip(f, [0, 14], [1000, 1180])} s={ip(f, [0, 14], [1.0, 6])}>
          <Sala piso={1500}><Persona r={BETO} x={720} y={1060} s={0.95} cabeza={{ boca: 'sonrisa', cejas: 'normal' }} {...pose('cruzados', f)} /></Sala>
        </Cam>
        <rect width={1080} height={1920} fill="#fff" opacity={lin(f, [8, 14], [0, 0.9])} />
      </Stage>
    );
  }
  const g = f - 14;
  return (
    <LaminaDoc tono="ambar">
      <Cam cx={540} cy={ip(g, [0, 94], [760, 700])} s={ip(g, [0, 20], [1.6, 1.0])}>
        <PielReal S={600} resalta="sebacea" />
        <SeboCapa n={ip(g, [0, 60], [0, 3])} />
      </Cam>
      {g < 12 && <Impacto x={540} y={760} t={g / 12} r={300} c="#fff6a0" />}
      <Callout x={600} y={960 + (560 - 700)} tx={700} ty={560} t="Sebo" o={lin(g, [8, 16], [0, 1])} s={0.95} />
      <Callout x={300} y={960 + (720 - 700)} tx={420} ty={1520} t="Epidermis" o={lin(g, [24, 32], [0, 1])} s={0.95} />
      <Escala texto="100 µm" o={lin(g, [0, 8], [0, 1])} />
    </LaminaDoc>
  );
};

const P8: React.FC = () => { // Con los años,
  const f = useCurrentFrame();
  const t = lin(f, [4, 34], [0, 1]);
  return (
    <Stage fondo="ciruela">
      <Cam cx={540} cy={1000} s={1.0}>
        <g opacity={1 - t}><Persona r={BETO_JOVEN} x={540} y={1080} s={0.95} cabeza={{ boca: 'sonrisa', cejas: 'arriba' }} {...pose('paz', f)} /></g>
        <g opacity={t}><Persona r={BETO} x={540} y={1080} s={0.95} cabeza={{ boca: 'sonrisa', cejas: 'normal' }} {...pose('pulgar', f)} /></g>
      </Cam>
      <Cifra x={540} y={1560} texto={`${Math.round(25 + t * 45)} años`} s={0.5} />
    </Stage>
  );
};

const P9: React.FC = () => { // en esa grasa aparece cada vez más
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="ambar">
      <Cam cx={540} cy={560} s={1.3}>
        <PielReal S={600} />
        <SeboCapa n={ip(f, [0, 66], [3, 14], (t) => t)} />
      </Cam>
      <Cifra x={540} y={1520} texto={`×${(1 + lin(f, [0, 66], [0, 3])).toFixed(0)}`} s={0.6} />
    </LaminaDoc>
  );
};

const P10: React.FC = () => { // un ácido graso llamado omega 7.
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="petroleo">
      <Cam cx={540} cy={1050} s={ip(f, [0, 55], [1.1, 1.0])}>
        <Omega7 x={130} y={1000} s={1.75 * pop(f, 0)} />
      </Cam>
      <Callout x={300} y={1000} tx={420} ty={1460} t="Ácido palmitoleico" o={lin(f, [8, 16], [0, 1])} s={1.0} />
      <Callout x={680} y={1060} tx={600} ty={640} t="Omega 7" o={lin(f, [20, 28], [0, 1])} s={1.2} />
    </LaminaDoc>
  );
};

const P11: React.FC = () => { // Y el oxígeno lo ataca,
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="vino">
      <Cam cx={540} cy={1000} s={1.0}>
        <Omega7 x={280} y={1160} s={1.1} roto={0} />
        {[0, 1, 2].map((k) => <Oxigeno key={k} x={ip(f, [0, 36], [-100 + k * 60, 380 + k * 160])} y={ip(f, [0, 36], [600 + k * 60, 1040 + (k % 2) * 60])} s={1.1 * pop(f, k * 4)} r={Math.sin(f / 3 + k) * 10} />)}
      </Cam>
      <Callout x={420} y={820} tx={600} ty={600} t="Oxígeno (O₂)" o={lin(f, [6, 14], [0, 1])} s={1.0} />
    </LaminaDoc>
  );
};

const P12: React.FC = () => { // igual que al aceite cuando se pone rancio.
  const f = useCurrentFrame();
  const r = lin(f, [30, 50], [0, 1]);
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1000} s={ip(f, [0, 70], [1.0, 1.1])}>
        <Cocina barraY={1380}>
          <Aceite x={560} y={1170} s={1.1 * pop(f, 0)} rancio={r} />
          <Oxigeno x={ip(f, [0, 30], [1100, 760])} y={880} s={0.8} />
          <Oxigeno x={ip(f, [0, 30], [-100, 330])} y={960} s={0.8} r={20} />
        </Cocina>
      </Cam>
    </Stage>
  );
};

const P13: React.FC = () => { // Al romperse, suelta el 2-nonenal:
  const f = useCurrentFrame();
  const roto = lin(f, [8, 22], [0, 1]);
  return (
    <LaminaDoc tono="noche">
      <Cam cx={540} cy={1050} s={1.0}>
        <Omega7 x={260} y={1200} s={1.1} roto={roto} />
        {roto > 0.3 && <Nonenal x={ip(f, [16, 60], [560, 520])} y={ip(f, [16, 60], [1150, 860])} s={0.9} r={-10} />}
        {roto > 0.5 && <Olor x={620} y={760} s={1.1} />}
        <Oxigeno x={760} y={1340} s={0.8} />
      </Cam>
      {f > 8 && <Impacto x={560} y={1220} t={(f - 8) / 14} r={160} c="#ffd23f" />}
      <Callout x={520} y={860} tx={660} ty={600} t="2-nonenal" o={lin(f, [36, 44], [0, 1])} s={1.0} />
    </LaminaDoc>
  );
};

const P14: React.FC = () => { // un olor a grasa vieja y a pasto.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar">
      <Tarjeta x={290} y={900} s={pop(f, 10)} c="#fff6dc"><Aceite x={0} y={-10} s={0.6} rancio={1} /></Tarjeta>
      <Tarjeta x={790} y={900} s={pop(f, 46)} c="#e8ffe0">
        <rect x={-150} y={60} width={300} height={90} fill="#7ed957" />
        {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${-140 + i * 21},150 l8,${-60 - (i % 3) * 20} l8,${60 + (i % 3) * 20}`} fill="#4ab83a" stroke={INK} strokeWidth={3} />)}
        <g transform="translate(0,-20)"><rect x={-70} y={-30} width={140} height={70} rx={14} fill="#e8453a" {...P} strokeWidth={5} /><circle cx={-50} cy={50} r={22} fill="#3a3a4c" /><circle cx={50} cy={50} r={22} fill="#3a3a4c" /><path d="M60,-30 L120,-110" stroke={INK} strokeWidth={10} /></g>
        <Olor x={0} y={-110} s={0.6} c="#7ed957" />
      </Tarjeta>
      <Persona r={TITO} x={540} y={1420} s={0.6} cabeza={{ boca: 'ondulada', cejas: 'arriba', mira: [0, -1] }} {...pose('piensa', f)} />
    </Stage>
  );
};

const P15: React.FC = () => { // ¿Desde qué edad?
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor">
      <Cam cx={540} cy={1000} s={ip(f, [0, 39], [1.0, 1.1])}>
        <Comedor mesaY={1300} hora={0.7}>
          <Persona r={BETO} x={540} y={1020} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0, 0.6] }} {...pose('celebra', f)} />
          <Pastel x={540} y={1300} s={0.75} edad="?" />
        </Comedor>
      </Cam>
    </Stage>
  );
};

const P16: React.FC = () => { // En el estudio que lo descubrió,
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1000} s={1.0}>
        <Laboratorio>
          <Persona r={LUPE} x={700} y={1020} s={0.9} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-1, 0.4] }} brazoD={{ e: [200, 160], m: [80, 40], mano: 'puño' }} brazoI={pose('ok', f).brazoI} />
        </Laboratorio>
      </Cam>
      {/* cromatógrafo con picos */}
      <g transform={`translate(300,1080) scale(${pop(f, 6)})`}>
        <rect x={-200} y={-170} width={400} height={300} rx={24} fill="#2a2a36" {...P} />
        <rect x={-180} y={-150} width={360} height={220} rx={10} fill="#123a3a" />
        <path d={Array.from({ length: 60 }).map((_, i) => `${i ? 'L' : 'M'}${-170 + i * 6},${40 - 140 * Math.exp(-(((i - 38) / 2.5) ** 2)) * lin(f, [10, 40], [0, 1]) - 20 * Math.exp(-(((i - 15) / 3) ** 2))}`).join(' ')} fill="none" stroke="#7affd9" strokeWidth={5} />
      </g>
    </Stage>
  );
};

const P17: React.FC = () => { // solo apareció en personas de cuarenta años o más.
  const f = useCurrentFrame();
  const x0 = 160, y0 = 1380, w = 780, h = 560;
  const edades = [26, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75];
  return (
    <LaminaDoc tono="petroleo">
      <rect x={70} y={640} width={940} height={920} rx={40} fill="#fff7ea" {...P} strokeWidth={8} />
      <Ejes x={x0} y={y0} w={w} h={h} xl="edad (años)" yl="2-nonenal" />
      {edades.map((e, i) => {
        const v = e < 40 ? 0 : 0.2 + (e - 40) / 35 * 0.75;
        const bh = h * v * lin(f, [i * 4, i * 4 + 14], [0, 1]);
        const x = x0 + 30 + i * 68;
        return <g key={e}>
          {bh > 0 && <rect x={x} y={y0 - bh} width={48} height={bh} fill={e < 40 ? '#c8ccd8' : '#e8303a'} stroke={INK} strokeWidth={4} />}
          {e < 40 && <text x={x + 24} y={y0 - 14} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={30} fill="#8a8a9a">0</text>}
          <Etiq x={x + 24} y={y0 + 34} t={`${e}`} s={0.7} c="#5a4a3a" />
        </g>;
      })}
      <line x1={x0 + 30 + 3 * 68 - 10} y1={y0 - h} x2={x0 + 30 + 3 * 68 - 10} y2={y0} stroke="#e8303a" strokeWidth={6} strokeDasharray="16 12" opacity={lin(f, [20, 30], [0, 1])} />
      <Callout x={x0 + 30 + 3 * 68 - 10} y={y0 - h + 40} tx={560} ty={560} t="Desde los 40" o={lin(f, [24, 34], [0, 1])} s={1.1} />
    </LaminaDoc>
  );
};

const P18: React.FC = () => { // Y casi no se disuelve en agua,
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="noche">
      <g transform="translate(540,1100)">
        <path d="M-260,-300 L260,-300 L230,300 Q226,330 196,330 L-196,330 Q-226,330 -230,300 Z" fill="#dff4ff" fillOpacity={0.35} {...P} />
        <path d="M-248,-120 L248,-120 L230,300 Q226,330 196,330 L-196,330 Q-226,330 -230,300 Z" fill="#6ec8ff" opacity={0.7} />
        {Array.from({ length: 8 }).map((_, i) => <H2O key={i} x={-180 + (i % 4) * 120} y={20 + Math.floor(i / 4) * 140 + Math.sin(f / 6 + i) * 10} s={1.2} />)}
        {/* la molécula flota encima, sin mezclarse */}
        <Nonenal x={-160} y={-170 + Math.sin(f / 8) * 8} s={0.7} />
        {[0, 1].map((k) => <circle key={k} cx={-100 + k * 220} cy={-120} r={30} fill={SEBO} stroke={INK} strokeWidth={4} opacity={0.9} />)}
      </g>
      <Callout x={440} y={930} tx={580} ty={600} t="No se mezcla" o={lin(f, [10, 18], [0, 1])} s={1.0} />
      <Tache x={860} y={1480} s={pop(f, 20) * 0.7} />
    </LaminaDoc>
  );
};

const P19: React.FC = () => { // por eso se queda pegado en la ropa y en la almohada.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche">
      <Cam cx={540} cy={1000} s={ip(f, [0, 87], [1.0, 1.1])}>
        <Recamara hora={1} camaY={1250}>
          <Almohada x={330} y={1150} s={0.95} sucia={lin(f, [40, 70], [0, 1])} />
          <Playera x={800} y={1000} s={1.0} c="#c8a878" r={6} />
        </Recamara>
        {[0, 1, 2].map((k) => <Nonenal key={k} x={ip(f, [0, 30], [700 + k * 30, 740 + k * 20])} y={ip(f, [0, 30], [600, 940 + k * 70])} s={0.3} cara={false} />)}
        {[0, 1].map((k) => <Nonenal key={'a' + k} x={ip(f, [30, 60], [400 + k * 60, 250 + k * 120])} y={ip(f, [30, 60], [700, 1120 + k * 30])} s={0.3} cara={false} />)}
      </Cam>
      <Olor x={330} y={980} s={0.7} o={lin(f, [50, 64], [0, 1])} />
      <Olor x={800} y={820} s={0.7} o={lin(f, [20, 34], [0, 1])} />
    </Stage>
  );
};

const P20: React.FC = () => { // Ojo: aquel estudio fue de solo veintidós personas.
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="vino">
      {Array.from({ length: 22 }).map((_, i) => <Persa key={i} x={200 + (i % 6) * 136} y={720 + Math.floor(i / 6) * 150} s={1.1 * pop(f, i * 2)} c={i % 3 === 0 ? '#e8453a' : i % 3 === 1 ? '#3f7fe0' : '#7ed957'} />)}
      <Cifra x={540} y={1460} texto="22" s={0.8 * pop(f, 50)} />
      {/* lupa */}
      <g transform={`translate(${ip(f, [10, 60], [900, 720])},${ip(f, [10, 60], [1500, 1080])})`}>
        <circle r={110} fill="#bfe6ff" fillOpacity={0.3} stroke={INK} strokeWidth={14} />
        <path d="M78,78 L180,180" stroke="#8a5a3a" strokeWidth={32} strokeLinecap="round" />
      </g>
    </LaminaDoc>
  );
};

const P21: React.FC = () => { // Lo curioso: en un experimento,
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1000} s={ip(f, [0, 74], [1.0, 1.1])}>
        <Lab3D piso={1440}>
          <Persona r={REPARTO.ana} x={540} y={1060} s={0.85} cabeza={{ boca: 'o', cejas: 'arriba', parpado: 0.95 }} brazoD={{ e: [180, 180], m: [80, 290], mano: 'abierta' }} brazoI={{ e: [-180, 180], m: [-80, 290], mano: 'abierta' }} />
        </Lab3D>
        <rect x={150} y={1340} width={780} height={30} fill="#c8ccd8" {...P} strokeWidth={4} />
        <Frasco x={360} y={1190} s={0.75} quien="mayor" olor={0.6} />
        <Frasco x={720} y={1190} s={0.75} quien="joven" olor={0.6} />
      </Cam>
    </Stage>
  );
};

const P22: React.FC = () => { // la gente reconoció el olor de los mayores…
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="ambar">
      <Frasco x={540} y={1080} s={1.4 * pop(f, 0)} quien="mayor" olor={0.8} />
      <Palomita x={820} y={700} s={pop(f, 24)} />
      <Callout x={540} y={1000} tx={600} ty={1520} t="Olor de mayores" o={lin(f, [8, 16], [0, 1])} s={1.0} />
    </LaminaDoc>
  );
};

const P23: React.FC = () => { // y le pareció menos desagradable que el de los jóvenes.
  const f = useCurrentFrame();
  const a = lin(f, [4, 30], [0, 0.35]), b = lin(f, [30, 60], [0, 0.85]);
  return (
    <LaminaDoc tono="noche">
      <rect x={90} y={620} width={900} height={940} rx={40} fill="#fff7ea" {...P} strokeWidth={8} />
      <Ejes x={220} y={1300} w={680} h={560} yl="desagrado" />
      <rect x={320} y={1300 - 560 * a} width={160} height={560 * a} fill="#c8a878" stroke={INK} strokeWidth={5} />
      <rect x={620} y={1300 - 560 * b} width={160} height={560 * b} fill="#3a3a4c" stroke={INK} strokeWidth={5} />
      <g transform="translate(400,1420)"><Frasco x={0} y={0} s={0.45} quien="mayor" /></g>
      <g transform="translate(700,1420)"><Frasco x={0} y={0} s={0.45} quien="joven" olor={b > 0.6 ? 1.3 : 0} /></g>
      <Etiq x={400} y={1530} t="mayores" s={0.9} />
      <Etiq x={700} y={1530} t="jóvenes" s={0.9} />
    </LaminaDoc>
  );
};

const P24: React.FC = () => { // O sea, el joven huele peor
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1000} s={ip(f, [0, 66], [1.0, 1.12])}>
        <Gimnasio piso={1480}>
          <Persona r={KEVIN} x={540} y={1060} s={0.95} cabeza={{ boca: 'sonrisa', cejas: 'arriba', sudor: 1, mira: [0.6, 0] }} {...pose('celebra', f)} />
        </Gimnasio>
        <Olor x={340} y={860} s={1.2} c="#7ab030" />
        <Olor x={740} y={860} s={1.2} c="#7ab030" />
        {[0, 1].map((k) => <g key={k} transform={`translate(${540 + Math.cos(f / 6 + k * 3) * 300},${800 + Math.sin(f / 4 + k) * 80})`}><ellipse rx={16} ry={11} fill={INK} /><ellipse cx={-8} cy={-12} rx={11} ry={8} fill="#fff" opacity={0.7} /><ellipse cx={8} cy={-12} rx={11} ry={8} fill="#fff" opacity={0.7} /></g>)}
      </Cam>
    </Stage>
  );
};

const P25: React.FC = () => { // y ni cuenta se da.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1000} s={1.0}>
        <Gimnasio piso={1480}>
          <Persona r={KEVIN} x={360} y={1060} s={0.9} cabeza={{ boca: 'sonrisa', cejas: 'picaro', mira: [-1, 0.3] }} brazoI={{ e: [-200, -60], m: [-90, -200], mano: 'abierta' }} brazoD={pose('pulgar', f).brazoD} />
          <Persona r={TITO} x={820} y={1180} s={0.75} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [-1, 0], mejillasLlenas: 1 }} brazoD={{ e: [150, 40], m: [40, -150], mano: 'puño' }} />
        </Gimnasio>
        <Olor x={260} y={820} s={1} c="#7ab030" />
      </Cam>
    </Stage>
  );
};

const P26: React.FC = () => { // ¿Se puede bajar?
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1000} s={1.0}>
        <Consultorio piso={1420}>
          <Persona r={LUPE} x={720} y={980} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-1, 0] }} {...pose('ok', f)} />
          <Persona r={BETO} x={ip(f, [0, 16], [-100, 320])} y={1010} s={0.85} mov={rebote(f, 1.2, 0.4)} cabeza={{ boca: 'o', cejas: 'arriba', mira: [1, 0] }} {...pose('piensa', f)} />
        </Consultorio>
      </Cam>
      {[0, 1].map((k) => <text key={k} x={240 + k * 60} y={660 - k * 40} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={90 + k * 20} fill="#ffd23f" stroke={INK} strokeWidth={10} paintOrder="stroke" opacity={lin(f, [8 + k * 8, 14 + k * 8], [0, 1])}>?</text>)}
    </Stage>
  );
};

const P27: React.FC = () => { // Baño con jabón,
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={980} s={1.1}>
        <Bano lavaboY={1380}>
          <Persona r={BETO_TOALLA} x={540} y={1060} s={0.95} cabeza={{ boca: 'grande', cejas: 'arriba', parpado: 0.3 }} brazoD={{ e: [200, 40], m: [80, -80], mano: 'abierta' }} brazoI={{ e: [-200, 40], m: [-80, -80], mano: 'abierta' }} />
        </Bano>
        <Jabon x={660} y={900} s={0.6} />
        {[0, 1, 2, 3, 4, 5].map((k) => <circle key={k} cx={400 + k * 60} cy={800 - ((f * 3 + k * 20) % 200)} r={18 + (k % 3) * 6} fill="#fff" fillOpacity={0.5} stroke={INK} strokeWidth={4} />)}
      </Cam>
    </Stage>
  );
};

const P28: React.FC = () => { // y ropa y almohada bien lavadas.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche">
      <Cam cx={540} cy={1000} s={1.0}>
        <Parque camino={1420}>
          {/* tendedero */}
          <line x1={-100} y1={640} x2={1180} y2={680} stroke={INK} strokeWidth={6} />
          <Playera x={260} y={760} s={0.6} c="#c8a878" r={Math.sin(f / 6) * 5} />
          <g transform={`translate(560,740) rotate(${Math.sin(f / 7) * 4})`}><rect x={-100} y={0} width={200} height={110} rx={30} fill="#f4f6f8" {...P} /><Carita x={0} y={50} k={1} ojos="feliz" boca="sonrisa" piel="#f4f6f8" /></g>
          <Lavadora x={800} y={1180} s={0.75} />
          <Persona r={TITO} x={330} y={1200} s={0.75} cabeza={{ boca: 'sonrisa', cejas: 'arriba' }} {...pose('pulgar', f)} />
        </Parque>
      </Cam>
      {[0, 1, 2].map((k) => <path key={k} d={`M${500 + k * 60},680 l10,-20 l10,20 l-10,20 Z`} fill="#fff" opacity={0.5 + 0.5 * Math.sin(f / 3 + k)} />)}
    </Stage>
  );
};

const P29: React.FC = () => { // No es suciedad:
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="ambar">
      <Tarjeta x={290} y={980} s={pop(f, 0)} c="#f4e8d8">
        <path d="M-90,-40 Q-60,-110 10,-80 Q90,-110 100,-20 Q130,60 40,80 Q-40,110 -90,60 Q-130,10 -90,-40 Z" fill="#7a5a3a" {...P} />
        <Carita x={0} y={0} k={1} ojos="enojo" boca="plana" piel="#7a5a3a" />
      </Tarjeta>
      <Tache x={290} y={980} s={pop(f, 10) * 1.1} />
      <Tarjeta x={790} y={980} s={pop(f, 14)} c="#ffe0cc">
        <rect x={-130} y={-20} width={260} height={130} fill="#f4c0a0" {...P} strokeWidth={5} />
        <rect x={-130} y={-50} width={260} height={30} fill={SEBO} stroke={INK} strokeWidth={4} />
        <Carita x={0} y={50} k={1} ojos="feliz" boca="sonrisa" piel="#f4c0a0" />
      </Tarjeta>
      <Palomita x={790} y={760} s={pop(f, 22) * 0.8} />
    </LaminaDoc>
  );
};

const P30: React.FC = () => { // es tu piel cambiando con los años,
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado">
      <Cam cx={540} cy={1000} s={ip(f, [0, 64], [1.0, 1.08])}>
        {/* cuadro con Beto joven */}
        <g transform="translate(300,760) rotate(-4)">
          <rect x={-170} y={-190} width={340} height={380} rx={16} fill="#c8884a" {...P} strokeWidth={8} />
          <rect x={-140} y={-160} width={280} height={320} fill="#bfe6fa" stroke={INK} strokeWidth={5} />
          <defs><clipPath id="foto-joven"><rect x={-140} y={-160} width={280} height={320} /></clipPath></defs>
          <g clipPath="url(#foto-joven)"><g transform="translate(0,110) scale(0.5)"><Persona r={BETO_JOVEN} x={0} y={0} s={1} cabeza={{ boca: 'sonrisa', cejas: 'arriba' }} /></g></g>
        </g>
        <Persona r={BETO} x={680} y={1120} s={0.9} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [-1, -0.4] }} brazoI={{ e: [-200, 60], m: [-320, -60], mano: 'señala' }} brazoD={pose('ok', f).brazoD} />
      </Cam>
      <Cifra x={300} y={1030} texto="25" s={0.4} />
      <Cifra x={680} y={1580} texto="70" s={0.4} />
    </Stage>
  );
};

const P31: React.FC = () => { // como un buen queso que madura. (remate)
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor">
      <Cam cx={540} cy={ip(f, [0, 182], [1000, 960])} s={ip(f, [0, 182], [1.0, 1.12])}>
        <Comedor mesaY={1300} hora={0.7}>
          <Persona r={TITO} x={220} y={1080} s={0.75} mov={f > 60 ? rebote(f, 1.2, 0.5) : undefined} cabeza={{ boca: f > 60 ? 'grande' : 'sonrisa', cejas: 'arriba', mira: [1, 0] }} {...pose(f > 60 ? 'celebra' : 'reposo', f)} />
          <Persona r={BETO} x={680} y={1020} s={0.9} cabeza={f > 50 ? { boca: 'sonrisa', cejas: 'picaro', ojoGuino: true } : { boca: 'sonrisa', cejas: 'arriba', mira: [-0.6, 0.6] }}
            brazoD={f > 50 ? pose('pulgar', f).brazoD : { e: [200, 160], m: [80, 260], mano: 'abierta' }} brazoI={{ e: [-200, 160], m: [-80, 260], mano: 'abierta' }} />
          {/* tabla de quesos */}
          <ellipse cx={540} cy={1270} rx={300} ry={36} fill="#a8703a" {...P} />
          <Queso x={440} y={1190} s={0.5} ojos="feliz" />
          <Queso x={660} y={1200} s={0.42} r={-8} ojos="sueño" />
        </Comedor>
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [89, P2, 'zoom'], [149, P3, 'barrido'], [200, P4, 'destello'], [238, P5, 'barrido'], [281, P6, 'empuje'], [346, P7, 'zoom'],
  [454, P8, 'fundido'], [496, P9, 'zoom'], [568, P10, 'iris'], [623, P11, 'destello'], [670, P12, 'barrido'], [740, P13, 'zoom'], [821, P14, 'iris'],
  [900, P15, 'barrido'], [939, P16, 'empuje'], [1002, P17, 'iris'], [1076, P18, 'barrido'], [1138, P19, 'fundido'], [1225, P20, 'destello'],
  [1340, P21, 'barrido'], [1414, P22, 'zoom'], [1478, P23, 'iris'], [1570, P24, 'barrido'], [1636, P25, 'empuje'], [1676, P26, 'destello'],
  [1717, P27, 'barrido'], [1749, P28, 'iris'], [1817, P29, 'zoom'], [1853, P30, 'fundido'], [1918, P31, 'destello'],
];
const CLAVES = ['viejito', 'empieza?', 'nombre:', '2-nonenal.', 'baño,', 'abuelo.', 'grasa', 'años,', 'omega', 'oxígeno', 'rancio.', 'romperse,', 'pasto.',
  'edad?', 'estudio', 'cuarenta', 'agua,', 'almohada.', 'veintidós', 'curioso:', 'reconoció', 'desagradable', 'peor', 'cuenta', 'bajar?', 'jabón,', 'lavadas.',
  'suciedad:', 'piel', 'queso'];

export const Componente: React.FC = () => (
  <Realce>
    <Caricatura>
      <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />
    </Caricatura>
  </Realce>
);
