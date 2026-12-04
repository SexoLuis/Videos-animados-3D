/**
 * Los cólicos menstruales usan la misma química que el parto (2026-12-04) — 45,6 s + remate
 * Protagonista: Sofi. Secundaria: la Dra. Lupe.
 * Prostaglandinas: el útero las libera para contraerse y expulsar su revestimiento; más prostaglandinas = cólicos
 * más fuertes; también actúan sobre el intestino (diarrea); los AINE (ibuprofeno) reducen su producción (ACOG, Mayo Clinic).
 * Útero = órgano caricatura con ojitos (interior del cuerpo, nada explícito); prostaglandinas = hormonas naranjas con casco.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Gota, Video, PlanoDef, mix } from '../../lib/base';
import { Persona, REPARTO } from '../../lib/Reparto';
import { Ojitos, Boquita, Intestino } from '../../lib/Cuerpo';
import type { Ojos } from '../../lib/Cuerpo';
import { Hormona, BurbujaSueno, Corazones } from '../../lib/Utileria';
import { Bano, RayoDolor } from '../../lib/Escenas2';
import { Sala, Sillon, Consultorio, TejidoCuerpo } from '../../lib/Invierno';
import { CalendarioPared } from '../../lib/Lugares';
import tiempos from './tiempos.json';

export const TOTAL = 1422;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const SOFI = REPARTO.pareja;
const LUPE = REPARTO.doctora;
const NARANJA = '#ff9a3a';

// ---------- utilería propia ----------
/** Útero caricatura: cuerpo de pera rosa con trompitas laterales, cavidad con capa acolchada (capa 0-1), aprieta 0-1 */
const Utero: React.FC<{ x: number; y: number; s?: number; capa?: number; aprieta?: number; ojos?: Ojos; boca?: 'sonrisa' | 'o' | 'plana' | 'triste' | 'grande'; escoba?: number; panuelo?: boolean }> = ({ x, y, s = 1, capa = 0.5, aprieta = 0, ojos = 'normal', boca = 'sonrisa', escoba = 0, panuelo = false }) => {
  const f = useCurrentFrame();
  const sx = 1 - aprieta * 0.16 + Math.sin(f / 2) * 0.02 * aprieta;
  const sy = 1 + aprieta * 0.06;
  const [hx, hy] = shake(f, 5 * aprieta);
  return (
    <g transform={`translate(${x + hx},${y + hy}) scale(${s})`}>
      {/* trompas con ovarios */}
      {[-1, 1].map((sg) => (
        <g key={sg}>
          <path d={`M${sg * 120},-130 Q${sg * 230},-220 ${sg * 290},-120`} fill="none" stroke={INK} strokeWidth={34} strokeLinecap="round" />
          <path d={`M${sg * 120},-130 Q${sg * 230},-220 ${sg * 290},-120`} fill="none" stroke="#f48aa0" strokeWidth={22} strokeLinecap="round" />
          <path d={`M${sg * 290},-120 l${sg * 30},-30 M${sg * 290},-120 l${sg * 42},-4 M${sg * 290},-120 l${sg * 30},26`} stroke={INK} strokeWidth={12} strokeLinecap="round" />
          <ellipse cx={sg * 230} cy={-80} rx={40} ry={30} fill="#ffc0cc" {...P} strokeWidth={5} />
        </g>
      ))}
      <g transform={`scale(${sx},${sy})`}>
        <path d="M-170,-150 Q-170,-200 -110,-200 L110,-200 Q170,-200 170,-150 Q170,40 60,140 L40,210 L-40,210 L-60,140 Q-170,40 -170,-150 Z" fill="#f2708c" {...P} />
        <path d="M-150,-60 Q-130,60 -50,130" fill="none" stroke="#c8506a" strokeWidth={10} strokeLinecap="round" opacity={0.7} />
        <ellipse cx={-90} cy={-160} rx={50} ry={18} fill="#fff" opacity={0.4} />
        {/* cavidad con la capa acolchada */}
        <path d="M-90,-40 L90,-40 L20,120 L-20,120 Z" fill="#7a1e3a" {...P} strokeWidth={5} />
        {capa > 0.02 && (
          <g>
            <path d={`M-90,-40 L90,-40 L20,120 L-20,120 Z`} fill="#ffb0c0" stroke={INK} strokeWidth={4} transform={`translate(0,${40 * (1 - capa)}) scale(${0.4 + capa * 0.6})`} />
            {[[-40, -10], [0, -10], [40, -10], [-20, 30], [20, 30], [0, 70]].map(([cx, cy], i) => (
              <circle key={i} cx={cx * (0.4 + capa * 0.6)} cy={cy * (0.4 + capa * 0.6) + 40 * (1 - capa)} r={6 * capa} fill="#e0708a" />
            ))}
          </g>
        )}
        <Ojitos y={-120} sep={44} r={24} tipo={ojos} piel="#f2708c" />
        <Boquita y={-70} tipo={boca} w={20} />
        {panuelo && <path d="M-130,-196 Q0,-260 130,-196 L110,-176 Q0,-226 -110,-176 Z" fill="#ffd23f" {...P} strokeWidth={5} />}
        {aprieta > 0.5 && [-1, 1].map((sg) => <Gota key={sg} x={sg * 150} y={-170 + ((f * 2) % 30)} s={0.7} />)}
      </g>
      {escoba > 0 && (
        <g transform={`translate(130,60) rotate(${-30 + Math.sin(f / 3) * 20 * escoba})`}>
          <rect x={-8} y={-160} width={16} height={180} rx={6} fill="#a06a3a" {...P} strokeWidth={4} />
          <path d="M-40,20 L40,20 L56,90 L-56,90 Z" fill="#ffd23f" {...P} strokeWidth={5} />
          {[-36, -12, 12, 36].map((k) => <line key={k} x1={k * 0.8} y1={30} x2={k * 1.2} y2={88} stroke="#c8a020" strokeWidth={4} />)}
        </g>
      )}
    </g>
  );
};

/** Bolsa de agua caliente con ojitos */
const BolsaCaliente: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
      {[0, 1].map((k) => <path key={k} d={`M${-30 + k * 50},-120 q-12,-20 0,-40 q12,-20 0,-40`} fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.5} transform={`translate(0,${-((f * 1.5 + k * 20) % 30)})`} />)}
      <rect x={-24} y={-110} width={48} height={40} rx={8} fill="#ffd23f" {...P} strokeWidth={5} />
      <rect x={-90} y={-80} width={180} height={190} rx={50} fill="#e8505b" {...P} />
      {[-40, 0, 40].map((k) => <line key={k} x1={-60} y1={k + 20} x2={60} y2={k + 20} stroke="#c8404a" strokeWidth={6} strokeLinecap="round" />)}
      <Ojitos y={-20} sep={26} r={14} tipo="feliz" piel="#e8505b" />
    </g>
  );
};

/** Pastilla (cápsula) con ojitos */
const Pastilla: React.FC<{ x: number; y: number; s?: number; r?: number; ojos?: Ojos }> = ({ x, y, s = 1, r = 0, ojos = 'feliz' }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <rect x={-120} y={-56} width={240} height={112} rx={56} fill="#fff" {...P} />
    <path d="M0,-56 L64,-56 A56,56 0 0 1 64,56 L0,56 Z" fill="#3f9fe0" {...P} />
    <ellipse cx={-60} cy={-30} rx={36} ry={10} fill="#fff" opacity={0.8} />
    <Ojitos y={0} sep={26} r={14} tipo={ojos} piel="#fff" />
  </g>
);

/** Fábrica-tubo que suelta prostaglandinas; abierta 0-1 */
const Llave: React.FC<{ x: number; y: number; abierta: number; s?: number }> = ({ x, y, abierta, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-140} y={-40} width={200} height={80} rx={16} fill="#c8ccd8" {...P} />
      <path d="M60,-40 L120,-40 Q160,-40 160,0 L160,40 L100,40 L100,20 Q100,10 90,10 L60,10 Z" fill="#c8ccd8" {...P} />
      <g transform={`translate(-40,-40) rotate(${abierta * 90})`}>
        <rect x={-8} y={-50} width={16} height={50} fill="#8a92a8" {...P} strokeWidth={4} />
        <rect x={-60} y={-70} width={120} height={28} rx={14} fill="#e8453a" {...P} strokeWidth={5} />
      </g>
      {abierta > 0.1 && [0, 1, 2].map((k) => {
        const p = ((f * 2 * abierta + k * 33) % 100) / 100;
        return <circle key={k} cx={130} cy={60 + p * 160} r={16 * abierta} fill={NARANJA} stroke={INK} strokeWidth={3} opacity={1 - p} />;
      })}
    </g>
  );
};

// =============== planos ===============
const P1: React.FC = () => { // Los cólicos menstruales usan la misma química que el parto.
  const f = useCurrentFrame();
  const z = f < 8 ? ip(f, [0, 8], [0.9, 1.25]) : ip(f, [8, 120], [1.25, 1.12]);
  const [sx, sy] = f < 24 ? shake(f * 0.5, 8 * Math.exp(-f / 6)) : [0, 0];
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540 + sx} cy={1200 + sy} s={z}>
        <Sala piso={1900}>
          <Sillon x={540} y={1380} w={980} c="#6a4a8a" />
          <Persona r={SOFI} x={540} y={1560} s={1.9} inclina={4 + Math.sin(f / 6) * 2}
            cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [0, 0.4], sudor: 1, parpado: 0.25 }}
            brazoI={{ e: [-230, 210], m: [-70, 300], mano: 'puño' }} brazoD={{ e: [230, 210], m: [70, 300], mano: 'puño' }} />
          <RayoDolor x={300} y={1760} s={1.3} r={-20} />
          <RayoDolor x={790} y={1740} s={1.2} r={20} />
          {f > 30 && [0, 1].map((k) => <Hormona key={k} x={[130, 950][k]} y={[1420, 1440][k]} s={0.5 * pop(f, 30 + k * 8)} c={NARANJA} acc="casco" ojos="enojo" boca="grande" baila={1} seed={k} />)}
        </Sala>
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // Pero lo raro es que también te pueden mandar corriendo al baño.
  const f = useCurrentFrame();
  const x = ip(f, [0, 70], [1250, 800]);
  const paso = Math.sin(f / 2.2);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={ip(f, [0, 120], [700, 560])} cy={1150} s={1.1}>
        <Bano lavaboY={1640}>
          {/* inodoro */}
          <g transform="translate(230,1500)">
            <rect x={-70} y={-280} width={140} height={150} rx={18} fill="#f4f6f8" {...P} />
            <path d="M-120,-120 L120,-120 Q120,0 60,40 L60,120 L-60,120 L-60,40 Q-120,0 -120,-120 Z" fill="#f4f6f8" {...P} />
            <ellipse cx={0} cy={-120} rx={124} ry={28} fill="#dfe6ee" {...P} strokeWidth={5} />
          </g>
          {/* líneas de velocidad */}
          {f < 80 && [0, 1, 2].map((k) => <line key={k} x1={x + 200} y1={1150 + k * 70} x2={x + 360 + k * 30} y2={1150 + k * 70} stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.5} />)}
          <Persona r={SOFI} x={x} y={1330 + Math.abs(paso) * -14} s={1.0} inclina={-8}
            cabeza={{ boca: 'o', cejas: 'preocupado', mira: [-1, 0], sudor: 1 }}
            brazoI={{ e: [-200, 200], m: [-60, 300], mano: 'puño' }} brazoD={{ e: [220, 150 + paso * 40], m: [320, 60 + paso * 60] }} />
          {f > 20 && <BurbujaSueno x={540} y={870} s={0.8 * pop(f, 20)} desdeX={x - 80} desdeY={1050}><g transform="scale(0.5)"><Intestino ojos="susto" mueve={4} /></g></BurbujaSueno>}
        </Bano>
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // Cada mes, tu útero prepara una capa acolchada por si llega un bebé.
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={1150} s={ip(f, [0, 127], [0.95, 1.12])}>
        <TejidoCuerpo tono={0.2}>
          <CalendarioPared x={850} y={760} s={0.8} cara hojas={lin(f, [0, 60], [0, 1])} />
          <Utero x={500} y={1220} s={1.25} capa={ip(f, [10, 90], [0.1, 1])} ojos="feliz" boca="sonrisa" />
          {f > 70 && <Corazones x={500} y={880} n={4} o={lin(f, [70, 90], [0, 1])} c="#ffb0c0" />}
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // Si no llega, hay que desalojarla.
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={1180} s={ip(f, [0, 72], [1.15, 1.25])}>
        <TejidoCuerpo tono={0.3}>
          <Utero x={540} y={1220} s={1.2} capa={ip(f, [20, 70], [1, 0.5])} ojos="normal" boca="plana" escoba={1} panuelo />
          {/* reloj de arena: ya no llegó */}
          <g transform={`translate(230,820) rotate(${ip(f, [0, 20], [0, 180])})`}>
            <path d="M-50,-70 L50,-70 L6,0 L50,70 L-50,70 L-6,0 Z" fill="#dff4ff" {...P} strokeWidth={5} />
            <path d="M-30,40 L30,40 L44,66 L-44,66 Z" fill="#ffd23f" />
            <rect x={-60} y={-84} width={120} height={16} rx={6} fill="#a06a3a" {...P} strokeWidth={4} />
            <rect x={-60} y={68} width={120} height={16} rx={6} fill="#a06a3a" {...P} strokeWidth={4} />
          </g>
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // Para eso, el útero suelta unas mensajeras llamadas prostaglandinas.
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={1160} s={ip(f, [0, 137], [1.0, 1.08])}>
        <TejidoCuerpo tono={0.3}>
          <Utero x={540} y={1300} s={1.0} capa={0.6} ojos="normal" boca="o" />
          {Array.from({ length: 6 }).map((_, i) => {
            const t0 = 15 + i * 14;
            const p = lin(f, [t0, t0 + 40], [0, 1]);
            const ang = -150 + i * 24;
            const r = 140 + p * 300;
            return <Hormona key={i} x={540 + Math.cos((ang * Math.PI) / 180) * r} y={1240 + Math.sin((ang * Math.PI) / 180) * r * 0.8}
              s={0.45 * pop(f, t0)} c={NARANJA} acc="casco" ojos="feliz" baila={0.6} seed={i} />;
          })}
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // Ellas dan la orden de apretar, y el músculo se contrae como un puño.
  const f = useCurrentFrame();
  const apr = f < 50 ? 0 : 0.5 + 0.5 * Math.abs(Math.sin((f - 50) / 6));
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={1200} s={ip(f, [0, 50, 134], [1.0, 1.0, 1.25])}>
        <TejidoCuerpo tono={0.5}>
          <Utero x={540} y={1260} s={1.15} capa={0.4} aprieta={apr} ojos={apr > 0.3 ? 'cerrados' : 'normal'} boca={apr > 0.3 ? 'triste' : 'o'} />
          {[-1, 1].map((sg, i) => (
            <Hormona key={sg} x={540 + sg * 340} y={900} s={0.6} c={NARANJA} acc="casco" ojos="enojo" boca="grande"
              brazos={[sg < 0 ? -60 + Math.sin(f / 3) * 20 : 20, sg > 0 ? 60 - Math.sin(f / 3) * 20 : -20]} baila={0.5} seed={i} />
          ))}
          {/* silbatos */}
          {[-1, 1].map((sg) => <g key={'s' + sg} transform={`translate(${540 + sg * 290},${930}) rotate(${sg * 20})`}><rect x={-26} y={-14} width={52} height={28} rx={10} fill="#ffd23f" {...P} strokeWidth={4} /></g>)}
          {apr > 0.3 && <RayoDolor x={540} y={1560} s={0.9} />}
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // Entre más prostaglandinas, más fuertes los cólicos.
  const f = useCurrentFrame();
  const n = Math.floor(lin(f, [0, 70], [2, 9]));
  const nivel = lin(f, [0, 80], [0.2, 0.95]);
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={ip(f, [0, 106], [540, 500])} cy={1180} s={ip(f, [0, 106], [1.05, 1.2])}>
        <Sala piso={1800}>
          <Sillon x={480} y={1300} w={860} c="#6a4a8a" />
          <Persona r={SOFI} x={440} y={1420} s={1.05} inclina={8}
            cabeza={{ boca: nivel > 0.6 ? 'dientes' : 'ondulada', cejas: 'preocupado', mira: [0.6, 0.3], sudor: nivel }}
            brazoI={{ e: [-210, 210], m: [-60, 300], mano: 'puño' }} brazoD={{ e: [210, 210], m: [60, 300], mano: 'puño' }} />
          {Array.from({ length: n }).map((_, i) => <Hormona key={i} x={140 + rnd(i) * 800} y={860 + rnd(i + 9) * 260} s={0.32} c={NARANJA} acc="casco" ojos="enojo" baila={1} seed={i} />)}
          {/* medidor de dolor */}
          <g transform="translate(900,1180)">
            <rect x={-46} y={-300} width={92} height={420} rx={46} fill="#f4f6f8" {...P} />
            <rect x={-24} y={100 - 380 * nivel} width={48} height={380 * nivel} rx={20} fill={mix('#ffd23f', '#e8303a', nivel)} />
            <circle cx={0} cy={140} r={60} fill={mix('#ffd23f', '#e8303a', nivel)} {...P} />
          </g>
          {nivel > 0.7 && <RayoDolor x={440} y={1700} s={1.1} />}
        </Sala>
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // Y como el intestino vive al lado, también recibe la orden... y se acelera.
  const f = useCurrentFrame();
  const llega = ip(f, [30, 80], [0, 1]);
  const rapido = f > 108;
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={ip(f, [0, 146], [500, 600])} cy={1200} s={ip(f, [0, 146], [0.95, 1.1])}>
        <TejidoCuerpo tono={0.2}>
          <Utero x={260} y={1340} s={0.75} capa={0.4} aprieta={0.6} ojos="cerrados" boca="triste" />
          <g transform={`translate(${760 + (rapido ? shake(f, 6)[0] : 0)},1200) scale(0.9)`}><Intestino ojos={rapido ? 'susto' : 'normal'} mueve={rapido ? 5 : 1} /></g>
          <Hormona x={300 + llega * 330} y={940 - Math.sin(llega * Math.PI) * 80} s={0.5} c={NARANJA} acc="casco" ojos="feliz" boca="grande" baila={1} />
          {llega > 0.95 && <g transform={`translate(700,860) scale(${pop(f, 80)}) rotate(-12)`}>
            <rect x={-40} y={-28} width={80} height={56} rx={6} fill="#fff6e0" stroke={INK} strokeWidth={5} />
            <path d="M-40,-28 L0,6 L40,-28" fill="none" stroke={INK} strokeWidth={5} />
          </g>}
          {rapido && [0, 1, 2].map((k) => <line key={k} x1={560} y1={1080 + k * 120} x2={600} y2={1080 + k * 120} stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.6} transform={`translate(${-((f * 8 + k * 20) % 60)},0)`} />)}
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P9: React.FC = () => { // Por eso analgésicos como el ibuprofeno ayudan:
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1150} s={ip(f, [0, 90], [1.05, 1.15])}>
        <Consultorio piso={1640}>
          <Persona r={LUPE} x={400} y={1400} s={0.9} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, -0.3] }}
            brazoD={{ e: [230, 40], m: [300, -110], mano: 'abierta' }} />
          <Pastilla x={740} y={900 + Math.sin(f / 6) * 14} s={0.9 * pop(f, 10)} r={-20} />
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P10: React.FC = () => { // frenan la fábrica de prostaglandinas.
  const f = useCurrentFrame();
  const cierra = ip(f, [20, 45], [1, 0]);
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={1160} s={ip(f, [0, 73], [1.0, 1.08])}>
        <TejidoCuerpo tono={0.3}>
          <Utero x={540} y={1380} s={0.8} capa={0.3} aprieta={0.5 * cierra} ojos={cierra > 0.5 ? 'cerrados' : 'feliz'} boca={cierra > 0.5 ? 'triste' : 'sonrisa'} />
          <Llave x={460} y={920} abierta={cierra} s={1.2} />
          <Pastilla x={ip(f, [0, 25], [900, 640])} y={ip(f, [0, 25], [700, 780])} s={0.6} r={ip(f, [0, 25], [-40, 0])} ojos="feliz" />
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P11: React.FC = () => { // Pero si el dolor no te deja hacer tu vida, ve al médico.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={ip(f, [0, 111], [520, 580])} cy={1120} s={ip(f, [0, 111], [1.05, 1.15])}>
        <Consultorio piso={1640}>
          <Persona r={SOFI} x={720} y={1420} s={0.85} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [-1, 0] }}
            brazoI={{ e: [-200, 210], m: [-60, 300], mano: 'puño' }} />
          <Persona r={LUPE} x={270} y={1400} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [1, 0] }}
            brazoD={{ e: [220, -20], m: [330, -90], mano: 'abierta' }} />
          {f > 50 && <g transform={`translate(500,860) scale(${pop(f, 50)})`}><circle r={60} fill="#6ec8ff" {...P} /><path d="M-26,0 L26,0 M0,-26 L0,26" stroke="#fff" strokeWidth={14} strokeLinecap="round" /></g>}
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P12: React.FC = () => { // Así que no es drama: tu útero está haciendo limpieza a puro apretón.
  const f = useCurrentFrame();
  const burb = pop(f, 40);
  const guino = f > 130;
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 186], [1200, 1150])} s={ip(f, [0, 186], [1.2, 1.1])}>
        <Sala piso={1800}>
          <Sillon x={540} y={1340} w={900} c="#6a4a8a" />
          <Persona r={SOFI} x={460} y={1470} s={1.0} cabeza={{ boca: 'sonrisa', cejas: guino ? 'picaro' : 'arriba', mira: guino ? [0, 0] : [0.7, -0.6], ojoGuino: guino && f < 160 }}
            brazoI={{ e: [-200, 210], m: [-40, 300] }} brazoD={guino ? { e: [230, 40], m: [210, -120], mano: 'puño' } : { e: [200, 210], m: [40, 300] }} />
          <BolsaCaliente x={450} y={1760} s={0.9} />
          {burb > 0 && (
            <BurbujaSueno x={790} y={920} s={0.95 * burb} desdeX={600} desdeY={1180}>
              <Utero x={0} y={10} s={0.36} capa={0.2} aprieta={0.4 + 0.3 * Math.sin(f / 5)} ojos="feliz" boca="grande" escoba={1} panuelo />
            </BurbujaSueno>
          )}
        </Sala>
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [120, P2, 'barrido'], [240, P3, 'zoom'], [367, P4, 'fundido'], [439, P5, 'iris'], [576, P6, 'destello'],
  [710, P7, 'barrido'], [816, P8, 'zoom'], [962, P9, 'barrido'], [1052, P10, 'zoom'], [1125, P11, 'empuje'], [1236, P12, 'destello'],
];
const CLAVES = ['química', 'baño.', 'acolchada', 'desalojarla.', 'prostaglandinas.', 'puño.', 'fuertes', 'intestino', 'acelera.', 'ibuprofeno', 'fábrica', 'médico.', 'drama:', 'apretón.'];

export const Componente: React.FC = () => <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />;
