/**
 * ¿La regla duele tanto como dicen? (2026-12-06) — voz del usuario (ElevenLabs «Dan», 45,7 s) + remate
 * Protagonista: Vale. Secundarios: El Godín (su pareja fija) y la Dra. Lupe.
 * Datos: el útero se contrae y reduce su propio flujo de sangre (MSD); ~8 de cada 10 con cólicos y al menos 1 de cada 4
 * con dolor que obliga a medicarse o faltar (Grandi 2012); procesamiento central del dolor distinto (Oxford);
 * endometriosis (OMS). Todo con metáforas: útero caricatura, manguera de sangre con pinza, nivel de videojuego.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Gota, Video, PlanoDef, mix } from '../../lib/base';
import { Persona, REPARTO } from '../../lib/Reparto';
import { Ojitos, Boquita, Cerebro } from '../../lib/Cuerpo';
import { Cifra, BurbujaSueno, Corazones, Cobija } from '../../lib/Utileria';
import { RayoDolor, Parque, Lupa } from '../../lib/Escenas2';
import { Sala, Sillon, Consultorio, TejidoCuerpo } from '../../lib/Invierno';
import { CalendarioPared, Oficina, Laboratorio } from '../../lib/Lugares';
import { Recamara, Reloj } from '../../lib/Escenarios';
import { Utero, BolsaCaliente } from '../../lib/Intimo';
import tiempos from './tiempos.json';

export const TOTAL = 1426;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const VALE = REPARTO.deportista;
const GODIN = REPARTO.oficinista;
const LUPE = REPARTO.doctora;
const MUJERES = [REPARTO.deportista, REPARTO.pareja, REPARTO.doctora, REPARTO.abuela];

// ---------- utilería propia ----------
/** Máscara de teatro triste (el "drama") con lágrima; tachada 0-1 con una X roja */
const MascaraDrama: React.FC<{ x: number; y: number; s?: number; tacha?: number }> = ({ x, y, s = 1, tacha = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s}) rotate(${Math.sin(f / 8) * 6})`}>
      <path d="M-130,-120 Q0,-170 130,-120 Q150,40 60,130 Q0,170 -60,130 Q-150,40 -130,-120 Z" fill="#8ac8ff" {...P} />
      <path d="M-80,-50 Q-50,-80 -20,-50 Q-50,-30 -80,-50 Z M80,-50 Q50,-80 20,-50 Q50,-30 80,-50 Z" fill={INK} />
      <path d="M-60,-90 L-20,-70 M60,-90 L20,-70" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      <path d="M-50,80 Q0,30 50,80" fill="none" stroke={INK} strokeWidth={12} strokeLinecap="round" />
      <path d={`M-56,${-20 + ((f * 2) % 60)} q-12,22 0,30 q12,-8 0,-30 Z`} fill="#dff4ff" stroke={INK} strokeWidth={4} />
      <path d="M-30,140 Q0,190 30,140" fill="none" stroke="#ff5aa0" strokeWidth={10} strokeLinecap="round" />
      {tacha > 0 && (
        <g transform={`scale(${tacha})`}>
          {[-1, 1].map((sg) => (
            <g key={sg}>
              <line x1={-170} y1={-170 * sg} x2={170} y2={170 * sg} stroke={INK} strokeWidth={58} strokeLinecap="round" />
              <line x1={-170} y1={-170 * sg} x2={170} y2={170 * sg} stroke="#e8303a" strokeWidth={40} strokeLinecap="round" />
            </g>
          ))}
        </g>
      )}
    </g>
  );
};

/** Barra de chocolate con envoltura y ojitos */
const Chocolate: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <rect x={-70} y={-110} width={140} height={220} rx={12} fill="#6a3a22" {...P} />
    {[0, 1, 2].map((i) => [0, 1].map((j) => <rect key={i + '-' + j} x={-58 + j * 62} y={-98 + i * 50} width={54} height={42} rx={6} fill="#7e4a2c" stroke="#4a2414" strokeWidth={4} />))}
    <path d="M-70,40 L70,10 L70,110 Q70,122 58,122 L-58,122 Q-70,122 -70,110 Z" fill="#e8453a" {...P} />
    <path d="M-70,40 L70,10" stroke="#ffd23f" strokeWidth={10} />
    <Ojitos y={74} sep={24} r={13} tipo="feliz" piel="#e8453a" />
  </g>
);

/** Pantalla de videojuego (marco tipo arcade) */
const Arcade: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={40} y={700} width={1000} height={1060} rx={60} fill="#2a1a4a" {...P} strokeWidth={10} />
      <rect x={90} y={750} width={900} height={900} rx={30} fill="#120a24" {...P} />
      {Array.from({ length: 30 }).map((_, i) => <rect key={i} x={100 + rnd(i) * 870} y={770 + rnd(i + 40) * 860} width={8} height={8} fill="#fff" opacity={0.25 + 0.5 * Math.abs(Math.sin(f / 9 + i))} />)}
      {children}
      {/* botones del arcade */}
      {[['#e8303a', 760], ['#ffd23f', 860], ['#3f9fe0', 960]].map(([c, x], i) => <circle key={i} cx={x as number} cy={1705} r={26} fill={c as string} {...P} strokeWidth={5} />)}
      <rect x={180} y={1690} width={30} height={40} rx={8} fill="#c8ccd8" {...P} strokeWidth={4} />
      <circle cx={195} cy={1680} r={26} fill="#e8303a" {...P} strokeWidth={5} />
    </g>
  );
};

/** Manguera de sangre horizontal con glóbulos que avanzan; pinza que la aprieta 0-1 en x=px */
const Manguera: React.FC<{ y: number; x0: number; x1: number; px: number; pinza: number }> = ({ y, x0, x1, px, pinza }) => {
  const f = useCurrentFrame();
  const h = 70, hp = h * (1 - pinza * 0.85);
  const d = `M${x0},${y - h / 2} L${px - 70},${y - h / 2} Q${px},${y - hp / 2} ${px + 70},${y - h / 2} L${x1},${y - h / 2} L${x1},${y + h / 2} L${px + 70},${y + h / 2} Q${px},${y + hp / 2} ${px - 70},${y + h / 2} L${x0},${y + h / 2} Z`;
  const vel = 6 * (1 - pinza * 0.95);
  return (
    <g>
      <path d={d} fill="#ff8a8a" {...P} />
      {Array.from({ length: 9 }).map((_, i) => {
        // antes de la pinza los glóbulos se amontonan; después casi no pasan
        let xx = x0 + 20 + ((i * 110 + f * vel) % (x1 - x0 - 40));
        if (pinza > 0.5 && xx > px - 60 && xx < px + 60) xx = px - 60 - (i % 3) * 30;
        return <ellipse key={i} cx={xx} cy={y + Math.sin(i * 2) * 10} rx={22} ry={15} fill="#d8202e" stroke={INK} strokeWidth={4} />;
      })}
      {/* pinza */}
      <g transform={`translate(${px},${y})`}>
        {[-1, 1].map((sg) => (
          <g key={sg} transform={`translate(0,${sg * (hp / 2 + 18)})`}>
            <rect x={-60} y={-14} width={120} height={28} rx={10} fill="#c8ccd8" {...P} strokeWidth={5} />
          </g>
        ))}
        <rect x={50} y={-hp / 2 - 30} width={24} height={hp + 60} rx={8} fill="#8a92a8" {...P} strokeWidth={5} />
      </g>
    </g>
  );
};

/** Burbuja de oxígeno (azul, sin texto) */
const Oxigeno: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <circle r={34} fill="#6ec8ff" {...P} strokeWidth={5} />
    <circle cx={26} cy={20} r={20} fill="#6ec8ff" {...P} strokeWidth={4} />
    <ellipse cx={-12} cy={-14} rx={12} ry={6} fill="#fff" opacity={0.7} />
  </g>
);

/** Parche de tejido "fuera de lugar" (endometriosis): manchita rosa con ojitos curiosos */
const Parche: React.FC<{ x: number; y: number; s?: number; mira?: [number, number]; seed?: number }> = ({ x, y, s = 1, mira = [0, 0], seed = 0 }) => {
  const f = useCurrentFrame();
  const b = Math.sin(f / 7 + seed) * 6;
  return (
    <g transform={`translate(${x},${y + b}) scale(${s})`}>
      <path d="M-60,-10 Q-70,-50 -30,-56 Q0,-80 30,-56 Q70,-50 62,-6 Q74,40 30,48 Q0,64 -30,48 Q-74,40 -60,-10 Z" fill="#ffb0c0" {...P} />
      {[[-26, 22], [20, 28], [36, -20]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={6} fill="#e0708a" />)}
      <Ojitos y={-10} sep={22} r={14} tipo="normal" mira={mira} piel="#ffb0c0" />
    </g>
  );
};

/** Guante de box con resorte que sale de la pared (lo que "tumba") */
const Guante: React.FC<{ x: number; y: number; largo: number }> = ({ x, y, largo }) => (
  <g transform={`translate(${x},${y})`}>
    <path d={`M0,0 ${Array.from({ length: 8 }).map((_, i) => `L${-(i + 0.5) * largo / 8},${i % 2 ? -22 : 22}`).join(' ')} L${-largo},0`} fill="none" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
    <g transform={`translate(${-largo - 70},0)`}>
      <ellipse rx={80} ry={66} fill="#e8303a" {...P} />
      <ellipse cx={30} cy={-40} rx={34} ry={26} fill="#e8303a" {...P} strokeWidth={5} />
      <rect x={50} y={-40} width={50} height={80} rx={10} fill="#fff" {...P} strokeWidth={5} />
      <ellipse cx={-30} cy={-30} rx={24} ry={10} fill="#fff" opacity={0.5} />
    </g>
  </g>
);

// =============== planos ===============
const P1: React.FC = () => { // Sí, la regla puede doler tanto como ellas dicen.
  const f = useCurrentFrame();
  const z = f < 8 ? ip(f, [0, 8], [0.9, 1.25]) : ip(f, [8, 105], [1.25, 1.12]);
  const [sx, sy] = f < 24 ? shake(f * 0.5, 8 * Math.exp(-f / 6)) : [0, 0];
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540 + sx} cy={1200 + sy} s={z}>
        <Sala piso={1900}>
          <Sillon x={540} y={1380} w={980} c="#3f6f8a" />
          <Persona r={VALE} x={540} y={1560} s={1.9} inclina={4 + Math.sin(f / 6) * 2}
            cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [0, 0.4], sudor: 1, parpado: 0.25 }}
            brazoI={{ e: [-230, 210], m: [-70, 300], mano: 'puño' }} brazoD={{ e: [230, 210], m: [70, 300], mano: 'puño' }} />
          <RayoDolor x={290} y={1760} s={1.3 * pop(f, 6)} r={-20} />
          <RayoDolor x={800} y={1740} s={1.2 * pop(f, 12)} r={20} />
          {[0, 1, 2].map((k) => <RayoDolor key={k} x={[150, 930, 160][k]} y={[1250, 1300, 1560][k]} s={0.7 * pop(f, 30 + k * 10)} r={[-30, 30, -10][k]} />)}
        </Sala>
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // Y no, no es drama.
  const f = useCurrentFrame();
  const tacha = pop(f, 26);
  const [hx, hy] = f > 26 && f < 40 ? shake(f, 10) : [0, 0];
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540 + hx} cy={1180 + hy} s={ip(f, [0, 65], [1.05, 1.15])}>
        <Sala piso={1800}>
          <Sillon x={540} y={1340} w={900} c="#3f6f8a" />
          <Persona r={VALE} x={540} y={1470} s={1.0} cabeza={{ boca: 'plana', cejas: 'enojo', mira: [0.8, -0.5] }}
            brazoI={{ e: [-200, 210], m: [-60, 300], mano: 'puño' }} brazoD={{ e: [230, 60], m: [290, -80], mano: 'señala' }} />
          <MascaraDrama x={800} y={880} s={0.9 * pop(f, 0)} tacha={tacha} />
        </Sala>
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // Lo curioso es que a cada una le toca un nivel distinto, como en los videojuegos.
  const f = useCurrentFrame();
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={1200} s={ip(f, [0, 135], [0.95, 1.05])}>
        <TejidoCuerpo tono={0.2}>
          <Arcade>
            {[0, 1, 2].map((i) => {
              const t0 = 10 + i * 25;
              const nivel = i + 1;
              const apr = nivel === 1 ? 0.1 : nivel === 2 ? 0.45 : 0.6 + 0.4 * Math.abs(Math.sin(f / 4));
              const x = 240 + i * 300;
              return (
                <g key={i} opacity={lin(f, [t0, t0 + 6], [0, 1])}>
                  <Cifra x={x} y={940} texto={String(nivel)} s={0.5 * pop(f, t0)} />
                  <Utero x={x} y={1240} s={0.38 * pop(f, t0 + 4)} capa={0.5} aprieta={apr}
                    ojos={nivel === 1 ? 'feliz' : nivel === 2 ? 'normal' : 'cerrados'} boca={nivel === 1 ? 'sonrisa' : nivel === 2 ? 'plana' : 'triste'} />
                  {/* barra de "jefe final" */}
                  <rect x={x - 110} y={1480} width={220} height={40} rx={8} fill="#2a2a3a" {...P} strokeWidth={5} />
                  <rect x={x - 104} y={1486} width={208 * lin(f, [t0 + 10, t0 + 40], [0, nivel / 3])} height={28} rx={5} fill={mix('#7ed957', '#e8303a', i / 2)} />
                  {nivel === 3 && f > t0 + 40 && <RayoDolor x={x} y={1580} s={0.55} />}
                </g>
              );
            })}
          </Arcade>
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // Cada mes, el útero aprieta para sacar su capa de adentro.
  const f = useCurrentFrame();
  const apr = f < 30 ? 0 : 0.4 + 0.3 * Math.abs(Math.sin(f / 6));
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={1160} s={ip(f, [0, 107], [0.98, 1.12])}>
        <TejidoCuerpo tono={0.3}>
          <CalendarioPared x={850} y={800} s={0.7} cara hojas={lin(f, [0, 30], [0, 1])} />
          <Utero x={500} y={1260} s={1.15} capa={ip(f, [30, 100], [1, 0.3])} aprieta={apr} ojos={apr > 0.3 ? 'cerrados' : 'normal'} boca={apr > 0.3 ? 'triste' : 'o'} escoba={f > 30 ? 1 : 0} panuelo />
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // Aprieta tan fuerte que se corta la sangre y se queda casi sin oxígeno.
  const f = useCurrentFrame();
  const pinza = ip(f, [20, 50], [0, 1]);
  const azul = lin(f, [60, 110], [0, 1]);
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 136], [1150, 1200])} s={ip(f, [0, 60, 136], [1.0, 1.0, 1.2])}>
        <TejidoCuerpo tono={0.5}>
          <Manguera y={850} x0={-200} x1={1280} px={330} pinza={pinza} />
          <Utero x={600} y={1320} s={1.05} capa={0.3} aprieta={0.4 + 0.6 * pinza * Math.abs(Math.sin(f / 5))} ojos={azul > 0.5 ? 'susto' : 'cerrados'} boca={azul > 0.5 ? 'o' : 'triste'} />
          {/* tinte azulado: le falta oxígeno */}
          <ellipse cx={600} cy={1280} rx={200} ry={230} fill="#6ec8ff" opacity={azul * 0.28} />
          {[0, 1, 2, 3, 4].map((i) => {
            const ox = 600 + Math.cos(i * 1.3) * 320, oy = 1250 + Math.sin(i * 1.3) * 260;
            const se = lin(f, [60 + i * 10, 80 + i * 10], [1, 0]);
            return <Oxigeno key={i} x={ox + (1 - se) * (ox > 600 ? 120 : -120)} y={oy - (1 - se) * 80} s={0.8 * se + 0.01} o={se} />;
          })}
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // O sea: un calambre que no suelta... por días.
  const f = useCurrentFrame();
  const dias = Math.floor(lin(f, [50, 110], [0, 4]));
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={ip(f, [0, 116], [560, 520])} cy={1150} s={ip(f, [0, 116], [1.05, 1.15])}>
        <Recamara hora={2}>
          <Persona r={VALE} x={540} y={1090} s={0.85} inclina={-6 + Math.sin(f / 5) * 3}
            cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [0.6, -0.3], sudor: 1, parpado: 0.3 }}
            brazoI={{ e: [-200, 210], m: [-60, 300], mano: 'puño' }} brazoD={{ e: [200, 210], m: [60, 300], mano: 'puño' }} />
          <Cobija y={1260} c="#3f6f8a" />
          <RayoDolor x={560} y={1420} s={0.9} />
          <g transform={`translate(780,800)`}>
            <CalendarioPared x={0} y={0} s={0.55} cara hojas={(f / 25) % 1} />
          </g>
          {[0, 1, 2, 3].map((k) => k < dias && <g key={k} transform={`translate(${700 + k * 70},1000) scale(${pop(f, 50 + k * 15)})`}><circle r={26} fill="#e8303a" {...P} strokeWidth={5} /></g>)}
          <Reloj x={300} y={940} r={80} hora={f / 6} />
        </Recamara>
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // Casi ocho de cada diez mujeres tienen cólicos,
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1230} s={ip(f, [0, 84], [1.0, 1.06])}>
        <Parque camino={1700}>
          {Array.from({ length: 10 }).map((_, i) => {
            const col = i % 5, fila = Math.floor(i / 5);
            const x = 140 + col * 200, y = 1060 + fila * 380;
            const duele = i !== 3 && i !== 8;
            const t0 = 6 + i * 4;
            const on = duele && f > 40 + i * 2;
            return (
              <g key={i} transform={`translate(${x},${y}) scale(${pop(f, t0)}) translate(${-x},${-y})`}>
                <Persona r={MUJERES[i % 4]} x={x} y={y} s={0.36} inclina={on ? 6 : 0}
                  cabeza={{ boca: on ? 'dientes' : 'sonrisa', cejas: on ? 'preocupado' : 'normal', sudor: on ? 1 : 0 }}
                  brazoI={on ? { e: [-200, 210], m: [-60, 300], mano: 'puño' } : undefined} brazoD={on ? { e: [200, 210], m: [60, 300], mano: 'puño' } : undefined} />
                {on && <RayoDolor x={x} y={y + 170} s={0.4} />}
              </g>
            );
          })}
          <Cifra x={540} y={1850} texto="8/10" s={0.8 * pop(f, 40)} />
        </Parque>
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // y a una de cada cuatro le pegan tan duro que falta a clases o al trabajo.
  const f = useCurrentFrame();
  const burb = pop(f, 45);
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={ip(f, [0, 140], [500, 600])} cy={1150} s={ip(f, [0, 140], [1.0, 1.1])}>
        <Oficina>
          <Persona r={GODIN} x={280} y={1180} s={0.85} cabeza={{ boca: 'o', cejas: 'arriba', mira: [1, 0] }}
            brazoD={{ e: [220, 150], m: [300, 40], mano: 'señala' }} />
          {/* silla vacía que gira */}
          <g transform={`translate(780,1330)`}>
            <rect x={-90 * Math.abs(Math.cos(f / 10))} y={-200} width={180 * Math.abs(Math.cos(f / 10)) + 4} height={180} rx={20} fill="#3a3a4a" {...P} />
            <rect x={-100} y={-20} width={200} height={40} rx={12} fill="#2a2a3a" {...P} />
            <rect x={-10} y={20} width={20} height={80} fill="#8a92a8" {...P} strokeWidth={4} />
          </g>
          <Cifra x={760} y={860} texto="1/4" s={0.75 * pop(f, 15)} />
          {burb > 0 && (
            <BurbujaSueno x={420} y={760} s={0.85 * burb} desdeX={300} desdeY={950}>
              <g transform="scale(0.36) translate(-540,-1250)">
                <Persona r={VALE} x={540} y={1150} s={1} cabeza={{ boca: 'ondulada', cejas: 'preocupado', sudor: 1, parpado: 0.3 }}
                  brazoI={{ e: [-200, 210], m: [-60, 300], mano: 'puño' }} brazoD={{ e: [200, 210], m: [60, 300], mano: 'puño' }} />
                <BolsaCaliente x={540} y={1470} s={1} />
              </g>
            </BurbujaSueno>
          )}
        </Oficina>
      </Cam>
    </Stage>
  );
};

const P9: React.FC = () => { // En Oxford vieron que hasta el cerebro procesa distinto el dolor.
  const f = useCurrentFrame();
  const vol = ip(f, [30, 80], [0, 1]);
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1150} s={ip(f, [0, 103], [1.0, 1.12])}>
        <Laboratorio>
          <Persona r={LUPE} x={230} y={1180} s={0.8} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, -0.3] }}
            brazoD={{ e: [230, 40], m: [320, -80], mano: 'señala' }} />
          <g transform={`translate(690,${980 + Math.sin(f / 6) * 8}) scale(0.85)`}><Cerebro ojos={vol > 0.6 ? 'susto' : 'normal'} boca={vol > 0.6 ? 'o' : 'sonrisa'} /></g>
          {/* perilla de volumen del dolor */}
          <g transform="translate(700,1290)">
            <circle r={80} fill="#2a2a3a" {...P} />
            {Array.from({ length: 9 }).map((_, i) => { const a = (-225 + i * 33.75) * Math.PI / 180; return <circle key={i} cx={Math.cos(a) * 100} cy={Math.sin(a) * 100} r={9} fill={i / 8 <= vol ? mix('#7ed957', '#e8303a', i / 8) : '#555'} stroke={INK} strokeWidth={3} />; })}
            <g transform={`rotate(${-135 + vol * 270})`}><rect x={-8} y={-74} width={16} height={50} rx={6} fill="#ffd23f" /></g>
          </g>
          {vol > 0.6 && [0, 1].map((k) => <RayoDolor key={k} x={[520, 880][k]} y={[880, 900][k]} s={0.6} r={[-20, 20][k]} />)}
        </Laboratorio>
      </Cam>
    </Stage>
  );
};

const P10: React.FC = () => { // A veces, detrás hay endometriosis.
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={540} cy={1180} s={ip(f, [0, 77], [1.15, 1.0])}>
        <TejidoCuerpo tono={0.4}>
          {/* los parches se asoman por detrás del útero */}
          {[[220, 1000, -1], [860, 1040, 1], [300, 1500, -1], [820, 1480, 1]].map(([x, y, sg], i) => {
            const sale = ip(f, [8 + i * 8, 30 + i * 8], [0, 1]);
            return <Parche key={i} x={540 + (x - 540) * sale} y={1260 + (y - 1260) * sale} s={0.8} mira={[-sg * 0.8, 0]} seed={i} />;
          })}
          <Utero x={540} y={1260} s={0.95} capa={0.5} aprieta={0.5} ojos="susto" boca="o" />
          <Lupa x={ip(f, [30, 70], [900, 830])} y={ip(f, [30, 70], [1700, 1480])} s={0.9} r={40}>
            <g transform="translate(-820,-1480)"><Parche x={820} y={1480} s={1.6} mira={[-1, 0]} seed={3} /></g>
          </Lupa>
        </TejidoCuerpo>
      </Cam>
    </Stage>
  );
};

const P11: React.FC = () => { // Si cada mes te tumba, no es normal:
  const f = useCurrentFrame();
  const golpe = ip(f, [10, 22], [0, 1]);
  const cae = ip(f, [20, 40], [0, 1]);
  const largo = f < 22 ? 40 + golpe * 280 : ip(f, [22, 50], [320, 60]);
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1180} s={1.08}>
        <Sala piso={1800}>
          <Sillon x={420} y={1340} w={800} c="#3f6f8a" />
          <CalendarioPared x={960} y={1000} s={0.6} cara />
          <Guante x={900} y={1080} largo={largo} />
          <g transform={`rotate(${-cae * 32},560,1700)`}>
            <Persona r={VALE} x={560} y={1440} s={0.95} cabeza={{ boca: cae > 0.3 ? 'o' : 'plana', cejas: 'preocupado', parpado: cae > 0.8 ? 0.6 : 0 }}
              brazoI={{ e: [-230, 100], m: [-300, -40] }} brazoD={{ e: [230, 100], m: [300, -40] }} />
          </g>
          {cae > 0.8 && [0, 1, 2].map((k) => <g key={k} transform={`translate(${400 + Math.cos(f / 6 + k * 2.1) * 90},${1110 + Math.sin(f / 6 + k * 2.1) * 30})`}><path d="M0,-20 L6,-6 L20,-6 L9,4 L13,20 L0,10 L-13,20 L-9,4 L-20,-6 L-6,-6 Z" fill="#ffd23f" stroke={INK} strokeWidth={3} /></g>)}
        </Sala>
      </Cam>
    </Stage>
  );
};

const P11b: React.FC = () => { // ve al médico.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={ip(f, [0, 44], [520, 560])} cy={1120} s={ip(f, [0, 44], [1.05, 1.12])}>
        <Consultorio piso={1640}>
          <Persona r={VALE} x={740} y={1420} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-1, 0] }}
            brazoI={{ e: [-200, 210], m: [-60, 300], mano: 'puño' }} />
          <Persona r={LUPE} x={270} y={1400} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [1, 0] }}
            brazoD={{ e: [220, -20], m: [330, -90], mano: 'abierta' }} />
          <g transform={`translate(500,860) scale(${pop(f, 6)})`}><circle r={60} fill="#6ec8ff" {...P} /><path d="M-26,0 L26,0 M0,-26 L0,26" stroke="#fff" strokeWidth={14} strokeLinecap="round" /></g>
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P12: React.FC = () => { // Así que si te dice "me duele", no le digas "exagerada".
  const f = useCurrentFrame();
  const mira = f > 55; // Vale lo fulmina con la mirada
  const burb = pop(f, 50);
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={ip(f, [0, 118], [520, 600])} cy={1170} s={ip(f, [0, 60, 118], [1.0, 1.0, 1.15])}>
        <Sala piso={1800}>
          <Sillon x={330} y={1340} w={640} c="#3f6f8a" />
          <Persona r={VALE} x={310} y={1460} s={0.9} cabeza={{ boca: mira ? 'plana' : 'ondulada', cejas: mira ? 'enojo' : 'preocupado', mira: [1, 0], sudor: mira ? 0 : 1 }}
            brazoI={{ e: [-200, 210], m: [-60, 300], mano: 'puño' }} brazoD={{ e: [200, 210], m: [60, 300], mano: 'puño' }} />
          <Persona r={GODIN} x={800} y={1400} s={0.95}
            cabeza={{ boca: mira ? 'dientes' : 'culpable', cejas: mira ? 'preocupado' : 'picaro', mira: mira ? [-1, 0] : [0.2, -1], sudor: mira ? 1 : 0 }}
            brazoI={mira ? { e: [-220, 60], m: [-280, -80], mano: 'abierta' } : { e: [-230, 200], m: [-120, 330] }} brazoD={mira ? { e: [220, 60], m: [280, -80], mano: 'abierta' } : { e: [230, 200], m: [120, 330] }} />
          {burb > 0 && (
            <BurbujaSueno x={700} y={820} s={0.75 * burb} desdeX={760} desdeY={1080}>
              <MascaraDrama x={0} y={0} s={0.55} tacha={pop(f, 70)} />
            </BurbujaSueno>
          )}
        </Sala>
      </Cam>
    </Stage>
  );
};

const P13: React.FC = () => { // Pregúntale: "¿bolsa caliente o chocolate?" + remate
  const f = useCurrentFrame();
  const alterna = Math.sin(f / 8);
  const guino = f > 95;
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 146], [1200, 1150])} s={ip(f, [0, 146], [1.15, 1.08])}>
        <Sala piso={1800}>
          <Sillon x={540} y={1340} w={900} c="#3f6f8a" />
          <Persona r={VALE} x={300} y={1460} s={0.9}
            cabeza={{ boca: 'sonrisa', cejas: guino ? 'picaro' : 'arriba', mira: guino ? [0, 0] : [1, 0], ojoGuino: guino && f < 125 }}
            brazoI={{ e: [-200, 210], m: [-40, 300] }} brazoD={guino ? { e: [230, 40], m: [210, -120], mano: 'puño' } : { e: [200, 210], m: [40, 300] }} />
          {/* El Godín de rodillas ofreciendo las dos opciones */}
          <Persona r={GODIN} x={730} y={1560} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-1, -0.2] }}
            brazoI={{ e: [-220, 60], m: [-290, -60 - alterna * 30] }} brazoD={{ e: [220, 60], m: [270, -60 + alterna * 30] }} />
          <BolsaCaliente x={500} y={1440 - alterna * 30} s={0.55 * pop(f, 4)} r={-10} />
          <Chocolate x={950} y={1430 + alterna * 30} s={0.5 * pop(f, 14)} r={12} />
          {guino && <Corazones x={360} y={880} n={4} o={lin(f, [95, 110], [0, 1])} c="#ff8ac0" />}
        </Sala>
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [105, P2, 'destello'], [158, P3, 'barrido'], [293, P4, 'zoom'], [400, P5, 'empuje'], [536, P6, 'fundido'],
  [652, P7, 'barrido'], [736, P8, 'iris'], [876, P9, 'barrido'], [979, P10, 'zoom'], [1056, P11, 'destello'],
  [1130, P11b, 'barrido'], [1162, P12, 'fundido'], [1280, P13, 'destello'],
];
const CLAVES = ['doler', 'drama.', 'nivel', 'videojuegos.', 'aprieta', 'sangre', 'oxígeno.', 'calambre', 'días.', 'ocho', 'cuatro', 'cerebro', 'endometriosis.', 'tumba,', 'médico.', '"exagerada".', 'chocolate?"'];

export const Componente: React.FC = () => <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />;
