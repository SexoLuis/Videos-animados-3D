/**
 * Dos semanas de ultraprocesados cambiaron cómo reacciona un cerebro joven (2026-12-04) — 46,5 s + remate
 * Protagonista: el barbudo. Secundarios: Leo (el joven del estudio), El Godín y la Dra. Lupe.
 * Virginia Tech (Obesity, nov-2026): 22 participantes, dos dietas de 2 semanas igualadas en calorías y nutrientes;
 * tras la dieta ultraprocesada, en 18-21 años la corteza orbitofrontal (recompensa y autocontrol) respondió distinto
 * a una malteada; en 22-25, sin cambios. Estudio pequeño y exploratorio (se dice con cautela).
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Barbudo } from '../../lib/Barbudo';
import { Persona, REPARTO } from '../../lib/Reparto';
import { Cerebro, Ojitos, Boquita } from '../../lib/Cuerpo';
import type { Ojos } from '../../lib/Cuerpo';
import { Cifra, BurbujaSueno } from '../../lib/Utileria';
import { Comedor } from '../../lib/Escenarios';
import { SalaTomografia, Balanza } from '../../lib/Escenas2';
import { Sala, Sillon } from '../../lib/Invierno';
import { Laboratorio, CalendarioPared } from '../../lib/Lugares';
import tiempos from './tiempos.json';

export const TOTAL = 1448;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const LEO = REPARTO.leo;
const GODIN = REPARTO.oficinista;
const LUPE = REPARTO.doctora;

// ---------- utilería propia ----------
const BolsaPapitas: React.FC<{ x: number; y: number; s?: number; r?: number; cara?: boolean }> = ({ x, y, s = 1, r = 0, cara = true }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <path d="M-90,-130 L90,-130 L80,-110 Q100,0 80,110 L90,130 L-90,130 L-80,110 Q-100,0 -80,-110 Z" fill="#e8453a" {...P} />
    {[-110, 110].map((yy) => <path key={yy} d={`M-90,${yy} l15,${yy > 0 ? 20 : -20} l15,${yy > 0 ? -20 : 20} l15,${yy > 0 ? 20 : -20} l15,${yy > 0 ? -20 : 20} l15,${yy > 0 ? 20 : -20} l15,${yy > 0 ? -20 : 20} l15,${yy > 0 ? 20 : -20} l15,${yy > 0 ? -20 : 20} l15,${yy > 0 ? 20 : -20} l15,${yy > 0 ? -20 : 20} l15,${yy > 0 ? 20 : -20} l15,${yy > 0 ? -20 : 20}`} fill="none" stroke={INK} strokeWidth={4} />)}
    <circle cx={0} cy={20} r={56} fill="#ffd23f" {...P} strokeWidth={5} />
    <ellipse cx={-50} cy={-60} rx={18} ry={50} fill="#fff" opacity={0.3} />
    {cara && <><Ojitos y={10} sep={22} r={12} tipo="feliz" piel="#ffd23f" /><Boquita y={44} tipo="sonrisa" w={14} /></>}
  </g>
);
const Papita: React.FC<{ x: number; y: number; s?: number; r?: number; cara?: boolean; ojos?: Ojos }> = ({ x, y, s = 1, r = 0, cara = false, ojos = 'feliz' }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <path d="M-60,-10 Q-50,-50 0,-48 Q56,-50 62,-6 Q60,40 4,44 Q-56,44 -60,-10 Z" fill="#ffd23f" {...P} strokeWidth={5} />
    <circle cx={-20} cy={-14} r={5} fill="#e0a800" /><circle cx={22} cy={14} r={5} fill="#e0a800" />
    {cara && <><Ojitos y={-6} sep={18} r={11} tipo={ojos} piel="#ffd23f" /><Boquita y={22} tipo="grande" w={12} /></>}
  </g>
);
const Refresco: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-40} y={-90} width={80} height={180} rx={14} fill="#3f7fe0" {...P} />
    <rect x={-40} y={-30} width={80} height={50} fill="#fff" stroke={INK} strokeWidth={4} />
    <rect x={-30} y={-104} width={60} height={18} rx={6} fill="#c8ccd8" {...P} strokeWidth={4} />
  </g>
);
const Nugget: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-50,-20 Q-40,-46 0,-40 Q46,-44 52,-6 Q56,34 10,36 Q-54,40 -50,-20 Z" fill="#d88a44" {...P} strokeWidth={5} />
    {[[-20, -10], [16, 4], [-4, 18]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={4} fill="#a8642a" />)}
  </g>
);
const Manzana: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M0,-40 C40,-70 80,-30 70,20 C60,70 20,70 0,60 C-20,70 -60,70 -70,20 C-80,-30 -40,-70 0,-40 Z" fill="#e8453a" {...P} />
    <path d="M0,-40 Q4,-64 14,-76" stroke={INK} strokeWidth={6} fill="none" /><path d="M10,-60 Q40,-90 50,-60 Q30,-50 10,-60 Z" fill="#7ed957" {...P} strokeWidth={4} />
    <ellipse cx={-34} cy={-14} rx={12} ry={20} fill="#fff" opacity={0.4} />
  </g>
);
const Zanahoria: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <path d="M-26,-60 L26,-60 L0,80 Z" fill="#ff8a2a" {...P} strokeWidth={5} />
    {[-20, 10, 40].map((k) => <line key={k} x1={-10} y1={k - 20} x2={6} y2={k - 20} stroke={INK} strokeWidth={4} />)}
    <path d="M0,-60 L-20,-96 M0,-60 L0,-100 M0,-60 L20,-96" stroke="#4ccf6a" strokeWidth={12} strokeLinecap="round" />
  </g>
);
const Brocoli: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-14} y={0} width={28} height={60} rx={8} fill="#9ad86a" {...P} strokeWidth={5} />
    {[[-30, -10], [0, -30], [30, -10], [0, 0]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={30} fill="#3fa852" {...P} strokeWidth={5} />)}
  </g>
);
/** Charola con comida; tipo 'ultra' o 'natural' */
const Charola: React.FC<{ x: number; y: number; s?: number; tipo: 'ultra' | 'natural' }> = ({ x, y, s = 1, tipo }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-190} y={0} width={380} height={50} rx={20} fill={tipo === 'ultra' ? '#c8a8e0' : '#a8d8b0'} {...P} />
    {tipo === 'ultra' ? (
      <g><BolsaPapitas x={-100} y={-90} s={0.6} cara={false} /><Refresco x={20} y={-80} s={0.85} /><Nugget x={110} y={-30} s={0.9} /><Nugget x={140} y={-70} s={0.7} /></g>
    ) : (
      <g><Manzana x={-110} y={-60} s={0.9} /><Zanahoria x={0} y={-70} s={0.9} r={20} /><Brocoli x={110} y={-70} s={0.9} /></g>
    )}
  </g>
);
const Malteada: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <path d="M-60,-60 L60,-60 L40,110 L-40,110 Z" fill="#ffd0e0" {...P} />
    <path d="M-66,-60 Q-60,-110 -20,-104 Q0,-140 30,-104 Q66,-110 66,-60 Z" fill="#fff" {...P} />
    <circle cx={10} cy={-128} r={18} fill="#e8303a" {...P} strokeWidth={4} />
    <rect x={24} y={-190} width={14} height={110} rx={6} fill="#6ec8ff" {...P} strokeWidth={4} transform="rotate(14,30,-130)" />
    <ellipse cx={-30} cy={0} rx={10} ry={36} fill="#fff" opacity={0.5} />
  </g>
);
/** Monitor grande con contenido */
const Monitor: React.FC<{ x: number; y: number; w?: number; h?: number; children?: React.ReactNode }> = ({ x, y, w = 760, h = 620, children }) => (
  <g transform={`translate(${x},${y})`}>
    <rect x={-w / 2 - 24} y={-h / 2 - 24} width={w + 48} height={h + 48} rx={28} fill="#2a2a3a" {...P} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={12} fill="#0e1a2e" />
    {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={-w / 2} x2={w / 2} y1={-h / 2 + i * (h / 8)} y2={-h / 2 + i * (h / 8)} stroke="#1a3050" strokeWidth={3} />)}
    {children}
    <rect x={-40} y={h / 2 + 24} width={80} height={80} fill="#2a2a3a" {...P} />
    <rect x={-140} y={h / 2 + 100} width={280} height={30} rx={12} fill="#2a2a3a" {...P} />
  </g>
);
/** Zona de premio y autocontrol (frente del cerebro) brillando: trofeo + freno */
const ZonaPremio: React.FC<{ x: number; y: number; on: number; s?: number }> = ({ x, y, on, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <circle r={90 + Math.sin(f / 4) * 8 * on} fill="#ffd23f" opacity={0.25 * on} />
      <circle r={60} fill="#ffd23f" opacity={0.5 * on} />
      <g transform={`translate(0,${-120 - on * 20}) scale(${0.4 + on * 0.6})`} opacity={on}>
        <path d="M-40,-50 L40,-50 Q40,20 0,30 Q-40,20 -40,-50 Z" fill="#ffd23f" {...P} strokeWidth={5} />
        <rect x={-10} y={28} width={20} height={24} fill="#ffd23f" {...P} strokeWidth={4} /><rect x={-34} y={50} width={68} height={16} rx={4} fill="#a06a3a" {...P} strokeWidth={4} />
      </g>
    </g>
  );
};
const Casco: React.FC<{ y?: number }> = ({ y = -150 }) => (
  <g transform={`translate(0,${y})`}>
    <path d="M-170,30 Q-170,-90 0,-90 Q170,-90 170,30 Z" fill="#ffd23f" {...P} />
    <rect x={-200} y={22} width={400} height={26} rx={12} fill="#e0b800" {...P} strokeWidth={5} />
    <rect x={-20} y={-90} width={40} height={110} rx={10} fill="#e0b800" {...P} strokeWidth={4} />
  </g>
);
const Cono: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-20,-100 L20,-100 L60,40 L-60,40 Z" fill="#ff8a2a" {...P} strokeWidth={5} />
    <path d="M-36,-30 L36,-30 L44,0 L-44,0 Z" fill="#fff" />
    <rect x={-80} y={36} width={160} height={20} rx={6} fill="#ff8a2a" {...P} strokeWidth={5} />
  </g>
);

// =============== planos ===============
const P1: React.FC = () => { // Dos semanas de ultraprocesados cambiaron cómo reacciona un cerebro joven.
  const f = useCurrentFrame();
  const z = f < 8 ? ip(f, [0, 8], [0.9, 1.25]) : ip(f, [8, 140], [1.25, 1.12]);
  const [sx, sy] = f < 24 ? shake(f * 0.5, 8 * Math.exp(-f / 6)) : [0, 0];
  const come = Math.sin(f / 3);
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540 + sx} cy={1220 + sy} s={z}>
        <Sala piso={1900}>
          <Barbudo x={620} y={1640} s={1.9} cabeza={{ boca: f > 70 ? 'o' : 'mastica', cejas: f > 70 ? 'arriba' : 'normal', mira: [0.5, 0], mejillasLlenas: f > 70 ? 0 : 0.6 }}
            brazoD={{ e: [250, 150], m: [210, 40 + come * 10], mano: 'abierta' }} />
          <BolsaPapitas x={1000} y={1700} s={1.2} r={-10} />
          {[0, 1, 2].map((k) => <Papita key={k} x={840 + k * 40} y={1480 - ((f * 6 + k * 40) % 120)} s={0.6} r={f * 4 + k * 50} />)}
          {f > 50 && (
            <g transform={`translate(150,1180) scale(${0.6 * pop(f, 50)})`}>
              <circle r={240} fill="#ffd23f" opacity={0.18 + 0.1 * Math.sin(f / 3)} />
              <Cerebro ojos="susto" boca="o" />
              {[0, 1, 2, 3].map((k) => <line key={k} x1={Math.cos(k * 1.6) * 230} y1={Math.sin(k * 1.6) * 200} x2={Math.cos(k * 1.6) * 300} y2={Math.sin(k * 1.6) * 260} stroke="#ffd23f" strokeWidth={14} strokeLinecap="round" />)}
            </g>
          )}
        </Sala>
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // Y lo raro es que solo les pasó a los más jóvenes.
  const f = useCurrentFrame();
  const b = pop(f, 25);
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={ip(f, [0, 105], [520, 560])} cy={1180} s={ip(f, [0, 105], [1.05, 1.12])}>
        <Sala piso={1800}>
          <Sillon x={540} y={1340} w={960} c="#4a6a8a" />
          <Persona r={LEO} x={300} y={1440} s={0.85} cabeza={{ boca: 'o', cejas: 'arriba', mira: [0.4, -0.6] }} />
          <Persona r={GODIN} x={790} y={1440} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [-0.6, 0] }} />
          {b > 0 && <BurbujaSueno x={300} y={830} s={0.8 * b} desdeX={300} desdeY={1080}>
            <g transform={`scale(0.42) translate(${shake(f, 10)[0]},0)`}><Cerebro ojos="susto" boca="o" /></g>
          </BurbujaSueno>}
          {b > 0 && <BurbujaSueno x={790} y={830} s={0.8 * b} desdeX={790} desdeY={1080}>
            <g transform="scale(0.42)"><Cerebro ojos="feliz" boca="sonrisa" /></g>
          </BurbujaSueno>}
        </Sala>
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // Investigadores de Virginia Tech dieron a veintidós jóvenes dos dietas, de dos semanas cada una.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1150} s={ip(f, [0, 181], [1.0, 1.1])}>
        <Laboratorio mesa={false}>
          <Persona r={LUPE} x={330} y={1420} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, -0.4] }}
            brazoD={{ e: [220, 0], m: [300, -140], mano: 'señala' }} />
          {f > 40 && <Cifra x={760} y={980} texto="22" s={0.8 * pop(f, 40)} />}
          {f > 110 && <CalendarioPared x={780} y={1240} s={0.55 * pop(f, 110)} hojas={lin(f, [110, 170], [0, 1])} cara />}
        </Laboratorio>
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // Una, llena de ultraprocesados; la otra, sin ellos.
  const f = useCurrentFrame();
  const lado = f < 70 ? -1 : 1;
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={ip(f, [0, 30, 70, 100], [540, 330, 330, 750])} cy={1180} s={ip(f, [0, 30], [1.0, 1.25])}>
        <Comedor mesaY={1300}>
          <Persona r={LEO} x={540} y={1180} s={0.8} cabeza={{ boca: lado < 0 ? 'grande' : 'sonrisa', cejas: 'arriba', mira: [lado, 0.4] }}
            brazoI={{ e: [-200, 180], m: [-160, 260] }} brazoD={{ e: [200, 180], m: [160, 260] }} />
          <Charola x={290} y={1275} s={0.95 * pop(f, 0)} tipo="ultra" />
          <Charola x={800} y={1275} s={0.95 * pop(f, 50)} tipo="natural" />
        </Comedor>
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // Las dos tenían las mismas calorías y los mismos nutrientes.
  const f = useCurrentFrame();
  const inc = Math.sin(f / 5) * Math.exp(-f / 25);
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1180} s={ip(f, [0, 115], [1.0, 1.08])}>
        <Laboratorio mesa={false}>
          <Balanza x={540} y={1060} s={1.2} inclina={inc}
            izq={<g transform="translate(0,60) scale(0.6)"><Charola x={0} y={0} tipo="ultra" /></g>}
            der={<g transform="translate(0,60) scale(0.6)"><Charola x={0} y={0} tipo="natural" /></g>} />
          {f > 60 && <g transform={`translate(540,800) scale(${pop(f, 60)})`}><circle r={60} fill="#7ed957" {...P} /><path d="M-26,-12 L26,-12 M-26,12 L26,12" stroke={INK} strokeWidth={12} strokeLinecap="round" /></g>}
        </Laboratorio>
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // Después, les dieron una malteada y miraron su cerebro en un escáner.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={ip(f, [0, 132], [460, 600])} cy={1100} s={ip(f, [0, 132], [1.0, 1.1])}>
        <SalaTomografia desliza={ip(f, [55, 125], [0, 1])}>
          <g transform="translate(60,1000) rotate(-90)">
            <Persona r={LEO} x={0} y={0} s={0.55} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0, -1] }}
              brazoD={{ e: [200, 60], m: [120, -100], mano: 'abierta' }} brazoI={{ e: [-180, 160], m: [-120, 250] }} />
          </g>
          {f < 60 && <Malteada x={170} y={850} s={0.6} r={-20} />}
        </SalaTomografia>
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // En los de dieciocho a veintiún años, la zona del premio y del autocontrol reaccionó distinto.
  const f = useCurrentFrame();
  const on = lin(f, [60, 100], [0, 1]);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1160} s={ip(f, [0, 175], [1.0, 1.12])}>
        <Laboratorio mesa={false}>
          <Monitor x={540} y={1140}>
            <g transform={`translate(560,1140) translate(-540,-1140)`} />
            <g transform="translate(20,40) scale(1.1)">
              <Cerebro ojos={on > 0.5 ? 'susto' : 'normal'} boca={on > 0.5 ? 'o' : 'sonrisa'} />
              <ZonaPremio x={-150} y={0} on={on} />
            </g>
            <Malteada x={290} y={170} s={0.45} r={10} />
          </Monitor>
          {f > 15 && <Cifra x={540} y={760} texto="18-21" s={0.55 * pop(f, 15)} />}
        </Laboratorio>
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // En los de veintidós a veinticinco, casi nada cambió.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1160} s={ip(f, [0, 109], [1.05, 1.1])}>
        <Laboratorio mesa={false}>
          <Monitor x={540} y={1140}>
            <g transform="translate(20,40) scale(1.1)">
              <Cerebro ojos="feliz" boca="sonrisa" />
              <ZonaPremio x={-150} y={0} on={0.15} />
            </g>
            <Malteada x={290} y={170} s={0.45} r={10} />
          </Monitor>
          {f > 10 && <Cifra x={540} y={760} texto="22-25" s={0.55 * pop(f, 10)} />}
        </Laboratorio>
      </Cam>
    </Stage>
  );
};

const P9: React.FC = () => { // Es un estudio pequeño, pero sugiere que un cerebro joven todavía se está armando.
  const f = useCurrentFrame();
  const baja = ip(f, [40, 100], [0, 1]);
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={540} cy={1180} s={ip(f, [0, 155], [1.0, 1.1])}>
        <Laboratorio mesa={false}>
          <g transform="translate(540,1250) scale(1.15)">
            <Cerebro ojos="normal" boca="sonrisa" patas={0.3} mira={[0, -1]} />
            <Casco />
          </g>
          <Cono x={190} y={1530} /><Cono x={890} y={1530} />
          {/* bloque que baja con la grúa */}
          <line x1={760} y1={600} x2={760} y2={700 + baja * 260} stroke={INK} strokeWidth={6} />
          <g transform={`translate(760,${740 + baja * 260}) rotate(${Math.sin(f / 6) * 6})`}>
            <rect x={-60} y={-40} width={120} height={80} rx={10} fill="#f59ac0" {...P} />
            <path d="M-40,-10 Q-20,-30 0,-10 Q20,10 40,-10" fill="none" stroke="#c2557f" strokeWidth={6} />
          </g>
          <rect x={300} y={580} width={600} height={30} rx={10} fill="#ffd23f" {...P} strokeWidth={5} />
        </Laboratorio>
      </Cam>
    </Stage>
  );
};

const P10: React.FC = () => { // Así que esa bolsa de papitas no solo va a tu panza...
  const f = useCurrentFrame();
  const come = Math.sin(f / 3);
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={ip(f, [0, 106], [540, 520])} cy={ip(f, [0, 106], [1180, 1300])} s={ip(f, [0, 106], [1.05, 1.2])}>
        <Sala piso={1800}>
          <Sillon x={540} y={1300} w={900} c="#4a6a8a" />
          <Barbudo x={500} y={1430} s={1.0} panza={lin(f, [0, 100], [0.2, 0.9])} cabeza={{ boca: 'mastica', cejas: 'normal', mira: [0.4, 0.2], mejillasLlenas: 0.6 }}
            brazoD={{ e: [230, 120], m: [140, 20 + come * 14], mano: 'abierta' }} brazoI={{ e: [-220, 200], m: [-120, 300] }} />
          <BolsaPapitas x={330} y={1720} s={0.8} r={-20} cara={false} />
          {[0, 1].map((k) => <Papita key={k} x={620 + k * 30} y={1240 - ((f * 5 + k * 50) % 100)} s={0.5} r={f * 5 + k * 40} />)}
        </Sala>
      </Cam>
    </Stage>
  );
};

const P11: React.FC = () => { // también opina en tu cerebro.
  const f = useCurrentFrame();
  const burb = pop(f, 10);
  const guino = f > 60;
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={1200} s={ip(f, [0, 109], [1.2, 1.1])}>
        <Sala piso={1800}>
          <Sillon x={540} y={1300} w={900} c="#4a6a8a" />
          <Barbudo x={440} y={1430} s={1.0} panza={0.9} cabeza={{ boca: guino ? 'sonrisa' : 'o', cejas: guino ? 'picaro' : 'arriba', mira: guino ? [0, 0] : [0.8, -0.7], ojoGuino: guino && f < 90 }}
            brazoD={guino ? { e: [230, 40], m: [210, -120], mano: 'señala' } : { e: [230, 120], m: [140, 60] }} />
          {burb > 0 && (
            <BurbujaSueno x={790} y={910} s={0.95 * burb} desdeX={560} desdeY={1120}>
              <g transform="scale(0.45)"><Cerebro ojos="susto" boca="o" /></g>
              <Papita x={40} y={-60} s={0.9} r={Math.sin(f / 4) * 10} cara ojos="feliz" />
              <g transform={`translate(80,-90) rotate(${-20 + Math.sin(f / 3) * 15})`}><line x1={0} y1={0} x2={20} y2={-40} stroke={INK} strokeWidth={10} strokeLinecap="round" /></g>
            </BurbujaSueno>
          )}
        </Sala>
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [140, P2, 'barrido'], [245, P3, 'iris'], [426, P4, 'zoom'], [547, P5, 'destello'], [662, P6, 'empuje'],
  [794, P7, 'zoom'], [969, P8, 'barrido'], [1078, P9, 'fundido'], [1233, P10, 'empuje'], [1339, P11, 'destello'],
];
const CLAVES = ['cerebro', 'jóvenes.', 'veintidós', 'ultraprocesados;', 'calorías', 'malteada', 'premio', 'nada', 'armando.', 'panza...', 'opina'];

export const Componente: React.FC = () => <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />;
