/**
 * Cuando bajas de peso, la grasa sale por tu boca (2026-12-03) — 42,7 s + remate
 * Protagonista: Vale. Secundarios: El Godín y la Dra. Lupe.
 * Meerman y Brown (BMJ, 2014): 84 % de la grasa oxidada sale como CO2 por los pulmones y 16 % como agua.
 * Universidad de Bath (The Lancet Planetary Health, 2026): el metabolismo humano emite ~2 050 millones de t de CO2 al año.
 * Las moléculas son personajes: grasita amarilla, O2 (dos bolitas rojas), CO2 (bolita gris con dos rojas). Sin texto salvo cifras.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Gota, Video, PlanoDef } from '../../lib/base';
import { Persona, REPARTO } from '../../lib/Reparto';
import { Ojitos, Boquita, Pulmones } from '../../lib/Cuerpo';
import type { Ojos } from '../../lib/Cuerpo';
import { Cifra, BurbujaSueno } from '../../lib/Utileria';
import { TejidoCuerpo } from '../../lib/Invierno';
import { Gimnasio, Oficina, Laboratorio, Mancuerna } from '../../lib/Lugares';
import { Grasita } from '../../lib/Escenas2';
import tiempos from './tiempos.json';

export const TOTAL = 1336;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const VALE = REPARTO.deportista;
const GODIN = REPARTO.oficinista;
const LUPE = REPARTO.doctora;

// ---------- personajes y utilería propios ----------
/** Molécula de oxígeno O2: dos bolitas rojas con ojitos */
const O2: React.FC<{ x: number; y: number; s?: number; r?: number; ojos?: Ojos }> = ({ x, y, s = 1, r = 0, ojos = 'feliz' }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <circle cx={-30} r={40} fill="#ff5a5a" {...P} strokeWidth={5} />
    <circle cx={30} r={40} fill="#ff5a5a" {...P} strokeWidth={5} />
    <ellipse cx={-40} cy={-16} rx={12} ry={7} fill="#fff" opacity={0.6} />
    <g transform={`rotate(${-r})`}><Ojitos y={0} sep={30} r={11} tipo={ojos} piel="#ff5a5a" /></g>
  </g>
);

/** Molécula de CO2: carbono gris con dos oxígenos rojos y carita */
const CO2: React.FC<{ x: number; y: number; s?: number; r?: number; ojos?: Ojos; boca?: 'sonrisa' | 'o' | 'grande' }> = ({ x, y, s = 1, r = 0, ojos = 'feliz', boca = 'sonrisa' }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <circle cx={-68} r={34} fill="#ff5a5a" {...P} strokeWidth={5} />
    <circle cx={68} r={34} fill="#ff5a5a" {...P} strokeWidth={5} />
    <circle r={48} fill="#5a5f6e" {...P} strokeWidth={5} />
    <ellipse cx={-16} cy={-22} rx={14} ry={7} fill="#fff" opacity={0.4} />
    <Ojitos y={-6} sep={18} r={11} tipo={ojos} piel="#5a5f6e" />
    <Boquita y={20} tipo={boca} w={12} />
  </g>
);

/** Nube de aliento (vaho) con contenido opcional dentro */
const Aliento: React.FC<{ x: number; y: number; s?: number; o?: number; children?: React.ReactNode }> = ({ x, y, s = 1, o = 1, children }) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    {[[-110, 10, 90], [-30, -50, 110], [80, -20, 100], [130, 50, 80], [0, 60, 100]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill="#eaf4ff" {...P} />)}
    {[[-110, 10, 84], [-30, -50, 104], [80, -20, 94], [130, 50, 74], [0, 60, 94]].map(([cx, cy, r], i) => <circle key={'i' + i} cx={cx} cy={cy} r={r} fill="#eaf4ff" />)}
    {children}
  </g>
);

/** Planeta Tierra que gira */
const Tierra: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 300 }) => {
  const f = useCurrentFrame();
  const d = (f * 2) % 800;
  const masas = [[-200, -120, 110, 70], [60, -40, 130, 100], [-60, 140, 90, 60], [260, 120, 80, 60], [-360, 60, 90, 120]];
  return (
    <g transform={`translate(${x},${y})`}>
      <circle r={r + 40} fill="#6ec8ff" opacity={0.15} />
      <clipPath id="tierraC"><circle r={r} /></clipPath>
      <circle r={r} fill="#2a7ad0" {...P} />
      <g clipPath="url(#tierraC)" transform={`scale(${r / 300})`}>
        {[-800, 0].map((o) => <g key={o} transform={`translate(${o + d},0)`}>{masas.map(([mx, my, rx, ry], i) => <ellipse key={i} cx={mx} cy={my} rx={rx} ry={ry} fill="#4ccf6a" stroke={INK} strokeWidth={5} />)}</g>)}
        <path d="M-300,0 A300,300 0 0 0 300,0 A300,240 0 0 1 -300,0 Z" fill="#000" opacity={0.15} />
      </g>
      <ellipse cx={-r * 0.4} cy={-r * 0.5} rx={r * 0.25} ry={r * 0.1} fill="#fff" opacity={0.35} transform={`rotate(-30,${-r * 0.4},${-r * 0.5})`} />
    </g>
  );
};

/** Personita mínima (para el planeta) con su nubecita de aliento */
const Personita: React.FC<{ x: number; y: number; r: number; c: string; seed: number }> = ({ x, y, r, c, seed }) => {
  const f = useCurrentFrame();
  const p = ((f + seed * 17) % 50) / 50;
  return (
    <g transform={`translate(${x},${y}) rotate(${r})`}>
      <rect x={-14} y={-60} width={28} height={50} rx={12} fill={c} stroke={INK} strokeWidth={4} />
      <circle cx={0} cy={-76} r={18} fill="#f1b38a" stroke={INK} strokeWidth={4} />
      <circle cx={30 + p * 30} cy={-80 - p * 40} r={8 + p * 16} fill="#eaf4ff" stroke={INK} strokeWidth={3} opacity={1 - p} />
    </g>
  );
};

/** Batería de energía (n 0-1) */
const Bateria: React.FC<{ x: number; y: number; s?: number; n: number }> = ({ x, y, s = 1, n }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-70} y={-150} width={140} height={300} rx={20} fill="#2a2a36" {...P} />
    <rect x={-30} y={-176} width={60} height={30} rx={8} fill="#2a2a36" {...P} />
    {[0, 1, 2, 3].map((k) => <rect key={k} x={-50} y={90 - k * 68} width={100} height={52} rx={8} fill={k < Math.round(n * 4) ? (n < 0.3 ? '#ff5a5a' : '#7ed957') : '#3a3a4a'} stroke={INK} strokeWidth={3} />)}
    <path d="M10,-120 L-26,-30 L4,-30 L-12,40 L30,-50 L0,-50 Z" fill="#ffd23f" stroke={INK} strokeWidth={4} opacity={0.9} transform="translate(120,-40) scale(0.9)" />
  </g>
);

const Equis: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <circle r={150} fill="#ff4a4a" opacity={0.18} />
    {[45, -45].map((a) => <rect key={a} x={-130} y={-28} width={260} height={56} rx={24} fill="#ff4a4a" {...P} transform={`rotate(${a})`} />)}
  </g>
);

/** Espiral de mareo */
const Mareo: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s}) rotate(${f * 12})`}>
      <path d="M0,0 m-6,0 a6,6 0 1 1 12,0 a12,12 0 1 1 -24,0 a20,20 0 1 1 40,0 a28,28 0 1 1 -56,0" fill="none" stroke="#ffd23f" strokeWidth={8} strokeLinecap="round" />
    </g>
  );
};

/** Pañuelo que se agita */
const Panuelo: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  const w = Math.sin(f / 3) * 14;
  return <path transform={`translate(${x},${y}) scale(${s}) rotate(${w})`} d={`M0,0 L60,${-20 + w} Q80,${20 + w} 70,50 L10,60 Z`} fill="#fff" {...P} strokeWidth={4} />;
};

// =============== planos ===============
const P1: React.FC = () => { // Cuando bajas de peso, la grasa sale por tu boca.
  const f = useCurrentFrame();
  const s = f < 8 ? ip(f, [0, 8], [0.9, 1.3]) : ip(f, [8, 114], [1.3, 1.16]);
  const [sx, sy] = f < 14 ? shake(f, 10) : [0, 0];
  const sale = lin(f, [10, 90], [0, 1]);
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={560 + sx} cy={1160 + sy} s={s}>
        <Gimnasio piso={1720}>
          <Persona r={VALE} x={420} y={1520} s={1.05} cabeza={{ boca: 'o', cejas: 'arriba', mira: [0.8, -0.3], sudor: 1 }}
            brazoI={{ e: [-230, 120], m: [-150, 220] }} brazoD={{ e: [230, 100], m: [260, -40], mano: 'puño' }} />
          {/* bocanada con grasitas que salen volando */}
          <Aliento x={420 + 120 + sale * 260} y={1360 - sale * 300} s={0.4 + sale * 0.75} o={Math.min(1, sale * 4)}>
            {[0, 1, 2].map((k) => <Grasita key={k} x={-80 + k * 80} y={(k % 2) * 40} s={0.6} ojos="feliz" boca="grande" seed={k} />)}
          </Aliento>
        </Gimnasio>
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // Pero no como crees:
  const f = useCurrentFrame();
  const burb = pop(f, 4);
  const derrite = ip(f, [8, 40], [1, 0.3]);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1120} s={ip(f, [0, 47], [1.1, 1.18])}>
        <Oficina mesaY={1480}>
          <Persona r={GODIN} x={380} y={1420} s={0.9} cabeza={{ boca: 'sonrisa', cejas: 'picaro', mira: [0.8, -0.7] }}
            brazoD={{ e: [200, 140], m: [120, 60], mano: 'puño' }} />
          {burb > 0 && (
            <BurbujaSueno x={760} y={860} s={1.1 * burb} desdeX={500} desdeY={1120}>
              <g transform={`scale(1,${derrite})`}><Grasita x={0} y={0} s={1.2} ojos="susto" boca="o" /></g>
              <ellipse cx={0} cy={60} rx={70 + (1 - derrite) * 50} ry={12} fill="#ffd86a" stroke={INK} strokeWidth={4} />
              {[0, 1].map((k) => <Gota key={k} x={-50 + k * 100} y={50 + ((f * 2 + k * 10) % 30)} s={0.6} />)}
            </BurbujaSueno>
          )}
          {f > 30 && <Equis x={760} y={860} s={0.7 * pop(f, 30)} />}
        </Oficina>
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // la exhalas.
  const f = useCurrentFrame();
  const sale = lin(f, [0, 43], [0.2, 1]);
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={600} cy={1180} s={ip(f, [0, 43], [1.35, 1.25])}>
        <Gimnasio piso={1720}>
          <Persona r={VALE} x={420} y={1520} s={1.05} cabeza={{ boca: 'o', cejas: 'normal', mira: [1, 0], parpado: 0.4 }}
            brazoI={{ e: [-230, 120], m: [-150, 220] }} brazoD={{ e: [230, 120], m: [150, 220] }} />
          <Aliento x={540 + sale * 220} y={1350 - sale * 200} s={0.5 + sale * 0.6}>
            <CO2 x={-40} y={0} s={0.9} ojos="feliz" boca="grande" />
          </Aliento>
        </Gimnasio>
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // Para quemar grasa, tus células la combinan con el oxígeno que respiras.
  const f = useCurrentFrame();
  const llega = ip(f, [20, 90], [0, 1]);
  const chispa = f > 90;
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={1100} s={ip(f, [0, 127], [1.0, 1.12])}>
        <TejidoCuerpo tono={0.4}>
          <Grasita x={540} y={1100} s={2.6 * (chispa ? ip(f, [90, 127], [1, 0.8]) : 1)} ojos={chispa ? 'susto' : 'feliz'} boca={chispa ? 'o' : 'sonrisa'} />
          {[0, 1, 2, 3, 4].map((k) => {
            const a = (k / 5) * Math.PI * 2 + 0.4;
            const d = 620 - llega * 330;
            return <O2 key={k} x={540 + Math.cos(a) * d} y={1100 + Math.sin(a) * d * 0.8} s={0.95} r={f * 2 + k * 40} ojos={chispa ? 'feliz' : 'normal'} />;
          })}
          {chispa && [0, 1, 2, 3, 4, 5].map((k) => {
            const a = (k / 6) * Math.PI * 2 + f / 10;
            return <path key={'c' + k} transform={`translate(${540 + Math.cos(a) * 210},${1100 + Math.sin(a) * 180}) scale(${0.6 + 0.4 * Math.abs(Math.sin(f / 4 + k))})`} d="M0,-50 L12,-12 L50,0 L12,12 L0,50 L-12,12 L-50,0 L-12,-12 Z" fill="#ffd23f" stroke={INK} strokeWidth={4} />;
          })}
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // Ochenta y cuatro por ciento se vuelve dióxido de carbono, y sale por tus pulmones.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 149], [1180, 1120])} s={ip(f, [0, 149], [1.0, 1.08])}>
        <TejidoCuerpo tono={0.1}>
          <g transform="translate(540,1380) scale(1.7)"><Pulmones periodo={1.6} ojos="feliz" boca="grande" /></g>
          {/* CO2 que sube por la tráquea y sale */}
          {Array.from({ length: 6 }).map((_, k) => {
            const p = ((f * 1.2 + k * 40) % 240) / 240;
            const y = 1500 - p * 1000;
            const x = 540 + (p < 0.45 ? (k % 2 ? 1 : -1) * (240 - p * 500) : Math.sin(f / 8 + k) * 40);
            return f > 60 ? <CO2 key={k} x={x} y={y} s={0.75} r={Math.sin(f / 10 + k) * 15} ojos="feliz" boca="grande" /> : null;
          })}
        </TejidoCuerpo>
        <Cifra x={540} y={890} texto="84 %" s={0.7 * pop(f, 4)} />
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // El resto se vuelve agua, y se va en sudor, orina y lágrimas.
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={ip(f, [0, 134], [520, 580])} cy={1160} s={ip(f, [0, 134], [1.12, 1.2])}>
        <Gimnasio piso={1720}>
          <Persona r={VALE} x={540} y={1500} s={0.95} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [0, 0], sudor: 1 }}
            brazoI={{ e: [-250, 40], m: [-300, -120], mano: 'puño' }} brazoD={{ e: [250, 40], m: [300, -120], mano: 'puño' }} />
          {/* lágrimas de felicidad */}
          {[-1, 1].map((sg) => <Gota key={sg} x={540 + sg * 70} y={1330 + ((f * 2) % 60)} s={0.7} />)}
          {/* gotitas de agua con ojitos que se van */}
          {[0, 1, 2].map((k) => {
            const p = pop(f, 30 + k * 30);
            return p > 0 ? <g key={k} transform={`translate(${[170, 910, 910][k]},${[1120, 1120, 1360][k] + Math.sin(f / 7 + k) * 20}) scale(${1.4 * p})`}>
              <path d="M0,-44 C18,-14 30,0 30,16 A30,30 0 0 1 -30,16 C-30,0 -18,-14 0,-44 Z" fill="#9fd8ff" stroke={INK} strokeWidth={4} />
              <Ojitos y={10} sep={9} r={6} tipo="feliz" piel="#9fd8ff" />
            </g> : null;
          })}
        </Gimnasio>
        <Cifra x={540} y={920} texto="16 %" s={0.6 * pop(f, 4)} />
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // Y un estudio nuevo de la Universidad de Bath calculó cuánto suma todo eso en el planeta.
  const f = useCurrentFrame();
  const g = pop(f, 60);
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={ip(f, [0, 162], [520, 580])} cy={1080} s={ip(f, [0, 162], [1.0, 1.1])}>
        <Laboratorio>
          <Persona r={LUPE} x={300} y={1240} s={0.88} cabeza={{ boca: f > 60 ? 'grande' : 'sonrisa', cejas: 'arriba', mira: [1, -0.4] }}
            brazoD={{ e: [200, -10], m: [290, -170], mano: 'señala' }} />
          {/* calculadora */}
          <g transform={`translate(800,1290) rotate(-6)`}>
            <rect x={-110} y={-150} width={220} height={300} rx={20} fill="#3a4a6a" {...P} />
            <rect x={-84} y={-124} width={168} height={70} rx={8} fill="#bfe8a8" stroke={INK} strokeWidth={4} />
            {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={-84 + (i % 3) * 60} y={-36 + Math.floor(i / 3) * 44} width={46} height={34} rx={8}
              fill={(Math.floor(f / 5) % 12) === i ? '#ffd23f' : '#c8ccd8'} stroke={INK} strokeWidth={3} />)}
          </g>
          {g > 0 && <g transform={`translate(780,820) scale(${0.5 * g})`}><Tierra x={0} y={0} r={300} /></g>}
        </Laboratorio>
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // Solo por estar vivos, los humanos exhalamos unos dos mil millones de toneladas de dióxido de carbono al año.
  const f = useCurrentFrame();
  const n = 22;
  return (
    <Stage fondo="noche">
      {Array.from({ length: 40 }).map((_, i) => <circle key={i} cx={rnd(i) * 1080} cy={440 + rnd(i + 3) * 1480} r={3 + rnd(i + 5) * 4} fill="#fff" opacity={0.3 + 0.5 * Math.abs(Math.sin(f / 9 + i))} />)}
      <Cam cx={540} cy={1180} s={ip(f, [0, 203], [0.95, 1.08])}>
        <Tierra x={540} y={1250} r={330} />
        {Array.from({ length: n }).map((_, i) => {
          const a = (i / n) * 360 + f * 0.3;
          const rad = (a * Math.PI) / 180;
          return <Personita key={i} x={540 + Math.sin(rad) * 330} y={1250 - Math.cos(rad) * 330} r={a} c={['#ed5446', '#4ccf6a', '#8a7ae0', '#ffd23f', '#3fb8a8'][i % 5]} seed={i} />;
        })}
        {f > 60 && Array.from({ length: 5 }).map((_, k) => <CO2 key={'c' + k} x={200 + k * 170 + Math.sin(f / 9 + k) * 20} y={880 - ((f * 1.5 + k * 50) % 120)} s={0.55 * pop(f, 60 + k * 6)} ojos="feliz" />)}
        {f > 70 && <Cifra x={540} y={1720} texto="2 000 000 000" s={0.48 * pop(f, 70)} />}
      </Cam>
    </Stage>
  );
};

const P9: React.FC = () => { // Ojo: respirar más rápido no adelgaza;
  const f = useCurrentFrame();
  const jadea = f > 16;
  const inf = jadea ? Math.abs(Math.sin(f / 2)) : 0;
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1120} s={ip(f, [0, 95], [1.1, 1.22])}>
        <Oficina mesaY={1500}>
          <Persona r={GODIN} x={540} y={1430} s={0.95} panza={0.6} cabeza={{ boca: inf > 0.5 ? 'o' : 'abierta', cejas: 'preocupado', mira: [0, 0], sudor: 1 }}
            brazoI={{ e: [-240, 140], m: [-150, 240] }} brazoD={{ e: [240, 140], m: [150, 240] }} />
          {jadea && [0, 1, 2].map((k) => { const p = ((f * 3 + k * 20) % 60) / 60; return <circle key={k} cx={640 + p * 200} cy={1290 - p * 80} r={20 + p * 40} fill="#eaf4ff" stroke={INK} strokeWidth={4} opacity={1 - p} />; })}
          {f > 40 && <Mareo x={540} y={1000} s={1.1} />}
          <Grasita x={540} y={1640} s={1.1} ojos="feliz" boca="grande" />
          {f > 66 && <Equis x={850} y={1000} s={0.6 * pop(f, 66)} />}
        </Oficina>
      </Cam>
    </Stage>
  );
};

const P10: React.FC = () => { // lo que cuenta es cuánta energía gastas.
  const f = useCurrentFrame();
  const sube = Math.abs(Math.sin(f / 7));
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={560} cy={1160} s={ip(f, [0, 85], [1.1, 1.2])}>
        <Gimnasio piso={1720}>
          <Persona r={VALE} x={460} y={1500} s={0.95} cabeza={{ boca: 'dientes', cejas: 'enojo', mira: [0.6, -0.4], sudor: 1 }}
            brazoI={{ e: [-240, 140], m: [-150, 240] }} brazoD={{ e: [240, 80 - sube * 60], m: [260, -80 - sube * 160], mano: 'puño' }} />
          <Mancuerna x={460 + 260} y={1500 - 80 - sube * 160} s={0.9} c="#e8453a" />
          <Bateria x={860} y={1100} s={0.85} n={ip(f, [0, 80], [1, 0.2])} />
          {[0, 1].map((k) => { const p = ((f + k * 40) % 80) / 80; return <Grasita key={k} x={300 + p * 100} y={1100 - p * 300} s={0.7} ojos="feliz" seed={k} />; })}
        </Gimnasio>
      </Cam>
    </Stage>
  );
};

const P11: React.FC = () => { // Así que ese suspiro en el gimnasio...
  const f = useCurrentFrame();
  const sale = lin(f, [20, 76], [0, 1]);
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={1160} s={ip(f, [0, 76], [1.05, 1.15])}>
        <Gimnasio piso={1720}>
          <Persona r={VALE} x={420} y={1520} s={0.95} cabeza={{ boca: 'o', cejas: 'cansado', mira: [0.6, -0.6], parpado: 0.5 }}
            brazoI={{ e: [-230, 160], m: [-120, 300] }} brazoD={{ e: [230, 160], m: [120, 300] }} />
          {sale > 0 && <Aliento x={600 + sale * 160} y={1360 - sale * 260} s={0.3 + sale * 0.6} o={Math.min(1, sale * 4)} />}
        </Gimnasio>
      </Cam>
    </Stage>
  );
};

const P12: React.FC = () => { // también es grasa diciendo adiós.
  const f = useCurrentFrame();
  const guino = f > 58;
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={ip(f, [0, 113], [700, 560])} cy={ip(f, [0, 113], [1000, 1160])} s={ip(f, [0, 113], [1.5, 1.1])}>
        <Gimnasio piso={1720}>
          <Persona r={VALE} x={420} y={1520} s={0.95} cabeza={{ boca: 'sonrisa', cejas: guino ? 'picaro' : 'normal', mira: guino ? [0, 0] : [0.6, -0.6], ojoGuino: guino && f < 90 }}
            brazoI={{ e: [-230, 160], m: [-120, 300] }} brazoD={guino ? { e: [230, 40], m: [200, -110], mano: 'puño' } : { e: [230, 160], m: [120, 300] }} />
          <Aliento x={760 + f * 0.6} y={1100 - f * 1.2} s={0.95}>
            <Grasita x={-20} y={10} s={1.1} ojos="feliz" boca="grande" />
            <Panuelo x={50} y={-40} s={1} />
          </Aliento>
        </Gimnasio>
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [102, P2, 'barrido'], [149, P3, 'destello'], [192, P4, 'zoom'], [319, P5, 'empuje'], [468, P6, 'barrido'],
  [602, P7, 'iris'], [764, P8, 'zoom'], [967, P9, 'destello'], [1062, P10, 'barrido'], [1147, P11, 'fundido'], [1223, P12, 'zoom'],
];
const CLAVES = ['boca.', 'exhalas.', 'oxígeno', 'pulmones.', 'agua,', 'Bath', 'toneladas', 'rápido', 'energía', 'suspiro', 'adiós.'];

export const Componente: React.FC = () => <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />;
