/**
 * ¿Por qué en el embarazo no quieres a tu esposo ni cerca? (2026-12-20, guion del usuario; se narra completo).
 * Protagonistas: Sofi (embarazada) y el barbudo (su esposo, «campeón»). Secundaria: la Dra. Lupe (pruebas de olfato).
 * Ciencia (Cameron 2014, Frontiers in Psychology): muchas embarazadas reportan olores insoportables, sobre todo en el
 * primer trimestre, pero en pruebas el umbral olfativo no suele cambiar; lo que cambia es el agrado/asco (respuesta hedónica).
 * Posible relación hormonal (hCG, estrógeno, progesterona); la hipótesis protectora no está demostrada.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, rnd, mix, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Persona, CabezaPersona, REPARTO, Realce, Rasgos, pose, susto, rebote, salto } from '../../lib/Reparto';
import { Sala, Sillon, NocheNevada, CalleNavidad, Posada, Consultorio, Playa } from '../../lib/Invierno';
import { Bano, Parque } from '../../lib/Escenas2';
import { Recamara, Comedor } from '../../lib/Escenarios';
import { Cobija } from '../../lib/Utileria';
import { Cocina, Laboratorio, Gimnasio, Oficina } from '../../lib/Lugares';
import { Plato } from '../../lib/Escenarios';
import { Cifra, Corazones, Hormona } from '../../lib/Utileria';
import { Ojitos, Boquita } from '../../lib/Cuerpo';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { Palomita, Tache } from '../../lib/Cancer';
import { LaminaDoc, Escala } from '../../lib/Anatomia';
import { CabezaPerfil, Ejes } from '../../lib/Ciencia';
import tiempos from './tiempos.json';

export const TOTAL = 2497;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const SOFI: Rasgos = { ...REPARTO.pareja, color: '#f59ac0', colorS: '#d87aa0' };
const BARBUDO: Rasgos = {
  nombre: 'Barbudo', piel: '#f1b38a', pielS: '#d8946a', cachete: '#f0857f', peinado: 'greñas', pelo: '#1d191a', peloBrillo: '#3a3436',
  barba: '#1d191a', barbaForma: 'completa', ropa: 'playera', color: '#ed5446', colorS: '#d4443a', manga: 'corta', iris: '#4a3018', extras: ['reloj'],
};
const LUPE: Rasgos = REPARTO.doctora;
const ANA: Rasgos = REPARTO.ana, MARIANA: Rasgos = REPARTO.mariana;
const PANZA = 1.3;
const ASCO = '#9ad050';
const VERDOSA: Rasgos = { ...SOFI, piel: mix(SOFI.piel, '#6a9a3a', 0.35), pielS: mix(SOFI.pielS, '#4a7a2a', 0.35) };

// =============== utilería ===============
/** Ondas de olor (c verde = asco, rosa = rico) */
const Olor: React.FC<{ x: number; y: number; s?: number; c?: string; n?: number; o?: number; dir?: number }> = ({ x, y, s = 1, c = ASCO, n = 3, o = 1, dir = -1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      {Array.from({ length: n }).map((_, k) => {
        const p = ((f / 30 + k / n) % 1);
        return <path key={k} d={`M${(k - (n - 1) / 2) * 50},${dir * p * 160} q-20,${dir * 20} 0,${dir * 40} q20,${dir * 20} 0,${dir * 40}`} fill="none" stroke={c} strokeWidth={12} strokeLinecap="round" opacity={1 - p * 0.6} />;
      })}
    </g>
  );
};

/** Frasco de perfume con atomizador */
const Perfume: React.FC<{ x: number; y: number; s?: number; r?: number; ojos?: 'feliz' | 'normal' | 'susto' | 'enojo'; rocio?: number }> = ({ x, y, s = 1, r = 0, ojos = 'feliz', rocio = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
      <ellipse cx={0} cy={120} rx={110} ry={14} fill="#000" opacity={0.25} />
      <rect x={-24} y={-170} width={48} height={50} rx={8} fill="#ffd23f" {...P} strokeWidth={5} />
      <circle cx={40} cy={-150} r={16} fill="#ff5aa0" {...P} strokeWidth={4} />
      <rect x={-30} y={-126} width={60} height={30} fill="#c8ccd8" {...P} strokeWidth={5} />
      <path d="M-100,-100 L100,-100 Q120,0 100,110 L-100,110 Q-120,0 -100,-100 Z" fill="#c8a0f0" fillOpacity={0.85} {...P} />
      <path d="M-90,-20 L90,-20 L96,110 L-96,110 Z" fill="#a070e0" opacity={0.7} />
      <path d="M-70,-80 L-76,80" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.6} />
      <g transform="translate(0,30)"><Ojitos sep={30} r={15} tipo={ojos} piel="#c8a0f0" /><Boquita y={40} tipo={ojos === 'feliz' ? 'sonrisa' : 'o'} w={12} /></g>
      {rocio > 0 && Array.from({ length: 12 }).map((_, i) => {
        const p = ((f / 14 + i / 12) % 1);
        return <circle key={i} cx={-40 - p * 300} cy={-150 + (rnd(i) - 0.5) * p * 200} r={8 + p * 10} fill="#e8d0ff" opacity={rocio * (1 - p)} />;
      })}
    </g>
  );
};

/** Taza de café con vapor (verde si da asco) */
const Cafe: React.FC<{ x: number; y: number; s?: number; asco?: number }> = ({ x, y, s = 1, asco = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={110} rx={140} ry={20} fill="#000" opacity={0.25} />
    <ellipse cx={0} cy={100} rx={150} ry={26} fill="#f4f1ea" {...P} />
    <path d="M100,-20 Q190,-20 180,40 Q170,90 90,80" fill="none" stroke={INK} strokeWidth={36} /><path d="M100,-20 Q190,-20 180,40 Q170,90 90,80" fill="none" stroke="#ff8a5a" strokeWidth={22} />
    <path d="M-110,-70 L110,-70 L90,90 L-90,90 Z" fill="#ff8a5a" {...P} />
    <ellipse cx={0} cy={-70} rx={110} ry={22} fill="#6a3a1a" {...P} strokeWidth={5} />
    <g transform="translate(0,20)"><Ojitos sep={30} r={14} tipo={asco > 0.5 ? 'susto' : 'feliz'} piel="#ff8a5a" /></g>
    <Olor x={0} y={-90} c={mix('#ffffff', ASCO, asco)} n={3} s={0.9} />
  </g>
);

/** Primer plano de la cara de Sofi con sirena en modo alarma sobre la nariz (alarma 0-1) */
const NarizAlarma: React.FC<{ x: number; y: number; s?: number; alarma?: number; piel?: string }> = ({ x, y, s = 1, alarma = 1, piel = SOFI.piel }) => {
  const f = useCurrentFrame();
  const on = f % 12 < 6;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {alarma > 0 && <circle cx={0} cy={0} r={520} fill={on ? '#ff3a4a' : '#ff8a3a'} opacity={0.15 * alarma} />}
      <g transform="scale(2)"><CabezaPersona r={{ ...SOFI, piel }} boca={alarma > 0.5 ? 'ondulada' : 'sonrisa'} cejas={alarma > 0.5 ? 'enojo' : 'normal'} sudor={alarma} /></g>
      {alarma > 0 && [0, 1].map((k) => { const p = ((f / 20 + k / 2) % 1); return <circle key={k} cx={0} cy={40} r={40 + p * 140} fill="none" stroke="#ff3a4a" strokeWidth={10} opacity={alarma * (1 - p)} />; })}
      {alarma > 0 && <g transform={`translate(0,${-470}) scale(${alarma})`}>
        <path d="M-70,0 Q-70,-120 0,-120 Q70,-120 70,0 Z" fill={on ? '#ff3a4a' : '#a8202a'} {...P} strokeWidth={7} />
        <rect x={-90} y={-6} width={180} height={34} rx={10} fill="#5a5a6a" {...P} strokeWidth={6} />
        {on && <path d="M-150,-120 L-90,-80 M150,-120 L90,-80 M0,-200 L0,-140" stroke="#ff3a4a" strokeWidth={14} strokeLinecap="round" />}
      </g>}
    </g>
  );
};

/** Medidor de agrado (v 0 = asco, 1 = rico) */
const Medidor: React.FC<{ x: number; y: number; s?: number; v: number }> = ({ x, y, s = 1, v }) => {
  const f = useCurrentFrame();
  const a = -90 + v * 180 + Math.sin(f / 2) * 2;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-170,0 A170,170 0 0 1 170,0 Z" fill="#fff6e6" {...P} strokeWidth={8} />
      <path d="M-140,0 A140,140 0 0 1 -99,-99" fill="none" stroke={ASCO} strokeWidth={26} />
      <path d="M-99,-99 A140,140 0 0 1 0,-140" fill="none" stroke="#ffd23f" strokeWidth={26} />
      <path d="M0,-140 A140,140 0 0 1 140,0" fill="none" stroke="#ff8ac0" strokeWidth={26} />
      <g transform={`rotate(${a})`}><path d="M-10,0 L0,-130 L10,0 Z" fill={INK} /></g>
      <circle r={18} fill={INK} />
      <rect x={-180} y={0} width={360} height={36} rx={10} fill="#c8ccd8" {...P} strokeWidth={6} />
      <g transform="translate(0,-60) scale(0.7)"><Ojitos sep={40} r={18} tipo={v < 0.35 ? 'susto' : 'feliz'} piel="#fff6e6" /></g>
    </g>
  );
};

/** Sofi embarazada (con panza) */
const SofiP: React.FC<{ x: number; y: number; s?: number; r?: Rasgos; cabeza?: any; brazos?: any; mov?: any }> = ({ x, y, s = 0.9, r = SOFI, cabeza, brazos, mov }) => (
  <Persona r={r} x={x} y={y} s={s} panza={PANZA} cabeza={cabeza} mov={mov} {...(brazos ?? {})} />
);

/** Mano de "alto" */
const Alto: React.FC<{ x: number; y: number; s?: number; piel?: string }> = ({ x, y, s = 1, piel = SOFI.piel }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-60} y={-60} width={120} height={140} rx={40} fill={piel} {...P} />
    {[-42, -14, 14, 42].map((dx, i) => <rect key={dx} x={dx - 13} y={-140 + (i === 0 || i === 3 ? 20 : 0)} width={26} height={100} rx={13} fill={piel} {...P} strokeWidth={5} />)}
    <rect x={-100} y={-20} width={60} height={28} rx={14} fill={piel} {...P} strokeWidth={5} transform="rotate(-30,-70,-6)" />
  </g>
);

/** Plato de tacos */
const Tacos: React.FC<{ x: number; y: number; s?: number; asco?: number }> = ({ x, y, s = 1, asco = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <Plato x={0} y={60} s={1.1} montaña={0} vacio />
    {[-70, 0, 70].map((dx, i) => <g key={i} transform={`translate(${dx},20) rotate(${(i - 1) * 8})`}>
      <path d="M-60,20 Q0,-90 60,20 Z" fill="#f2d090" {...P} strokeWidth={5} />
      <path d="M-44,10 Q0,-60 44,10" fill="none" stroke="#a8402a" strokeWidth={16} />
      <path d="M-40,0 Q0,-50 40,0" fill="none" stroke={ASCO === '' ? '' : '#7ed957'} strokeWidth={8} />
    </g>)}
    <Olor x={0} y={-60} c={mix('#ffb0c0', ASCO, asco)} n={3} />
  </g>
);

// =============== planos ===============
const SalaBase: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <Sala piso={1500}><Sillon x={540} y={1060} w={860} c="#8a6ad0" />{children}</Sala>
);

/** Un escenario distinto para cada momento (pedido del usuario: «varía los escenarios») */
type LugarT = 'playa' | 'sala' | 'recamara' | 'comedor' | 'gimnasio' | 'parque' | 'oficina' | 'calle' | 'bano' | 'cocina' | 'nieve' | 'cama';
const Lugar: React.FC<{ l: LugarT; children?: React.ReactNode }> = ({ l, children }) => {
  switch (l) {
    case 'recamara': return <Recamara hora={0.3}>{children}</Recamara>;
    case 'comedor': return <Comedor hora={1.6} mesaY={1320}>{children}</Comedor>;
    case 'gimnasio': return <Gimnasio piso={1480}>{children}</Gimnasio>;
    case 'parque': return <Parque camino={1500}>{children}
      <rect x={-400} y={1340} width={1880} height={700} fill="#4a8a3a" {...P} />
      {Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={-300 + i * 120} cy={1340} r={60} fill="#5aa04a" {...P} strokeWidth={5} />)}</Parque>;
    case 'oficina': return <Oficina mesaY={1340}>{children}</Oficina>;
    case 'calle': return <CalleNavidad suelo={1400}>{children}</CalleNavidad>;
    case 'bano': return <Bano lavaboY={1360} vapor>{children}</Bano>;
    case 'cocina': return <Cocina barraY={1380}>{children}</Cocina>;
    case 'playa': return <Playa horizonte={1180}>{children}</Playa>;
    case 'nieve': return <NocheNevada suelo={1380}>{children}</NocheNevada>;
    case 'cama': return <Recamara hora={2}>{children}<Cobija y={1250} c="#c0306a" /></Recamara>;
    default: return <SalaBase>{children}</SalaBase>;
  }
};

const P1: React.FC = () => { // ¿Por qué en el embarazo…
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1020} s={ip(f, [0, 30], [1.0, 1.06])}>
        <Lugar l="recamara">
          <SofiP x={330} y={1000} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [1, 0] }} brazos={{ brazoI: { e: [-200, 240], m: [-30, 330], mano: 'abierta' }, brazoD: { e: [200, 240], m: [40, 330], mano: 'abierta' } }} />
          <Persona r={BARBUDO} x={ip(f, [0, 30], [1100, 760])} y={1000} s={0.85} mov={rebote(f, 1.2, 0.5)} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [-1, 0] }} {...pose('celebra', f)} />
        </Lugar>
      </Cam>
      <Corazones x={760} y={640} n={3} />
    </Stage>
  );
};

const P2: React.FC = () => { // …no quieres a tu esposo ni cerca? (zoom extremo a la nariz)
  const f = useCurrentFrame();
  if (f < 40) {
    const z = ip(f, [20, 40], [1.0, 4.0]);
    return (
      <Stage fondo="ciruela" bokeh={false}>
        <Cam cx={ip(f, [20, 40], [540, 330])} cy={ip(f, [20, 40], [1020, 1000 - 200 * 0.85 + 30])} s={z}>
          <Lugar l="recamara">
            <SofiP x={330} y={1000} s={0.85} mov={susto(f, 2)} cabeza={{ boca: 'abierta', cejas: 'enojo', mira: [1, 0] }} brazos={{ brazoI: { e: [-200, 240], m: [-30, 330] }, brazoD: { e: [220, 60], m: [300, -60], mano: 'abierta' } }} />
            <Persona r={BARBUDO} x={ip(f, [0, 12], [760, 900])} y={1000} s={0.85} mov={susto(f, 2)} cabeza={{ boca: 'o', cejas: 'arriba', mira: [-1, 0] }} {...pose('encoge', f)} />
          </Lugar>
        </Cam>
        <rect width={1080} height={1920} fill="#fff" opacity={lin(f, [34, 40], [0, 0.8])} />
      </Stage>
    );
  }
  const g = f - 40;
  return (
    <LaminaDoc tono="vino">
      <Cam cx={540} cy={1050} s={ip(g, [0, 30], [1.4, 1.0])}>
        <NarizAlarma x={540} y={1120} s={0.85} alarma={1} />
        <Olor x={260} y={1320} c={ASCO} n={3} dir={1} s={-1} />
      </Cam>
      <Impacto x={540} y={1050} t={g / 14} r={300} />
      <Callout x={540} y={1050 + 60} tx={700} ty={1580} t="Nariz" o={lin(g, [8, 16], [0, 1])} s={1.1} />
    </LaminaDoc>
  );
};

const P3: React.FC = () => { // No es que haya dejado de quererte, campeón.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1000} s={ip(f, [0, 70], [1.1, 1.0])}>
        <Lugar l="comedor">
          <SofiP x={330} y={1000} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'preocupado', mira: [1, 0] }} brazos={{ brazoI: { e: [-200, 240], m: [-30, 330] }, brazoD: { e: [220, 60], m: [80, -80], mano: 'abierta' } }} />
          <Persona r={BARBUDO} x={800} y={1000} s={0.85} cabeza={{ boca: 'triste', cejas: 'preocupado', mira: [-1, 0] }} {...pose('encoge', f)} />
        </Lugar>
      </Cam>
      <Corazones x={330} y={600} n={4} />
      {f > 30 && <g transform={`translate(800,600) scale(${pop(f, 30)})`}><circle r={70} fill="#ffd23f" {...P} /><path d="M-30,10 Q0,40 30,10" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" /><path d="M-60,-60 L-30,-90 L0,-60 L30,-90 L60,-60 L50,-40 L-50,-40 Z" fill="#ffb000" {...P} strokeWidth={5} /></g>}
    </Stage>
  );
};

const P4: React.FC = () => { // Es que su nariz está en modo alarma.
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="vino">
      <Cam cx={540} cy={1060} s={ip(f, [0, 89], [0.95, 1.1]) + (f % 12 < 2 ? 0.01 : 0)}>
        <NarizAlarma x={540} y={1160} s={0.8 * pop(f, 0)} alarma={lin(f, [20, 30], [0, 1])} />
      </Cam>
      <Callout x={540} y={1190} tx={620} ty={1600} t="Modo alarma" o={lin(f, [32, 42], [0, 1])} s={1.1} />
      <rect width={1080} height={1920} fill="#ff2a3a" opacity={f > 30 ? 0.06 + 0.06 * Math.sin(f / 2) : 0} />
    </LaminaDoc>
  );
};

const P5: React.FC = () => { // Durante el embarazo, muchas mujeres
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado">
      <Cam cx={540} cy={1000} s={ip(f, [0, 69], [1.08, 1.0])}>
        <Consultorio piso={1420}>

        <Persona r={ANA} x={220} y={1000} s={0.62} panza={PANZA} cabeza={{ boca: 'sonrisa', cejas: 'normal' }} brazoI={{ e: [-200, 240], m: [-30, 330] }} brazoD={{ e: [200, 240], m: [40, 330] }} />
        <SofiP x={540} y={960} s={0.72} cabeza={{ boca: 'sonrisa', cejas: 'arriba' }} brazos={{ brazoI: { e: [-200, 240], m: [-30, 330] }, brazoD: { e: [200, 240], m: [40, 330] } }} mov={rebote(f, 0.5, 0.3)} />
        <Persona r={MARIANA} x={860} y={1000} s={0.62} panza={PANZA} cabeza={{ boca: 'sonrisa', cejas: 'normal' }} brazoI={{ e: [-200, 240], m: [-30, 330] }} brazoD={{ e: [200, 240], m: [40, 330] }} />
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // empiezan a sentir que ciertos olores son insoportables,
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 103], [1000, 900])} s={ip(f, [0, 103], [1.0, 1.4])}>
        <Cocina barraY={1420}>
          <SofiP x={540} y={1060} s={0.9} r={f > 40 ? VERDOSA : SOFI} mov={f > 40 ? susto(f, 40) : undefined}
            cabeza={f > 40 ? { boca: 'ondulada', cejas: 'preocupado', sudor: 1, mejillasLlenas: 1 } : { boca: 'o', cejas: 'arriba' }}
            brazos={{ brazoI: { e: [-200, 120], m: [-40, -40], mano: 'abierta' }, brazoD: { e: [200, 240], m: [40, 330] } }} />
        </Cocina>
        {[[200, 760], [880, 800], [260, 1200], [860, 1250]].map(([x, y], i) => <Olor key={i} x={x} y={y} c={ASCO} n={3} s={0.9} o={lin(f, [i * 6, i * 6 + 10], [0, 1])} />)}
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // especialmente durante los primeros meses.
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="petroleo">
      {Array.from({ length: 9 }).map((_, i) => {
        const x = 200 + (i % 3) * 340, y = 760 + Math.floor(i / 3) * 300;
        const alerta = i < 3;
        return <g key={i} transform={`translate(${x},${y}) scale(${pop(f, i * 3)})`}>
          <rect x={-130} y={-120} width={260} height={240} rx={26} fill={alerta ? '#ff8a8a' : '#f4f1ea'} {...P} />
          <rect x={-130} y={-120} width={260} height={60} rx={20} fill={alerta ? '#e8323c' : '#8a7ae0'} {...P} strokeWidth={5} />
          <text x={0} y={60} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={90} fill="#fff" stroke={INK} strokeWidth={10} paintOrder="stroke">{i + 1}</text>
          {alerta && f > 30 && <Olor x={0} y={-130} c={ASCO} n={2} s={0.5} />}
        </g>;
      })}
      <Callout x={540} y={760} tx={700} ty={540} t="Primer trimestre" o={lin(f, [30, 40], [0, 1])} s={1.05} />
    </LaminaDoc>
  );
};

const P8: React.FC = () => { // El perfume que antes le encantaba
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela">
      <Cam cx={540} cy={1000} s={ip(f, [0, 60], [1.0, 1.1])}>
        <Posada piso={1440}>

        <SofiP x={380} y={1000} s={0.9} cabeza={{ boca: 'sonrisa', cejas: 'arriba', parpado: 0.5, mira: [1, -0.3] }} brazos={{ brazoI: { e: [-200, 240], m: [-30, 330] }, brazoD: { e: [220, 120], m: [300, 0], mano: 'puño' }} } />
        <Perfume x={720} y={960} s={0.8} rocio={1} />
        </Posada>
      </Cam>
      <Corazones x={560} y={700} n={5} />
      {/* recuerdo (sepia) */}
      <rect width={1080} height={1920} fill="#a87a40" opacity={0.12} />
    </Stage>
  );
};

const P9: React.FC = () => { // ahora le provoca náuseas.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso">
      <Cam cx={540} cy={ip(f, [0, 62], [1000, 900])} s={ip(f, [0, 62], [1.0, 1.35])}>
        <Posada piso={1440}>
        <SofiP x={380} y={1000} s={0.9} r={VERDOSA} mov={susto(f, 4)} cabeza={{ boca: 'ondulada', cejas: 'preocupado', sudor: 1, mejillasLlenas: 1, mira: [1, 0] }}
          brazos={{ brazoI: { e: [-200, 120], m: [-40, -40], mano: 'abierta' }, brazoD: { e: [220, 60], m: [300, -40], mano: 'abierta' } }} />
        <Perfume x={760} y={960} s={0.8} ojos="susto" rocio={1} />
        <Olor x={620} y={800} c={ASCO} n={3} />
        </Posada>
      </Cam>
      {f > 6 && <Impacto x={460} y={700} t={(f - 6) / 14} r={220} c={ASCO} />}
    </Stage>
  );
};

const P10: React.FC = () => { // Tu olor,
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={900} s={1.25}>
        <Lugar l="gimnasio">
          <Persona r={BARBUDO} x={540} y={1000} s={0.9} cabeza={{ boca: 'o', cejas: 'arriba', mira: [-0.8, 0.6] }} inclina={-14}
            brazoI={{ e: [-260, -60], m: [-120, -200], mano: 'abierta' }} brazoD={{ e: [200, 240], m: [40, 330] }} />
        </Lugar>
      </Cam>
      <Olor x={300} y={900} c={ASCO} n={3} />
    </Stage>
  );
};

const P11: React.FC = () => { // tu comida favorita,
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor">
      <Cam cx={540} cy={1060} s={1.0}>
        <rect x={-400} y={1250} width={1880} height={800} fill="#8a5a3a" {...P} />
        <Tacos x={540} y={1150} s={1.6 * pop(f, 0)} asco={lin(f, [10, 26], [0, 1])} />
      </Cam>
      {f > 16 && <Tache x={860} y={700} s={pop(f, 16)} />}
    </Stage>
  );
};

const P12: React.FC = () => { // hasta el café de la mañana…
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar">
      <Cam cx={540} cy={1060} s={ip(f, [0, 51], [1.0, 1.1])}>
        <rect x={-400} y={1250} width={1880} height={800} fill="#8a5a3a" {...P} />
        <Cafe x={540} y={1140} s={1.4 * pop(f, 0)} asco={lin(f, [16, 34], [0, 1])} />
      </Cam>
      <g transform="translate(860,640)"><circle r={70} fill="#ffe26a" {...P} />{Array.from({ length: 8 }).map((_, i) => <line key={i} x1={Math.cos(i * 0.785) * 86} y1={Math.sin(i * 0.785) * 86} x2={Math.cos(i * 0.785) * 116} y2={Math.sin(i * 0.785) * 116} stroke="#ffd23f" strokeWidth={10} strokeLinecap="round" />)}</g>
    </Stage>
  );
};

const P13: React.FC = () => { // de repente todo le molesta.
  const f = useCurrentFrame();
  const a = f / 14;
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1000} s={1.0} r={Math.sin(f / 6) * 3}>
        <SofiP x={540} y={1060} s={0.85} r={VERDOSA} cabeza={{ boca: 'ondulada', cejas: 'enojo', sudor: 1, mira: [Math.sin(f / 3), 0] }}
          brazos={{ brazoI: { e: [-200, 120], m: [-40, -40], mano: 'abierta' }, brazoD: { e: [200, 120], m: [40, -40], mano: 'abierta' } }} />
        {[0, 1, 2, 3].map((i) => {
          const x = 540 + Math.cos(a + i * 1.57) * 360, y = 980 + Math.sin(a + i * 1.57) * 300;
          return <g key={i}>
            {i === 0 && <Perfume x={x} y={y} s={0.4} ojos="susto" />}
            {i === 1 && <Cafe x={x} y={y} s={0.4} asco={1} />}
            {i === 2 && <Tacos x={x} y={y} s={0.45} asco={1} />}
            {i === 3 && <g transform={`translate(${x},${y}) scale(0.35)`}><CabezaPersona r={BARBUDO} boca="sonrisa" cejas="arriba" /></g>}
            <Olor x={x} y={y - 60} c={ASCO} n={2} s={0.5} />
          </g>;
        })}
      </Cam>
    </Stage>
  );
};

const P14: React.FC = () => { // Y lo peor es que a veces ni siquiera puede explicar por qué.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1000} s={ip(f, [0, 117], [1.0, 1.1])}>
        <Lugar l="parque">
          <SofiP x={330} y={1000} s={0.85} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [0.5, -0.4] }} brazos={pose('encoge', f)} />
          <Persona r={BARBUDO} x={800} y={1000} s={0.85} cabeza={{ boca: 'plana', cejas: 'picaro', mira: [-1, 0] }} {...pose('piensa', f)} />
        </Lugar>
      </Cam>
      {[0, 1, 2].map((k) => <text key={k} x={240 + k * 70} y={600 - k * 40} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={90 + k * 20} fill="#ffd23f" stroke={INK} strokeWidth={10} paintOrder="stroke" opacity={lin(f, [k * 10, k * 10 + 6], [0, 1])}>?</text>)}
    </Stage>
  );
};

const P15: React.FC = () => { // Pero aquí viene lo curioso:
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1000} s={1.0}>
        <Laboratorio>
          <Persona r={LUPE} x={540} y={1020} s={0.95} mov={salto(f, 0, 140)} cabeza={{ boca: 'grande', cejas: 'arriba' }} {...pose('señala', f)} />
        </Laboratorio>
      </Cam>
      {f > 10 && <g transform={`translate(840,620) scale(${pop(f, 10)})`}>{Array.from({ length: 8 }).map((_, i) => <line key={i} x1={Math.cos(i * 0.785) * 70} y1={Math.sin(i * 0.785) * 70} x2={Math.cos(i * 0.785) * 100} y2={Math.sin(i * 0.785) * 100} stroke="#ffd23f" strokeWidth={8} strokeLinecap="round" />)}
        <circle r={54} fill="#ffe66a" {...P} /><rect x={-22} y={46} width={44} height={34} rx={8} fill="#c8ccd8" {...P} strokeWidth={4} /></g>}
    </Stage>
  );
};

const P16: React.FC = () => { // cuando los científicos hacen pruebas,
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1000} s={ip(f, [0, 59], [1.0, 1.12])}>
        <Laboratorio>
          <SofiP x={330} y={1020} s={0.8} cabeza={{ boca: 'o', cejas: 'arriba', mira: [1, 0] }} brazos={{ brazoI: { e: [-200, 240], m: [-30, 330] }, brazoD: { e: [220, 80], m: [260, -60], mano: 'puño' }} } />
          {/* venda en los ojos */}
          <rect x={330 - 150 * 0.8} y={1020 - 220 * 0.8} width={300 * 0.8} height={50 * 0.8} rx={20} fill="#3f6fae" {...P} strokeWidth={5} />
          <Persona r={LUPE} x={800} y={1020} s={0.8} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [-1, 0] }} brazoI={{ e: [-200, 100], m: [-120, 0], mano: 'abierta' }} brazoD={{ e: [200, 240], m: [40, 330] }} />
          {/* plumones de olor */}
          <g transform={`translate(${330 + 260 * 0.8},${1020 - 60 * 0.8}) rotate(-60)`}><rect x={-14} y={-90} width={28} height={180} rx={12} fill={['#ff5aa0', '#7ed957', '#ffd23f'][Math.floor(f / 20) % 3]} {...P} strokeWidth={5} /></g>
          {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={620 + i * 50} y={1300} width={30} height={110} rx={12} fill={['#ff5aa0', '#7ed957', '#ffd23f', '#6ec8ff', '#ff8a5a'][i]} {...P} strokeWidth={4} />)}
        </Laboratorio>
      </Cam>
      <Callout x={560} y={960} tx={620} ty={600} t="Prueba de olfato" o={lin(f, [10, 20], [0, 1])} s={1.05} />
    </Stage>
  );
};

const P17: React.FC = () => { // no siempre encuentran que las embarazadas tengan un olfato más potente que antes.
  const f = useCurrentFrame();
  const h1 = 420 * ip(f, [6, 40], [0, 1]), h2 = 430 * ip(f, [40, 80], [0, 1]);
  return (
    <LaminaDoc tono="petroleo">
      <g transform="translate(0,0)">
        <rect x={170} y={640} width={760} height={760} rx={40} fill="#fffaf0" {...P} />
        <Ejes x={260} y={1300} w={600} h={540} />
        <rect x={360} y={1300 - h1} width={150} height={h1} rx={12} fill="#8a7ae0" {...P} />
        <rect x={620} y={1300 - h2} width={150} height={h2} rx={12} fill="#f59ac0" {...P} />
        {f > 30 && <g transform={`translate(435,1240) scale(${0.45 * pop(f, 30)})`}><CabezaPersona r={SOFI} boca="sonrisa" cejas="normal" /></g>}
        {f > 70 && <g transform={`translate(695,1240) scale(${0.45 * pop(f, 70)})`}><CabezaPersona r={SOFI} boca="sonrisa" cejas="arriba" /></g>}
        {f > 90 && <text x={565} y={760} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={110} fill="#ffd23f" stroke={INK} strokeWidth={12} paintOrder="stroke" transform={`scale(1)`}>≈</text>}
      </g>
      <Callout x={435} y={1300 - h1 / 2} tx={260} ty={1530} t="Antes" o={lin(f, [14, 22], [0, 1])} s={1.05} />
      <Callout x={695} y={1300 - h2 / 2} tx={820} ty={1530} t="Embarazo" o={lin(f, [50, 58], [0, 1])} s={1.05} />
      <Callout x={260} y={900} tx={360} ty={560} t="Sensibilidad del olfato" o={lin(f, [0, 10], [0, 1])} s={0.95} />
    </LaminaDoc>
  );
};

const P18: React.FC = () => { // Entonces, ¿qué está pasando?
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado">
      <Cam cx={540} cy={ip(f, [0, 72], [960, 860])} s={ip(f, [0, 72], [1.2, 1.6])}>
        <Lugar l="oficina">
          <Persona r={BARBUDO} x={540} y={1000} s={0.9} cabeza={{ boca: 'o', cejas: 'preocupado', mira: [0.5, -0.6] }} {...pose('piensa', f)} />
        </Lugar>
      </Cam>
      <text x={820} y={720} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={200} fill="#ffd23f" stroke={INK} strokeWidth={14} paintOrder="stroke" transform={`rotate(${Math.sin(f / 5) * 10},860,660)`}>?</text>
    </Stage>
  );
};

const P19: React.FC = () => { // Lo que parece cambiar es la reacción del cerebro ante ciertos olores.
  const f = useCurrentFrame();
  if (f < 14) {
    return (
      <Stage fondo="grisMorado" bokeh={false}>
        <Cam cx={330} cy={ip(f, [0, 14], [1000, 830])} s={ip(f, [0, 14], [1.0, 3.6])}>
          <Lugar l="calle"><SofiP x={330} y={1000} s={0.85} cabeza={{ boca: 'o', cejas: 'arriba', mira: [1, 0] }} /></Lugar>
        </Cam>
        <rect width={1080} height={1920} fill="#fff" opacity={lin(f, [8, 14], [0, 0.8])} />
      </Stage>
    );
  }
  const g = f - 14;
  // molécula entra a la nariz y la señal sube al bulbo y al cerebro
  const p = ((g / 40) % 1);
  return (
    <LaminaDoc tono="vino">
      <Cam cx={540} cy={1060} s={ip(g, [0, 20], [1.3, 1.0])}>
        <CabezaPerfil x={480} y={1080} s={2.0} brillo={lin(g, [30, 50], [0, 1])} piel={SOFI.piel} c="#ff9ab8" />
        {/* molécula de olor */}
        <g transform={`translate(${ip(p, [0, 0.5], [1100, 960])},${ip(p, [0, 0.5], [1260, 1250])})`} opacity={p < 0.5 ? 1 : 0}>
          <circle r={20} fill={ASCO} stroke={INK} strokeWidth={4} /><circle cx={26} cy={-12} r={12} fill="#ffd23f" stroke={INK} strokeWidth={3} />
        </g>
        {/* pulso al cerebro */}
        {p > 0.5 && <circle cx={ip(p, [0.5, 1], [900, 540])} cy={ip(p, [0.5, 1], [1180, 1000])} r={22} fill="#fff6a0" stroke={INK} strokeWidth={4} />}
      </Cam>
      {g < 12 && <Impacto x={540} y={1060} t={g / 12} r={260} c="#fff6a0" />}
      <Callout x={540 + (480 + 30 * 2 - 540)} y={1060 + (1080 + 40 * 2 - 1060)} tx={500} ty={1580} t="Bulbo olfatorio" o={lin(g, [10, 18], [0, 1])} s={1.0} />
      <Callout x={480} y={900} tx={640} ty={600} t="Cerebro" o={lin(g, [26, 34], [0, 1])} s={1.05} />
      <Callout x={480 + 50} y={1080 + 60} tx={600} ty={1440} t="Asco o agrado" o={lin(g, [50, 58], [0, 1])} s={1.0} />
    </LaminaDoc>
  );
};

const P20: React.FC = () => { // Es decir, algo que antes olía normal
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="petroleo">
      <Medidor x={540} y={1100} s={2.0 * pop(f, 0)} v={ip(f, [0, 30], [0.5, 0.85])} />
      <Cafe x={540} y={1430} s={0.6} asco={0} />
      <Callout x={540 + 140 * 2 * 0.7} y={1100 - 140 * 2 * 0.7} tx={800} ty={600} t="Agrado" o={lin(f, [10, 18], [0, 1])} s={1.1} />
    </LaminaDoc>
  );
};

const P21: React.FC = () => { // ahora puede darle asco o provocarle ganas de vomitar.
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="vino">
      <Medidor x={540} y={980} s={1.6} v={ip(f, [0, 24], [0.85, 0.06])} />
      <Cafe x={300} y={1340} s={0.5} asco={1} />
      <g transform={`translate(760,1350) scale(${0.5 * pop(f, 30)})`}><CabezaPersona r={VERDOSA} boca="ondulada" cejas="preocupado" sudor={1} mejillasLlenas={1} /></g>
      <Callout x={540 - 140 * 1.6 * 0.7} y={980 - 140 * 1.6 * 0.7} tx={260} ty={560} t="Asco" o={lin(f, [20, 28], [0, 1])} s={1.2} />
      {f > 22 && <Impacto x={420} y={860} t={(f - 22) / 14} r={200} c={ASCO} />}
    </LaminaDoc>
  );
};

const P22: React.FC = () => { // Esto podría estar relacionado con los cambios hormonales del embarazo,
  const f = useCurrentFrame();
  const t = ip(f, [6, 90], [0, 1]);
  const curva = (k: number, h: number) => Array.from({ length: 30 }).map((_, i) => {
    const x = 220 + i * 22, u = i / 29;
    const y = 1440 - h * (k === 0 ? Math.sin(Math.min(1, u * 2.2) * Math.PI / 2) * (u > 0.45 ? 1 - (u - 0.45) * 0.9 : 1) : u);
    return `${i ? 'L' : 'M'}${x},${y}`;
  }).join(' ');
  return (
    <LaminaDoc tono="ambar">
      <rect x={130} y={900} width={820} height={660} rx={40} fill="#fffaf0" {...P} />
      <Ejes x={220} y={1440} w={640} h={460} />
      {[['#e8323c', 0, 420], ['#ff8ac0', 1, 380], ['#8a7ae0', 1, 300]].map(([c, k, h], i) => (
        <path key={i} d={curva(k as number, h as number)} fill="none" stroke={c as string} strokeWidth={12} strokeLinecap="round" pathLength={1} strokeDasharray={`${t} 2`} />
      ))}
      <Hormona x={250} y={720} s={0.55} c="#e8323c" acc="corona" ojos="feliz" baila={1} />
      <Hormona x={540} y={700} s={0.55} c="#ff8ac0" acc="moño" ojos="feliz" baila={1} seed={2} />
      <Hormona x={830} y={720} s={0.55} c="#8a7ae0" acc="lentes" ojos="feliz" baila={1} seed={4} />
      {[['#e8323c', 'hCG', 200], ['#ff8ac0', 'Estrógeno', 380], ['#8a7ae0', 'Progesterona', 640]].map(([c, t, x], i) => (
        <g key={i} opacity={lin(f, [10 + i * 20, 18 + i * 20], [0, 1])}>
          <circle cx={x as number} cy={970} r={14} fill={c as string} stroke={INK} strokeWidth={4} />
          <text x={(x as number) + 24} y={982} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={34} fill={INK}>{t}</text>
        </g>
      ))}
    </LaminaDoc>
  );
};

const P23: React.FC = () => { // aunque todavía no se sabe exactamente por qué sucede.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1000} s={1.0}>
        <Laboratorio>
          <Persona r={LUPE} x={380} y={1020} s={0.85} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [1, -0.5] }} {...pose('encoge', f)} />
        </Laboratorio>
      </Cam>
      {/* rompecabezas incompleto */}
      <g transform={`translate(780,760) scale(${pop(f, 4)})`}>
        {[[0, 0], [1, 0], [0, 1]].map(([i, j], k) => <rect key={k} x={-120 + i * 120} y={-120 + j * 120} width={116} height={116} rx={12} fill={['#7ed957', '#6ec8ff', '#ffd23f'][k]} {...P} strokeWidth={5} />)}
        <rect x={0} y={0} width={116} height={116} rx={12} fill="none" stroke="#fff" strokeWidth={6} strokeDasharray="14 10" />
        <text x={58} y={90} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={90} fill="#fff" stroke={INK} strokeWidth={8} paintOrder="stroke">?</text>
      </g>
    </Stage>
  );
};

const P24: React.FC = () => { // Y aunque se cree que esta reacción podría ayudar a evitar ciertos alimentos o sustancias desagradables,
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="petroleo">
      <NarizAlarma x={540} y={1250} s={0.5} alarma={0} />
      {/* escudo frente a la nariz */}
      <g transform={`translate(540,800) scale(${pop(f, 20) * 1.1})`}>
        <path d="M0,-130 L110,-90 Q110,50 0,130 Q-110,50 -110,-90 Z" fill="#3f7fe0" fillOpacity={0.85} {...P} />
        <path d="M-40,0 L-10,32 L48,-36" fill="none" stroke="#fff" strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {/* cosas que rebotan: humo y comida echada a perder */}
      {[0, 1, 2].map((i) => {
        const p = ((f / 50 + i / 3) % 1);
        const x = i === 1 ? 980 - p * 330 : 100 + p * 330, y = 560 + i * 80;
        return <g key={i} transform={`translate(${x},${y})`}>
          {i === 0 && <g><path d="M-60,0 Q-30,-40 0,0 Q30,-40 60,0 Q30,40 0,0 Q-30,40 -60,0 Z" fill="#8a8a9a" {...P} strokeWidth={4} /></g>}
          {i === 1 && <g><ellipse rx={70} ry={50} fill="#c8b890" {...P} strokeWidth={5} />{[[-20, -10], [20, 10], [0, -24]].map(([a, b], k) => <circle key={k} cx={a} cy={b} r={12} fill="#6a9a3a" />)}</g>}
          {i === 2 && <g><rect x={-30} y={-70} width={60} height={140} rx={16} fill="#6a3a1a" {...P} strokeWidth={5} /><rect x={-14} y={-100} width={28} height={36} fill="#6a3a1a" {...P} strokeWidth={4} /></g>}
        </g>;
      })}
      <Callout x={540 + 80} y={800} tx={700} ty={1600} t="¿Escudo?" o={lin(f, [30, 40], [0, 1])} s={1.1} />
    </LaminaDoc>
  );
};

const P25: React.FC = () => { // no está demostrado que su función sea proteger directamente al bebé.
  const f = useCurrentFrame();
  return (
    <LaminaDoc tono="vino">
      {/* panza con bebé esquemático dentro */}
      <g transform={`translate(540,1060) scale(${pop(f, 0)})`}>
        <circle r={300} fill="#f59ac0" {...P} />
        <circle r={240} fill="#ffd0e0" {...P} strokeWidth={5} />
        <g transform="translate(-10,10)">
          <circle cx={-60} cy={-50} r={80} fill="#f4c0a0" {...P} />
          <path d="M-10,0 Q120,-20 130,90 Q120,170 10,150 Q-60,130 -40,40 Z" fill="#f4c0a0" {...P} />
          <path d="M-90,-60 q12,-10 24,0" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
          <path d="M-60,-10 q16,10 30,0" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
        </g>
      </g>
      <g transform={`translate(${ip(f, [0, 40], [900, 820])},760) scale(${pop(f, 20) * 0.9})`}>
        <path d="M0,-130 L110,-90 Q110,50 0,130 Q-110,50 -110,-90 Z" fill="#3f7fe0" fillOpacity={0.85} {...P} />
        <text x={0} y={40} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={130} fill="#fff" stroke={INK} strokeWidth={10} paintOrder="stroke">?</text>
      </g>
      {f > 60 && <Tache x={260} y={720} s={pop(f, 60) * 1.1} />}
      <Callout x={540} y={1060} tx={560} ty={1520} t="No demostrado" o={lin(f, [60, 70], [0, 1])} s={1.1} />
    </LaminaDoc>
  );
};

const P26: React.FC = () => { // Así que, si tu esposa ya no soporta tu perfume,
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1000} s={1.0}>
        <Lugar l="bano">
          <SofiP x={ip(f, [20, 60], [330, 200])} y={1000} s={0.85} r={f > 30 ? VERDOSA : SOFI} cabeza={{ boca: 'ondulada', cejas: 'enojo', mira: [1, 0], sudor: f > 30 ? 1 : 0 }}
            brazos={{ brazoI: { e: [-200, 120], m: [-40, -40], mano: 'abierta' }, brazoD: { e: [220, 60], m: [300, -60], mano: 'abierta' } }} />
          <Persona r={BARBUDO} x={800} y={1000} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'picaro', mira: [-1, 0] }} brazoI={{ e: [-200, 40], m: [-160, -120], mano: 'puño' }} brazoD={{ e: [200, 240], m: [40, 330] }} />
        </Lugar>
        <Perfume x={800 - 170 * 0.85} y={1000 - 160 * 0.85} s={0.3} rocio={1} />
      </Cam>
      <Olor x={420} y={800} c={ASCO} n={3} o={lin(f, [20, 30], [0, 1])} />
    </Stage>
  );
};

const P27: React.FC = () => { // tu aliento o que te acerques demasiado,
  const f = useCurrentFrame();
  const bx = ip(f, [20, 60], [820, 620]);
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1000} s={1.0}>
        <Lugar l="playa">
          <SofiP x={260} y={1000} s={0.85} r={VERDOSA} mov={f > 56 ? susto(f, 56) : undefined} cabeza={{ boca: 'ondulada', cejas: 'enojo', mira: [1, 0], sudor: 1 }}
            brazos={{ brazoI: { e: [-200, 240], m: [-30, 330] }, brazoD: { e: [220, 60], m: [300, -60], mano: 'abierta' } }} />
          <Persona r={BARBUDO} x={bx} y={1000} s={0.85} mov={rebote(f, 1.0, 0.4)} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [-1, 0] }} {...pose('saluda', f)} />
        </Lugar>
        {/* aliento */}
        <g transform={`translate(${bx - 160},${1000 - 170 * 0.85})`} opacity={lin(f, [4, 12], [0, 1])}>
          {[0, 1, 2].map((k) => <circle key={k} cx={-k * 50} cy={Math.sin(f / 4 + k) * 10} r={30 + k * 8} fill={ASCO} opacity={0.6} stroke={INK} strokeWidth={4} />)}
        </g>
      </Cam>
      <Cifra x={540} y={1560} texto={`${(Math.abs(bx - 260) / 300).toFixed(1)} m`} s={0.45} />
    </Stage>
  );
};

const P28: React.FC = () => { // no te lo tomes personal.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1000} s={ip(f, [0, 51], [1.0, 1.1])}>
        <Lugar l="nieve">
          <SofiP x={260} y={1000} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, 0] }} brazos={{ brazoI: { e: [-200, 240], m: [-30, 330] }, brazoD: { e: [220, 40], m: [120, -60], mano: 'abierta' } }} />
          <Persona r={BARBUDO} x={820} y={1000} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-1, 0] }} {...pose('pulgar', f)} />
        </Lugar>
      </Cam>
      {/* beso a distancia */}
      {[0, 1, 2].map((k) => {
        const p = ((f / 30 + k / 3) % 1);
        return <g key={k} transform={`translate(${400 + p * 360},${700 - Math.sin(p * Math.PI) * 120}) scale(${0.6 + p * 0.3})`}><path d="M0,40 C-40,10 -60,-20 -40,-40 C-25,-55 -5,-48 0,-34 C5,-48 25,-55 40,-40 C60,-20 40,10 0,40 Z" fill="#ff5aa0" stroke={INK} strokeWidth={5} /></g>;
      })}
    </Stage>
  );
};

const P29: React.FC = () => { // ¡Guarda el perfume, campeón,
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado">
      <Cam cx={540} cy={1000} s={1.0}>
        <Recamara hora={2}>

        {/* cajón */}
        <rect x={560} y={1100} width={400} height={300} rx={16} fill="#8a5a3a" {...P} />
        <rect x={560 + ip(f, [0, 20, 40], [0, 120, 0])} y={1130} width={380} height={120} rx={10} fill="#a8744a" {...P} strokeWidth={5} />
        <Perfume x={ip(f, [0, 30], [400, 760])} y={ip(f, [0, 30], [800, 1160])} s={0.35} ojos="susto" r={f * 4} />
        <Persona r={BARBUDO} x={320} y={1000} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, 0.4] }} brazoD={{ e: [220, 60], m: [320, -20], mano: 'abierta' }} brazoI={{ e: [-200, 240], m: [-30, 330] }} />
        </Recamara>
      </Cam>
    </Stage>
  );
};

const P30: React.FC = () => { // que ahora hasta respirar cerca de ella puede ser un problema! (remate)
  const f = useCurrentFrame();
  const ahoga = lin(f, [10, 80], [0, 1]);
  const morado: Rasgos = { ...BARBUDO, piel: mix(BARBUDO.piel, '#8a6ad0', ahoga * 0.5), pielS: mix(BARBUDO.pielS, '#6a4ab0', ahoga * 0.5) };
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={560} cy={ip(f, [0, 159], [1000, 900])} s={ip(f, [0, 159], [1.0, 1.25])}>
        <Lugar l="cama">
          <SofiP x={300} y={1000} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [1, 0] }} brazos={{ brazoI: { e: [-200, 240], m: [-30, 330] }, brazoD: { e: [200, 240], m: [40, 330] } }} />
          <Persona r={morado} x={680} y={1000} s={0.85} cabeza={f > 120 ? { boca: 'sonrisa', cejas: 'picaro', ojoGuino: true, mejillasLlenas: 1 } : { boca: 'plana', cejas: 'arriba', mejillasLlenas: 1, sudor: ahoga, mira: [-0.6, 0] }}
            {...(f > 120 ? pose('pulgar', f) : pose('jarras', f))} />
        </Lugar>
      </Cam>
      {f > 30 && <g transform={`translate(880,620) scale(${pop(f, 30) * 0.9})`}>
        <circle r={90} fill="#fff6e6" {...P} />
        <line x1={0} y1={0} x2={0} y2={-64} stroke={INK} strokeWidth={8} strokeLinecap="round" transform={`rotate(${f * 6})`} />
        <circle r={10} fill={INK} />
      </g>}
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [30, P2, 'fundido'], [101, P3, 'destello'], [171, P4, 'zoom'], [260, P5, 'barrido'], [329, P6, 'empuje'], [432, P7, 'iris'],
  [507, P8, 'fundido'], [567, P9, 'destello'], [629, P10, 'barrido'], [658, P11, 'barrido'], [695, P12, 'empuje'], [746, P13, 'zoom'], [812, P14, 'fundido'],
  [929, P15, 'destello'], [981, P16, 'barrido'], [1040, P17, 'iris'], [1176, P18, 'fundido'], [1248, P19, 'zoom'], [1371, P20, 'barrido'], [1448, P21, 'empuje'],
  [1556, P22, 'iris'], [1660, P23, 'fundido'], [1769, P24, 'barrido'], [1942, P25, 'zoom'], [2069, P26, 'destello'], [2164, P27, 'empuje'], [2237, P28, 'fundido'],
  [2288, P29, 'barrido'], [2338, P30, 'iris'],
];
const CLAVES = ['cerca?', 'campeón.', 'alarma.', 'embarazo,', 'insoportables,', 'primeros', 'perfume', 'náuseas.', 'olor,', 'favorita,', 'café', 'molesta.',
  'explicar', 'curioso:', 'pruebas,', 'potente', 'pasando?', 'cerebro', 'normal', 'asco', 'hormonales', 'sabe', 'evitar', 'demostrado', 'soporta', 'aliento',
  'personal.', '¡Guarda', 'respirar'];

export const Componente: React.FC = () => (
  <Realce>
    <Caricatura>
      <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />
    </Caricatura>
  </Realce>
);
