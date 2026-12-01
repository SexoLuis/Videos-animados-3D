/**
 * La menopausia no le baja la testosterona a las mujeres: la baja la edad (2026-12-01)
 * 11 planos sincronizados con narracion.mp3 (46,3 s) + 1,8 s de remate.
 * Protagonista: Doña Rosa. Secundaria: Dra. Lupe. Menopausia = abanico de bochornos; testosterona = hormona naranja con casco.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, INK, SW, Video, PlanoDef, mix } from '../../lib/base';
import { Ojitos, Boquita } from '../../lib/Cuerpo';
import { Persona, REPARTO } from '../../lib/Reparto';
import { Hormona, Corazon, Cifra } from '../../lib/Utileria';
import { Reloj } from '../../lib/Escenarios';
import { Cocina, Laboratorio, TuboSangre, CalendarioPared } from '../../lib/Lugares';
import type { CabezaProps } from '../../lib/Barbudo';
import tiempos from './tiempos.json';

export const TOTAL = 1444;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const ROSA = REPARTO.abuela, LUPE = REPARTO.doctora;
const TESTO = '#ff8a3d';

/** Abanico de bochornos (la menopausia). abre 0-1, aureola de inocente opcional */
const Abanico: React.FC<{ x: number; y: number; s?: number; r?: number; abre?: number; cara?: boolean; ojos?: any; aureola?: boolean }> = ({ x, y, s = 1, r = 0, abre = 1, cara = true, ojos = 'normal', aureola = false }) => {
  const a = 20 + abre * 60;
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
      {aureola && <ellipse cx={0} cy={-250} rx={90} ry={22} fill="none" stroke="#ffe08a" strokeWidth={14} />}
      <path d={`M0,0 L${-Math.sin(a * Math.PI / 180) * 200},${-Math.cos(a * Math.PI / 180) * 200} A200,200 0 0 1 ${Math.sin(a * Math.PI / 180) * 200},${-Math.cos(a * Math.PI / 180) * 200} Z`} fill="#e86aa0" {...P} />
      {Array.from({ length: 7 }).map((_, i) => { const t = ((i / 6) * 2 - 1) * a * Math.PI / 180; return <line key={i} x1={0} y1={0} x2={Math.sin(t) * 196} y2={-Math.cos(t) * 196} stroke="#b84a80" strokeWidth={5} />; })}
      {cara && abre > 0.4 && <Ojitos y={-120} sep={30} r={16} tipo={ojos} piel="#e86aa0" />}
      {cara && abre > 0.4 && <Boquita y={-80} tipo="sonrisa" w={16} />}
      <rect x={-12} y={-10} width={24} height={110} rx={10} fill="#8a5a3a" {...P} strokeWidth={5} />
    </g>
  );
};

/** Doña Rosa abanicándose (bochorno) */
const RosaAbanico: React.FC<{ x?: number; y?: number; s?: number; cabeza?: CabezaProps; abanico?: boolean }> = ({ x = 540, y = 1250, s = 1, cabeza = {}, abanico = true }) => {
  const f = useCurrentFrame();
  const w = Math.sin(f / 3) * 14;
  return (
    <g>
      <Persona r={ROSA} x={x} y={y} s={s} cabeza={cabeza} brazoD={abanico ? { e: [250, 160], m: [260, -20], mano: 'puño' } : undefined} />
      {abanico && <Abanico x={x + 260 * s} y={y - 30 * s} s={0.75 * s} r={-20 + w} cara ojos="feliz" />}
    </g>
  );
};

/** Barra medidora vertical con la hormona encima */
const Medidor: React.FC<{ x: number; y: number; nivel: number; s?: number; c?: string }> = ({ x, y, nivel, s = 1, c = TESTO }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-60} y={-500} width={120} height={500} rx={30} fill="#2a1a2a" {...P} />
    <rect x={-46} y={-14 - 472 * nivel} width={92} height={472 * nivel} rx={22} fill={c} />
    {[0.25, 0.5, 0.75].map((k) => <line key={k} x1={-60} x2={-30} y1={-500 * k} y2={-500 * k} stroke="#fff" strokeOpacity={0.4} strokeWidth={5} />)}
  </g>
);

/** Silueta con órganos internos: suprarrenales (sobre los riñones) y ovarios */
const SiluetaGlandulas: React.FC<{ brilloS?: number; brilloO?: number }> = ({ brilloS = 0, brilloO = 0 }) => {
  const f = useCurrentFrame();
  const sale = (x0: number, y0: number, k: number, on: number) => {
    const p = ((f / 45 + k * 0.33) % 1);
    return on > 0.5 ? <Hormona key={x0 + '-' + k} x={x0 + Math.sin(k * 2 + f / 10) * 40 * p} y={y0 - p * 200} s={0.22} c={TESTO} acc="casco" ojos="feliz" /> : null;
  };
  return (
    <g>
      <circle cx={540} cy={560} r={150} fill="#ffffff" fillOpacity={0.08} stroke="#c8b8ff" strokeOpacity={0.5} strokeWidth={6} />
      <path d="M380,720 Q540,690 700,720 L760,1150 Q760,1500 680,1700 L400,1700 Q320,1500 320,1150 Z" fill="#ffffff" fillOpacity={0.08} stroke="#c8b8ff" strokeOpacity={0.5} strokeWidth={6} />
      {/* riñones con suprarrenales */}
      {[-1, 1].map((k) => (
        <g key={k} transform={`translate(${540 + k * 120},1150)`}>
          <path d="M-40,-70 Q30,-90 40,0 Q30,90 -40,70 Q-10,0 -40,-70 Z" fill="#b84a4a" {...P} transform={`scale(${k},1)`} />
          <path d="M-46,-74 L0,-140 L46,-74 Z" fill="#ffd23f" {...P} transform={`scale(${1 + brilloS * 0.15 * Math.abs(Math.sin(f / 5))})`} />
          <Ojitos y={-96} sep={14} r={9} tipo={brilloS > 0.5 ? 'feliz' : 'normal'} piel="#ffd23f" />
          {brilloS > 0 && <circle cx={0} cy={-100} r={70} fill="#ffd23f" opacity={0.15 * brilloS} />}
          {[0, 1].map((j) => sale(0, -140, j + (k > 0 ? 0.5 : 0), brilloS))}
        </g>
      ))}
      {/* útero simplificado con ovarios */}
      <path d="M470,1440 Q540,1400 610,1440 L590,1540 L490,1540 Z" fill="#f59ac0" {...P} />
      <path d="M470,1450 Q420,1420 390,1450 M610,1450 Q660,1420 690,1450" fill="none" stroke={INK} strokeWidth={10} />
      {[-1, 1].map((k) => (
        <g key={'o' + k} transform={`translate(${540 + k * 175},1470)`}>
          {brilloO > 0 && <circle r={70} fill="#ff9ac0" opacity={0.2 * brilloO} />}
          <ellipse rx={44} ry={32} fill="#ffb0c8" {...P} />
          <Ojitos y={-4} sep={14} r={9} tipo={brilloO > 0.5 ? 'feliz' : 'normal'} piel="#ffb0c8" />
          {[0, 1].map((j) => sale(0, -30, j + (k > 0 ? 0.5 : 0), brilloO))}
        </g>
      ))}
    </g>
  );
};

/** Brazo flexionado (músculo) y hueso */
const Musculo: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-120,60 L-20,60 Q60,60 70,-20 L60,-110 Q40,-140 10,-120 L20,-40 Q0,-10 -40,-20 Q-60,-70 -100,-40 Z" fill={ROSA.piel} {...P} />
    <path d="M-60,-20 Q-40,-80 0,-40" fill="none" stroke={ROSA.pielS} strokeWidth={8} />
    <rect x={-180} y={20} width={80} height={60} rx={10} fill={ROSA.color} {...P} />
  </g>
);
const Hueso: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <path d="M-110,-20 L110,-20 A34,34 0 1 1 130,10 A34,34 0 1 1 110,20 L-110,20 A34,34 0 1 1 -130,-10 A34,34 0 1 1 -110,-20 Z" fill="#f4ecd8" {...P} />
    <Ojitos y={0} sep={22} r={12} tipo="feliz" piel="#f4ecd8" />
  </g>
);

/** Pastel con muchas velitas */
const Pastel: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-180} y={-120} width={360} height={140} rx={20} fill="#f59ac0" {...P} />
      <path d="M-180,-90 Q-150,-60 -120,-90 Q-90,-60 -60,-90 Q-30,-60 0,-90 Q30,-60 60,-90 Q90,-60 120,-90 Q150,-60 180,-90 L180,-120 L-180,-120 Z" fill="#fff" {...P} strokeWidth={4} />
      {Array.from({ length: 9 }).map((_, i) => (
        <g key={i} transform={`translate(${-150 + i * 37},-120)`}>
          <rect x={-7} y={-60} width={14} height={60} fill={['#6ec8ff', '#ffd23f', '#7ed957'][i % 3]} {...P} strokeWidth={3} />
          <path d={`M0,-90 q${8 + Math.sin(f / 3 + i) * 3},14 0,26 q-8,-12 0,-26`} fill="#ffb04a" stroke={INK} strokeWidth={3} />
        </g>
      ))}
    </g>
  );
};

// =============== planos ===============
const P1: React.FC = () => { // La menopausia no le baja la testosterona a las mujeres.
  const f = useCurrentFrame();
  const sopla = Math.sin(f / 2.5);
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={ip(f, [0, 40, 103], [480, 560, 560])} cy={ip(f, [0, 40, 103], [1040, 1060, 1040])} s={ip(f, [0, 40, 103], [2.1, 1.35, 1.3])}>
        <Cocina>
          <RosaAbanico x={380} y={1300} s={0.95} cabeza={{ boca: 'abierta', cejas: 'preocupado', sudor: 1, mira: [1, 0] }} />
        </Cocina>
        {/* viento del abanico contra la hormona, que no se mueve */}
        {[0, 1, 2].map((k) => <path key={k} d={`M${640 + ((f * 6 + k * 30) % 90)},${1000 + k * 50} q40,-20 80,0`} fill="none" stroke="#fff" strokeOpacity={0.6} strokeWidth={8} strokeLinecap="round" />)}
        <Hormona x={850} y={1150} s={0.95 * pop(f, 25)} c={TESTO} acc="casco" ojos="normal" boca="sonrisa" brazos={[60 + sopla * 3, -60 - sopla * 3]} />
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // Pero sí baja, y el culpable es otro.
  const f = useCurrentFrame();
  const nivel = ip(f, [0, 40], [0.9, 0.6]);
  const sombra = ip(f, [45, 75], [0, 1]);
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={1000} s={ip(f, [0, 95], [1.05, 1.2])}>
        <Medidor x={330} y={1450} nivel={nivel} s={1.1} />
        <Hormona x={330} y={1450 - 14 - 520 * nivel - 70} s={0.6} c={TESTO} acc="casco" ojos="susto" boca="o" />
        {/* figura misteriosa en la sombra */}
        <g opacity={sombra}>
          <path d="M600,620 L1000,620 L1060,1500 L540,1500 Z" fill="#fff6a0" opacity={0.08} />
          <circle cx={780} cy={980} r={170} fill="#120a14" {...P} />
          <path d="M620,1160 Q780,1100 940,1160 L980,1500 L580,1500 Z" fill="#120a14" {...P} />
          <ellipse cx={730} cy={970} rx={22} ry={14} fill="#ffe08a" />
          <ellipse cx={830} cy={970} rx={22} ry={14} fill="#ffe08a" />
        </g>
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // Sí: las mujeres también producen testosterona, en los ovarios y en las glándulas suprarrenales.
  const f = useCurrentFrame();
  const z = f < 100 ? 0 : f < 135 ? 1 : 2;
  return (
    <Stage fondo="noche">
      <Cam cx={540} cy={ip(f, [0, 60, 100, 130, 183], [1050, 1050, 1380, 1380, 1260])} s={ip(f, [0, 60, 100, 130, 183], [0.8, 0.85, 1.35, 1.35, 1.25])}>
        <SiluetaGlandulas brilloO={ip(f, [95, 110], [0, 1])} brilloS={ip(f, [130, 145], [0, 1])} />
        {z === 0 && <Hormona x={540} y={1000} s={0.7 * pop(f, 10)} c={TESTO} acc="casco" ojos="feliz" boca="grande" baila={0.4} />}
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // Ayuda al deseo, a los músculos y a los huesos.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela">
      <Cam cx={540} cy={1020} s={ip(f, [0, 108], [1.0, 1.1])}>
        <Hormona x={540} y={820} s={0.9} c={TESTO} acc="casco" ojos="feliz" boca="grande" brazos={[-80, 80]} baila={0.3} />
        <g transform={`translate(240,1250) scale(${pop(f, 8)})`}><Corazon x={0} y={0} s={1.0} cara /></g>
        <g transform={`translate(560,1300) scale(${pop(f, 30)})`}><Musculo x={0} y={0} s={1.1} /></g>
        <g transform={`translate(850,1260) scale(${pop(f, 55)})`}><Hueso x={0} y={0} s={0.85} r={-30} /></g>
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // Un estudio australiano midió la sangre de más de mil cien mujeres,
  const f = useCurrentFrame();
  const n = Math.round(lin(f, [30, 95], [0, 1100]));
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={ip(f, [0, 117], [500, 560])} cy={1020} s={ip(f, [0, 117], [1.15, 1.25])}>
        <Laboratorio>
          <Persona r={LUPE} x={330} y={1250} s={0.9} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, 0.3] }} brazoD={{ e: [240, 160], m: [330, 60], mano: 'puño' }} />
          <TuboSangre x={600} y={1010} s={0.8} nivel={0.6} />
          {/* gradilla de tubos */}
          <rect x={600} y={1300} width={420} height={30} rx={8} fill="#c8ccd8" {...P} strokeWidth={5} />
          {Array.from({ length: 7 }).map((_, i) => <g key={i} transform={`scale(${pop(f, i * 4)})`} style={{ transformOrigin: `${640 + i * 56}px 1300px` }}><TuboSangre x={640 + i * 56} y={1270} s={0.55} nivel={0.65} tapa={['#7a5ad0', '#e8453a', '#ffd23f'][i % 3]} /></g>)}
        </Laboratorio>
      </Cam>
      {f > 30 && <Cifra x={540} y={1560} texto={n.toLocaleString('es-MX')} s={0.75} />}
    </Stage>
  );
};

const P6: React.FC = () => { // de cuarenta a sesenta y nueve años.
  const f = useCurrentFrame();
  const n = Math.round(lin(f, [10, 55], [40, 69]));
  return (
    <Stage fondo="ciruela">
      <Cam cx={540} cy={1000} s={ip(f, [0, 72], [1.2, 1.05])}>
        {[0, 1, 2, 3, 4].map((i) => (
          <Persona key={i} r={i % 2 ? ROSA : { ...ROSA, pelo: '#3a2a1e', peloBrillo: '#5a4434', arrugas: false, color: ['#e8453a', '#3f7fe0', '#4ccf6a'][i % 3] }}
            x={140 + i * 200} y={1250 + (i % 2) * 60} s={0.5 * pop(f, i * 4)} cabeza={{ boca: 'sonrisa', mira: [0, 0] }} />
        ))}
        <Cifra x={540} y={850} texto={`${n}`} s={1.1} />
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // La testosterona bajó cerca de un veinticinco por ciento entre los cuarenta y los cincuenta y ocho.
  const f = useCurrentFrame();
  const baja = ip(f, [30, 140], [0, 1]);
  const edad = Math.round(lin(baja, [0, 1], [40, 58]));
  return (
    <Stage fondo="grisMorado">
      <Cam cx={540} cy={1050} s={ip(f, [0, 165], [1.05, 1.15])}>
        <Medidor x={300} y={1450} nivel={0.88} s={1.1} c={mix(TESTO, '#ffffff', 0.4)} />
        <Medidor x={700} y={1450} nivel={0.88 * (1 - 0.25 * baja)} s={1.1} />
        <Hormona x={300} y={1450 - 14 - 456 - 80} s={0.5} c={mix(TESTO, '#ffffff', 0.4)} acc="casco" ojos="feliz" />
        <Hormona x={700} y={1450 - 14 - 456 * (1 - 0.25 * baja) - 80} s={0.5} c={TESTO} acc="casco" ojos={baja > 0.5 ? 'sueño' : 'normal'} boca={baja > 0.5 ? 'triste' : 'sonrisa'} />
        <Cifra x={300} y={1590} texto="40" s={0.5} />
        <Cifra x={700} y={1590} texto={`${edad}`} s={0.5} />
        {baja > 0.7 && <Cifra x={760} y={880} texto="-25%" s={0.5 * pop(f, 120)} />}
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // Pero no hubo diferencia entre antes, durante o después de la menopausia:
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche">
      <Cam cx={540} cy={1080} s={ip(f, [0, 148], [1.0, 1.08])}>
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${200 + i * 340},0)`} opacity={ip(f, [i * 25, i * 25 + 12], [0, 1])}>
            <Medidor x={0} y={1600} nivel={0.66} s={0.9} />
            <Hormona x={0} y={1600 - 300 - 70} s={0.42} c={TESTO} acc="casco" ojos="feliz" />
            {i === 0 && <Abanico x={0} y={900} s={0.55} abre={0.05} cara={false} />}
            {i === 1 && <Abanico x={0} y={900} s={0.55} abre={1} r={Math.sin(f / 3) * 15} ojos="susto" />}
            {i === 2 && <Abanico x={0} y={900} s={0.55} abre={0.5} r={-30} ojos="feliz" />}
          </g>
        ))}
        {f > 80 && <line x1={150} x2={930} y1={1600 - 0.66 * 425 - 10} y2={1600 - 0.66 * 425 - 10} stroke="#ffe08a" strokeWidth={8} strokeDasharray="24 18" opacity={ip(f, [80, 95], [0, 1])} />}
      </Cam>
    </Stage>
  );
};

const P9: React.FC = () => { // lo que pesa es la edad.
  const f = useCurrentFrame();
  const [sx] = shake(f, f > 20 && f < 35 ? 6 : 0);
  return (
    <Stage fondo="calor">
      <Cam cx={540 + sx} cy={1040} s={ip(f, [0, 65], [1.35, 1.15])}>
        <g transform={`translate(540,${ip(f, [0, 20], [500, 900])})`}><Reloj x={0} y={0} r={190} hora={4 + f / 8} cara ojos="normal" /></g>
        {/* cejas pícaras al reloj */}
        <path d="M440,830 L500,850 M640,830 L580,850" stroke={INK} strokeWidth={12} strokeLinecap="round" opacity={ip(f, [20, 25], [0, 1])} />
        <Pastel x={540} y={1460} s={1.1} />
      </Cam>
    </Stage>
  );
};

const P10: React.FC = () => { // Ojo: la terapia con testosterona solo ha demostrado ayudar con el bajo deseo, y siempre con receta.
  const f = useCurrentFrame();
  const receta = f > 120;
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={ip(f, [0, 198], [520, 560])} cy={1020} s={ip(f, [0, 100, 198], [1.15, 1.25, 1.35])}>
        <Laboratorio mesa={false}>
          <Persona r={LUPE} x={300} y={1280} s={0.9} cabeza={{ boca: 'sonrisa', cejas: receta ? 'normal' : 'arriba', mira: [1, 0] }}
            brazoD={receta ? { e: [250, 160], m: [360, 80], mano: 'abierta' } : { e: [200, 60], m: [170, -150], mano: 'señala' }} />
          <Persona r={ROSA} x={800} y={1320} s={0.85} cabeza={{ boca: 'o', cejas: 'arriba', mira: [-1, 0] }} />
          <rect x={-200} y={1400} width={1480} height={40} fill="#c8ccd8" {...P} />
          <rect x={-200} y={1440} width={1480} height={500} fill="#8a9aa8" {...P} />
        </Laboratorio>
        {!receta && <g transform={`translate(560,1120) scale(${pop(f, 50)})`}><Corazon x={0} y={0} s={0.5} cara /></g>}
        {receta && (
          <g transform={`translate(560,1180) rotate(-8) scale(${pop(f, 120)})`}>
            <rect x={-90} y={-120} width={180} height={240} rx={14} fill="#fff" {...P} />
            {[0, 1, 2, 3].map((k) => <rect key={k} x={-60} y={-70 + k * 40} width={k === 3 ? 70 : 120} height={12} rx={6} fill="#9aa8b8" />)}
            <rect x={-40} y={-140} width={80} height={36} rx={8} fill="#c8ccd8" {...P} strokeWidth={4} />
            <path d="M20,90 q20,-30 40,0" fill="none" stroke="#3f7fe0" strokeWidth={6} />
          </g>
        )}
      </Cam>
    </Stage>
  );
};

const P11: React.FC = () => { // Así que la menopausia es inocente: el culpable es el calendario.
  const f = useCurrentFrame();
  const calendario = f > 75;
  const camara = f > 110;
  return (
    <Stage fondo="calor" bokeh={false}>
      <Cam cx={ip(f, [0, 75, 110, 190], [380, 700, 600, 480])} cy={ip(f, [0, 110, 190], [1050, 980, 1000])} s={ip(f, [0, 75, 110, 190], [1.4, 1.5, 1.2, 1.5])}>
        <Cocina>
          <CalendarioPared x={820} y={900} s={0.9} cara={calendario} mira={camara ? -1 : 0} hojas={calendario ? 1 : 0} />
          <Persona r={ROSA} x={420} y={1300} s={0.95}
            cabeza={{ boca: camara ? 'culpable' : 'sonrisa', cejas: camara ? 'picaro' : calendario ? 'enojo' : 'normal', mira: camara ? [0, 0] : calendario ? [1, -0.4] : [0.6, 0], ojoGuino: f > 170 }}
            brazoD={{ e: [250, 160], m: [260, -20], mano: 'puño' }} />
          <Abanico x={420 + 260 * 0.95} y={1300 - 30} s={0.7} r={-10 + Math.sin(f / 6) * 6} ojos="feliz" aureola />
        </Cocina>
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [103, P2, 'destello'], [198, P3, 'zoom'], [381, P4, 'barrido'], [489, P5, 'empuje'], [606, P6, 'iris'],
  [678, P7, 'barrido'], [843, P8, 'fundido'], [991, P9, 'destello'], [1056, P10, 'zoom'], [1254, P11, 'barrido'],
];
const CLAVES = ['menopausia', 'culpable', 'testosterona', 'ovarios', 'suprarrenales', 'deseo', 'huesos', 'australiano', 'cuarenta', 'veinticinco', 'diferencia', 'edad', 'receta', 'inocente', 'calendario'];

export const Componente: React.FC = () => <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />;
