/**
 * El VPH es más común de lo que crees (2026-12-01) — 35 s
 * Protagonistas: Dra. Lupe y el barbudo; el resto del reparto como «casi todas las personas».
 * Virus = bolita morada con perillas; defensas = policías blancos; vacuna = escudo.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, INK, SW, mix, rnd, Video, PlanoDef } from '../../lib/base';
import { Barbudo, Cabeza } from '../../lib/Barbudo';
import { Persona, CabezaPersona, REPARTO, Rasgos } from '../../lib/Reparto';
import { Cifra, Corazones } from '../../lib/Utileria';
import { Laboratorio, CalendarioPared } from '../../lib/Lugares';
import { Tapiz, Piso } from '../../lib/Escenarios';
import tiempos from './tiempos.json';

export const TOTAL = 1050;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const LUPE = REPARTO.doctora;
const GENTE: Rasgos[] = [REPARTO.pareja, REPARTO.oficinista, REPARTO.deportista, REPARTO.abuelo, REPARTO.abuela, REPARTO.doctora, REPARTO.pareja, REPARTO.oficinista, REPARTO.deportista, REPARTO.abuela];

/** Virus del papiloma: esfera morada con perillas y cara pícara */
const Virus: React.FC<{ x: number; y: number; s?: number; cara?: 'picaro' | 'susto' | 'malo'; seed?: number }> = ({ x, y, s = 1, cara = 'picaro', seed = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y + Math.sin(f / 6 + seed) * 8}) scale(${s}) rotate(${Math.sin(f / 9 + seed) * 10})`}>
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return <circle key={i} cx={Math.cos(a) * 78} cy={Math.sin(a) * 78} r={18} fill="#8a5ad0" {...P} strokeWidth={4} />;
      })}
      <circle r={80} fill="#a87ae8" {...P} />
      {[[-30, -40], [30, 30], [-40, 30], [36, -30]].map(([dx, dy], i) => <path key={i} transform={`translate(${dx},${dy})`} d="M-12,0 L-6,-10 L6,-10 L12,0 L6,10 L-6,10 Z" fill="none" stroke="#7a4ab8" strokeWidth={4} />)}
      {[-26, 26].map((ex) => (
        <g key={ex}>
          <ellipse cx={ex} cy={-6} rx={16} ry={cara === 'susto' ? 22 : 18} fill="#fff" {...P} strokeWidth={4} />
          <circle cx={ex + (cara === 'picaro' ? 5 : 0)} cy={cara === 'susto' ? -8 : -2} r={cara === 'susto' ? 6 : 8} fill={INK} />
          {cara !== 'susto' && <line x1={ex - 18} y1={-30 + (ex < 0 ? (cara === 'malo' ? -6 : 0) : (cara === 'malo' ? 6 : -8))} x2={ex + 18} y2={-30 + (ex < 0 ? (cara === 'malo' ? 6 : -8) : (cara === 'malo' ? -6 : 0))} stroke={INK} strokeWidth={7} strokeLinecap="round" />}
        </g>
      ))}
      <path d={cara === 'susto' ? 'M-12,34 Q0,22 12,34 Q0,46 -12,34 Z' : 'M-24,28 Q0,48 30,20'} fill={cara === 'susto' ? '#7a2030' : 'none'} stroke={INK} strokeWidth={6} strokeLinecap="round" />
    </g>
  );
};

/** Defensa (glóbulo blanco policía) */
const Defensa: React.FC<{ x: number; y: number; s?: number; corre?: number }> = ({ x, y, s = 1, corre = 0 }) => {
  const f = useCurrentFrame();
  const b = Math.abs(Math.sin(f / 3)) * 16 * corre;
  return (
    <g transform={`translate(${x},${y - b}) scale(${s})`}>
      <path d="M0,-90 C70,-96 100,-40 96,10 C100,70 60,100 0,96 C-60,100 -100,70 -96,10 C-100,-40 -70,-96 0,-90 Z" fill="#f4f6fa" {...P} />
      <ellipse cx={-30} cy={-50} rx={22} ry={10} fill="#fff" />
      <path d="M-70,-70 Q-70,-120 0,-120 Q70,-120 70,-70 Z" fill="#2a3a7a" {...P} />
      <rect x={-80} y={-78} width={160} height={20} rx={8} fill="#1a2a5a" {...P} strokeWidth={4} />
      <circle cx={0} cy={-100} r={12} fill="#ffd23f" {...P} strokeWidth={3} />
      {[-26, 26].map((ex) => <g key={ex}><ellipse cx={ex} cy={-10} rx={13} ry={16} fill="#fff" {...P} strokeWidth={4} /><circle cx={ex + 4} cy={-8} r={7} fill={INK} /></g>)}
      <line x1={-40} y1={-34} x2={-12} y2={-28} stroke={INK} strokeWidth={6} strokeLinecap="round" /><line x1={40} y1={-34} x2={12} y2={-28} stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <path d="M-18,34 L18,34" stroke={INK} strokeWidth={6} strokeLinecap="round" />
    </g>
  );
};

/** Mini cabeza del reparto */
const Cabecita: React.FC<{ x: number; y: number; r: Rasgos; s?: number; virus?: number; bien?: boolean }> = ({ x, y, r, s = 0.42, virus = 0, bien }) => (
  <g transform={`translate(${x},${y})`}>
    <g transform={`scale(${s})`}><CabezaPersona r={r} boca={bien ? 'sonrisa' : virus > 0 ? 'o' : 'sonrisa'} cejas={virus > 0 && !bien ? 'arriba' : 'normal'} /></g>
    {virus > 0 && <Virus x={60} y={-90} s={0.28 * virus} seed={x} />}
  </g>
);

// =============== planos ===============
const P1: React.FC = () => { // Casi todas las personas tendrán el virus del papiloma alguna vez.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela">
      <Cam cx={540} cy={ip(f, [0, 117], [1080, 1040])} s={ip(f, [0, 117], [1.2, 0.95])}>
        {GENTE.slice(0, 9).map((r, i) => (
          <Cabecita key={i} x={210 + (i % 3) * 330} y={720 + Math.floor(i / 3) * 360} r={r} s={0.6} virus={pop(f, 20 + i * 5) * 1.3} />
        ))}
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // El VPH es la infección de transmisión sexual más común: más de ocho de cada diez personas lo tendrán en su vida.
  const f = useCurrentFrame();
  const n = Math.min(8, Math.floor(lin(f, [130, 200], [0, 8.99])));
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 223], [1.0, 1.05])}>
        <Laboratorio mesa={false}>
          {f < 110 ? (
            <g>
              <Persona r={LUPE} x={300} y={1200} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, -0.3] }} brazoD={{ e: [230, 60], m: [330, -80], mano: 'señala', rot: 30 }} />
              {/* podio del n.º 1 con el virus */}
              <rect x={600} y={1100} width={300} height={400} rx={20} fill="#c8a060" {...P} />
              <Cifra x={750} y={1330} texto="1" s={0.7} />
              <Virus x={750} y={980} s={0.9 * pop(f, 15)} cara="picaro" />
            </g>
          ) : (
            <g>
              {GENTE.map((r, i) => <Cabecita key={i} x={170 + (i % 5) * 185} y={i < 5 ? 820 : 1120} r={r} s={0.36} virus={i < n ? 1 : 0} />)}
              <Cifra x={540} y={1530} texto={`${n} / 10`} s={0.75} />
            </g>
          )}
        </Laboratorio>
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // Y la mayoría ni se entera: en nueve de cada diez casos, el cuerpo lo elimina solo en un par de años.
  const f = useCurrentFrame();
  const echa = ip(f, [60, 150], [0, 1]);
  return (
    <Stage fondo="noche">
      <Cam cx={540} cy={1050} s={ip(f, [0, 190], [1.05, 1.0])}>
        {f < 50 ? (
          <g>
            <Barbudo x={540} y={1200} s={0.9} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [0.3, -0.3] }} />
            <Virus x={ip(f, [0, 40], [900, 760])} y={760} s={0.4} cara="picaro" />
          </g>
        ) : (
          <g>
            <CalendarioPared x={830} y={700} s={0.7} hojas={Math.floor(echa * 24)} />
            {[0, 1, 2].map((k) => (
              <Virus key={k} x={400 - echa * 700 + k * 90} y={1150 + k * 60} s={0.5} cara="susto" seed={k} />
            ))}
            {[0, 1].map((k) => <Defensa key={k} x={700 - echa * 640 + k * 160} y={1150 + k * 80} s={0.7} corre={1} />)}
            <Cifra x={540} y={1560} texto="9 / 10" s={0.75} />
          </g>
        )}
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // Pero cuando se queda, algunos tipos pueden causar verrugas o, con los años, cáncer.
  const f = useCurrentFrame();
  const alerta = f > 60;
  return (
    <Stage fondo="calor">
      <Cam cx={540} cy={1050} s={ip(f, [0, 170], [1.05, 1.2])}>
        {/* el virus se esconde en un rincón y sonríe */}
        <rect x={150} y={1250} width={300} height={260} rx={20} fill="#3a1a2a" {...P} />
        <Virus x={300} y={1240} s={0.7} cara="malo" />
        {alerta && (
          <g transform={`translate(760,900) scale(${pop(f, 60)})`}>
            <path d="M0,-170 L170,130 L-170,130 Z" fill="#ffd23f" {...P} strokeWidth={10} />
            <rect x={-16} y={-70} width={32} height={120} rx={14} fill={INK} />
            <circle cx={0} cy={90} r={20} fill={INK} />
          </g>
        )}
        <Persona r={LUPE} x={ip(f, [0, 30], [1300, 860])} y={1450} s={0.6} cabeza={{ boca: 'plana', cejas: 'preocupado', mira: [-1, -0.2] }} />
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // La buena noticia: hay vacuna, y funciona mejor antes de cualquier contacto.
  const f = useCurrentFrame();
  const vacuna = ip(f, [20, 45], [0, 1]);
  const escudo = ip(f, [50, 70], [0, 1]);
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={ip(f, [0, 70, 155], [460, 540, 640])} cy={1050} s={ip(f, [0, 70, 155], [1.15, 1.0, 1.05])}>
        <rect x={-300} y={-200} width={1680} height={1700} fill="#2a5a5a" />
        <Tapiz y0={-200} y1={1450} color="#3a7070" />
        <Piso y={1500} color="#1f3a3a" />
        <Persona r={LUPE} x={260} y={1150} s={0.85} cabeza={{ boca: 'sonrisa', mira: [1, 0] }} brazoD={{ e: [230, 60], m: [360 + vacuna * 60, 0], mano: 'puño' }} />
        {/* jeringa caricatura */}
        <g transform={`translate(${430 + vacuna * 60},${1130}) rotate(10)`}>
          <rect x={0} y={-22} width={150} height={44} rx={10} fill="#e8f4fa" {...P} />
          <rect x={10} y={-14} width={100 * (1 - vacuna)} height={28} rx={6} fill="#6ec8ff" />
          <rect x={150} y={-6} width={60} height={12} fill="#c8ccd8" {...P} strokeWidth={3} />
          <rect x={-40} y={-30} width={40} height={60} rx={8} fill="#c8ccd8" {...P} strokeWidth={4} />
        </g>
        <Barbudo x={760} y={1150} s={0.85} cabeza={{ boca: vacuna > 0.5 ? 'sonrisa' : 'dientes', cejas: vacuna > 0.5 ? 'normal' : 'preocupado', mira: [-1, 0] }}
          brazoI={{ e: [-240, 120], m: [-180, 230] }} />
        {vacuna > 0.9 && <rect x={540} y={1180} width={50} height={22} rx={8} fill="#ffcf9a" {...P} strokeWidth={3} />}
        {/* escudo burbuja que rebota virus */}
        {escudo > 0 && (
          <g>
            <ellipse cx={760} cy={1050} rx={320 * escudo} ry={420 * escudo} fill="#9fe4ff" opacity={0.18} stroke="#9fe4ff" strokeWidth={10} />
            {[0, 1].map((k) => {
              const p = ((f - 70 + k * 25) % 50) / 50;
              const d = p < 0.5 ? p * 2 : 2 - p * 2;
              return f > 70 ? <Virus key={k} x={1200 - d * 120} y={800 + k * 400} s={0.35} cara={d > 0.8 ? 'susto' : 'picaro'} seed={k} /> : null;
            })}
          </g>
        )}
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // Así que la vacuna no es exagerar: es ganarle la carrera al virus. (+ remate)
  const f = useCurrentFrame();
  const avance = ip(f, [20, 120], [0, 1], (x) => x);
  const meta = f > 120;
  return (
    <Stage fondo="ciruela">
      <Cam cx={ip(f, [0, 120, 195], [400, 700, 760])} cy={ip(f, [0, 195], [1100, 1000])} s={ip(f, [0, 120, 195], [1.0, 1.0, 1.35])}>
        <rect x={-300} y={1250} width={1700} height={300} fill="#c0553f" {...P} />
        {[0, 1, 2].map((k) => <rect key={k} x={-300 + k * 600} y={1390} width={300} height={14} fill="#fff" opacity={0.6} />)}
        {/* meta a cuadros */}
        {Array.from({ length: 16 }).map((_, i) => <rect key={i} x={960 + (i % 2) * 30} y={1250 + Math.floor(i / 2) * 37} width={30} height={37} fill={(i + Math.floor(i / 2)) % 2 ? '#fff' : INK} />)}
        <Virus x={100 + avance * 700} y={1360} s={0.55} cara={meta ? 'susto' : 'malo'} />
        <g transform={`translate(${160 + avance * 840},${1150 - Math.abs(Math.sin(f / 3)) * (meta ? 0 : 20)})`}>
          <ellipse cx={0} cy={-120} rx={250} ry={330} fill="#9fe4ff" opacity={0.15} stroke="#9fe4ff" strokeWidth={8} />
          <Barbudo x={0} y={0} s={0.7} cabeza={{ boca: meta ? 'grande' : 'dientes', cejas: meta ? 'arriba' : 'enojo', mira: meta ? [0, 0] : [1, 0], ojoGuino: f > 160 }}
            brazoI={meta ? { e: [-220, -60], m: [-200, -260], mano: 'puño' } : { e: [-230, 120], m: [-280, 0], mano: 'puño' }}
            brazoD={meta ? { e: [220, -60], m: [200, -260], mano: 'puño' } : { e: [230, 120], m: [300, 220], mano: 'puño' }} />
        </g>
        {meta && <Corazones x={1000} y={700} n={4} c="#ffd23f" />}
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [117, P2, 'zoom'], [340, P3, 'barrido'], [530, P4, 'destello'], [700, P5, 'iris'], [855, P6, 'barrido'],
];
const CLAVES = ['papiloma', 'VPH', 'común', 'ocho', 'nueve', 'años', 'verrugas', 'cáncer', 'vacuna', 'contacto', 'exagerar', 'carrera'];

export const Componente: React.FC = () => <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />;
