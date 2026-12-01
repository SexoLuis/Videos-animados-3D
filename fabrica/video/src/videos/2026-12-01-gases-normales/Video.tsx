/**
 * Tirar gases hasta 25 veces al día es normal (2026-12-01)
 * 11 planos sincronizados con narracion.mp3 (44,5 s) + 1,8 s de remate.
 * Protagonista: El Godín (oficina y junta). Secundarias: Vale (compañera) y Dra. Lupe. Gases = burbujas con carita.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, INK, SW, Gota, Video, PlanoDef, mix, rnd } from '../../lib/base';
import { Ojitos, Boquita, Intestino } from '../../lib/Cuerpo';
import { Persona, REPARTO } from '../../lib/Reparto';
import { Bacteria, Gas, Cifra } from '../../lib/Utileria';
import { Oficina, SalaJuntas, Laboratorio, Cebolla } from '../../lib/Lugares';
import tiempos from './tiempos.json';

export const TOTAL = 1388;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const GODIN = REPARTO.oficinista, VALE = REPARTO.deportista, LUPE = REPARTO.doctora;
const VALE_OF = { ...VALE, ropa: 'camisa' as const, color: '#f4c0d8', colorS: '#d8a0bc', color2: '#3f7fe0', manga: 'larga' as const };

/** Burbuja de gas sin olor: transparente con carita */
const Burbuja: React.FC<{ x: number; y: number; r?: number; c?: string; o?: number; ojos?: any }> = ({ x, y, r = 40, c = '#cfeaff', o = 1, ojos = 'feliz' }) => (
  <g transform={`translate(${x},${y})`} opacity={o}>
    <circle r={r} fill={c} fillOpacity={0.35} stroke={INK} strokeWidth={Math.max(3, r / 10)} />
    <ellipse cx={-r * 0.35} cy={-r * 0.4} rx={r * 0.25} ry={r * 0.14} fill="#fff" opacity={0.8} />
    {r > 22 && <Ojitos y={r * 0.05} sep={r * 0.3} r={r * 0.17} tipo={ojos} piel={c} />}
  </g>
);

/** Nube de burbujas flotando en una zona */
const Burbujas: React.FC<{ n?: number; x0?: number; x1?: number; y0?: number; y1?: number; o?: number }> = ({ n = 12, x0 = 100, x1 = 980, y0 = 600, y1 = 1500, o = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const y = y1 - ((f * (0.8 + rnd(i) * 1.2) + rnd(i + 4) * (y1 - y0)) % (y1 - y0));
        return <Burbuja key={i} x={x0 + rnd(i + 2) * (x1 - x0) + Math.sin(f / 20 + i) * 20} y={y} r={22 + rnd(i + 6) * 30} o={o} c={['#cfeaff', '#d8ffd0', '#ffe8c8', '#e8d8ff'][i % 4]} />;
      })}
    </g>
  );
};

const Frijol: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <path d="M-50,-20 Q-40,-50 0,-40 Q20,-34 30,-44 Q60,-40 56,0 Q50,40 0,36 Q-56,34 -50,-20 Z" fill="#8a3a2a" {...P} />
    <ellipse cx={-14} cy={-20} rx={14} ry={6} fill="#fff" opacity={0.35} />
  </g>
);
const Brocoli: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <path d="M-20,20 L-24,110 L24,110 L20,20 Z" fill="#a8d870" {...P} />
    {[[-50, 0, 40], [0, -30, 50], [50, 0, 40], [-20, 20, 36], [24, 20, 36]].map(([cx, cy, rr], i) => <circle key={i} cx={cx} cy={cy} r={rr} fill="#3a9a3a" {...P} />)}
    <Ojitos y={-10} sep={18} r={10} tipo="feliz" piel="#3a9a3a" />
  </g>
);

/** Godín sentado en su escritorio */
const GodinOficina: React.FC<{ cabeza?: any; brazoD?: any; brazoI?: any; panza?: number; burbujaChicle?: number }> = ({ cabeza = {}, brazoD, brazoI, panza = 0, burbujaChicle = 0 }) => (
  <>
    <Persona r={GODIN} x={540} y={1150} s={0.95} cabeza={cabeza} panza={panza} brazoD={brazoD} brazoI={brazoI} />
    {burbujaChicle > 0 && <circle cx={540} cy={1060} r={60 * burbujaChicle} fill="#ff8ac0" {...P} />}
  </>
);

// =============== planos ===============
const P1: React.FC = () => { // Tirar gases hasta veinticinco veces al día es normal.
  const f = useCurrentFrame();
  const n = Math.max(1, Math.round(lin(f, [20, 85], [1, 25])));
  const puff = (f - 20) % 14 < 7 && f > 20 && f < 90;
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 30, 105], [960, 1000, 1020])} s={ip(f, [0, 30, 105], [2.2, 1.3, 1.25])}>
        <Oficina>
          <GodinOficina cabeza={{ boca: f < 30 ? 'o' : 'culpable', cejas: f < 30 ? 'arriba' : 'preocupado', mira: f < 30 ? [0, 0] : [-1, 0.3], rubor: f > 30 ? 1 : 0 }} />
          {f > 22 && <Gas x={300 + Math.sin(f / 6) * 20} y={1280 - ((f - 22) * 3) % 200} s={0.35} c="#d8e8f8" cara />}
        </Oficina>
      </Cam>
      {f > 20 && <Cifra x={540} y={1560} texto={`${n}`} s={0.9 * (puff ? 1.08 : 1)} />}
    </Stage>
  );
};

const P2: React.FC = () => { // Pero lo raro es que casi ninguno debería oler.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={ip(f, [0, 95], [600, 680])} cy={1020} s={ip(f, [0, 95], [1.25, 1.4])}>
        <Oficina silla={false}>
          <Persona r={GODIN} x={360} y={1180} s={0.85} cabeza={{ boca: 'culpable', cejas: 'preocupado', mira: [1, 0] }} />
          <Persona r={VALE_OF} x={800} y={1180} s={0.85} cabeza={{ boca: f > 50 ? 'sonrisa' : 'o', cejas: 'arriba', mira: [-1, -0.4] }}
            brazoD={f > 50 ? { e: [230, 40], m: [300, -80], mano: 'abierta' } : undefined} brazoI={f > 50 ? { e: [-230, 40], m: [-300, -80], mano: 'abierta' } : undefined} />
          <Burbujas n={8} x0={420} x1={760} y0={700} y1={1300} />
        </Oficina>
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // La mayor parte es aire que tragas al comer, hablar o masticar chicle,
  const f = useCurrentFrame();
  const chicle = f > 120;
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 178], [1000, 1040])} s={ip(f, [0, 90, 178], [1.6, 1.45, 1.7])}>
        <Oficina>
          <GodinOficina cabeza={{ boca: chicle ? 'mastica' : (Math.floor(f / 8) % 2 ? 'mastica' : 'abierta'), cejas: 'normal', mira: [0, 0], mejillasLlenas: chicle ? 0 : 0.5 }}
            brazoD={!chicle ? { e: [200, 160], m: [80, -20], mano: 'puño' } : undefined} burbujaChicle={chicle ? 0.3 + 0.7 * Math.abs(Math.sin((f - 120) / 18)) : 0} />
          {!chicle && (
            <g transform="translate(620,960) rotate(-10)">
              <rect x={-80} y={-20} width={160} height={30} rx={14} fill="#e8b870" {...P} strokeWidth={5} />
              <rect x={-84} y={8} width={168} height={14} fill="#7ed957" {...P} strokeWidth={4} />
              <rect x={-80} y={20} width={160} height={30} rx={14} fill="#e8b870" {...P} strokeWidth={5} />
            </g>
          )}
          {/* burbujitas de aire que entran a la boca */}
          {Array.from({ length: 6 }).map((_, i) => {
            const p = ((f / 30 + i / 6) % 1);
            return <Burbuja key={i} x={540 + (1 - p) * (i % 2 ? 260 : -260)} y={1050 - (1 - p) * 120} r={18 * (1 - p * 0.5)} o={1 - p} />;
          })}
        </Oficina>
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // más lo que fabrican las bacterias de tu intestino.
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor">
      <Cam cx={540} cy={1060} s={ip(f, [0, 93], [1.9, 1.5])}>
        <g transform="translate(540,1080) scale(1.6)"><Intestino ojos="feliz" /></g>
        {[[300, 820, '#7ed957'], [780, 820, '#6ad0c0'], [300, 1360, '#a8e06a'], [800, 1360, '#ffb0d0']].map(([x, y, c], i) => (
          <g key={i}>
            <Bacteria x={x as number} y={y as number} s={0.5 * pop(f, i * 5)} c={c as string} casco ojos="feliz" boca="sonrisa" baila={0.3} seed={i} />
            <Burbuja x={(x as number) + 20} y={(y as number) - 90 - ((f * 2 + i * 20) % 80)} r={22} o={1 - ((f * 2 + i * 20) % 80) / 80} />
          </g>
        ))}
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // Ellas fermentan la fibra que tú no puedes digerir: frijoles, brócoli, cebolla.
  const f = useCurrentFrame();
  const cae = (t0: number) => ip(f, [t0, t0 + 18], [0, 1]);
  return (
    <Stage fondo="calor">
      <Cam cx={540} cy={1060} s={ip(f, [0, 138], [1.05, 1.15])}>
        <ellipse cx={540} cy={1420} rx={460} ry={120} fill="#f48aa0" {...P} />
        <ellipse cx={540} cy={1400} rx={420} ry={90} fill="#c85a78" />
        {[0, 1, 2].map((i) => <Bacteria key={i} x={300 + i * 240} y={1330} s={0.55} c={['#7ed957', '#6ad0c0', '#a8e06a'][i]} casco ojos="feliz" boca={Math.floor(f / 6 + i) % 2 ? 'grande' : 'sonrisa'} baila={0.4} seed={i} />)}
        <Frijol x={300} y={lin(cae(80), [0, 1], [500, 1150])} s={0.9} r={f * 3} />
        <Frijol x={360} y={lin(cae(84), [0, 1], [450, 1160])} s={0.8} r={-f * 3} />
        <Brocoli x={540} y={lin(cae(105), [0, 1], [450, 1100])} s={0.75} r={Math.sin(f / 5) * 10} />
        <Cebolla x={780} y={lin(cae(118), [0, 1], [450, 1120])} s={0.6} />
        <Burbujas n={8} x0={200} x1={880} y0={700} y1={1250} o={ip(f, [30, 50], [0, 1])} />
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // Casi todo es nitrógeno, hidrógeno, dióxido de carbono y metano: gases sin olor.
  const f = useCurrentFrame();
  const t = [22, 38, 53, 87];
  const cols = ['#cfeaff', '#ffffff', '#d8ffd0', '#ffe8c8'];
  return (
    <Stage fondo="noche">
      <Cam cx={540} cy={1040} s={ip(f, [0, 161], [1.1, 1.0])}>
        {cols.map((c, i) => (
          <g key={i} transform={`translate(${200 + i * 227},${1000 + Math.sin(f / 10 + i) * 20}) scale(${pop(f, t[i])})`}>
            <line x1={0} y1={100} x2={0} y2={320} stroke={INK} strokeWidth={5} />
            <Burbuja x={0} y={0} r={100} c={c} ojos="feliz" />
          </g>
        ))}
        {f > 110 && (
          <g transform={`translate(540,1480) scale(${pop(f, 110)})`}>
            <Persona r={VALE_OF} x={0} y={200} s={0.6} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0, -0.6] }} brazoD={{ e: [200, 40], m: [180, -110], mano: 'puño' }} />
          </g>
        )}
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // El aroma lo ponen cantidades diminutas de gases con azufre.
  const f = useCurrentFrame();
  const zoom = ip(f, [20, 70], [0, 1]);
  return (
    <Stage fondo="verdoso">
      <Cam cx={lin(zoom, [0, 1], [540, 700])} cy={lin(zoom, [0, 1], [1000, 1080])} s={lin(zoom, [0, 1], [0.9, 2.6])}>
        <Burbujas n={22} x0={60} x1={1020} y0={500} y1={1600} />
        <circle cx={700} cy={1080} r={60} fill="#ffd23f" opacity={0.25 + 0.1 * Math.sin(f / 4)} />
        <Gas x={700} y={1080} s={0.25} c="#e0d03a" cara />
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // Y aguantarlos no los desaparece:
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, 3);
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={ip(f, [0, 65], [500, 440])} cy={ip(f, [0, 65], [1000, 960])} s={ip(f, [0, 65], [1.2, 1.6])}>
        <SalaJuntas baja={0.5}>
          <g transform={`translate(${sx},${sy})`}>
            <Persona r={GODIN} x={380} y={1200} s={0.9} cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [0.4, 0], sudor: 1 }} panza={0.2}
              brazoD={{ e: [220, 200], m: [100, 300], mano: 'puño' }} brazoI={{ e: [-220, 200], m: [-100, 300], mano: 'puño' }} />
          </g>
          <Gota x={250} y={950 + (f * 2) % 40} s={0.8} />
          <Persona r={VALE_OF} x={860} y={1240} s={0.8} cabeza={{ boca: 'sonrisa', mira: [-1, 0] }} />
        </SalaJuntas>
      </Cam>
    </Stage>
  );
};

const P9: React.FC = () => { // se quedan dando vueltas, inflan la panza y tarde o temprano salen.
  const f = useCurrentFrame();
  const infla = ip(f, [40, 90], [0, 1]);
  const sale = f > 95;
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={1060} s={ip(f, [0, 115], [1.3, 1.15])}>
        <Persona r={GODIN} x={540} y={1050} s={0.95} cabeza={{ boca: sale ? 'grande' : 'dientes', cejas: sale ? 'normal' : 'preocupado', mira: sale ? [0, -0.6] : [0, 0.6], sudor: sale ? 0 : 1 }}
          panza={0.2 + infla * 0.8} brazoD={{ e: [260, 220], m: [160, 340] }} brazoI={{ e: [-260, 220], m: [-160, 340] }} />
        {/* ventanita a la panza: burbujas dando vueltas */}
        <g transform={`translate(540,1330) scale(${0.8 + infla * 0.4})`}>
          <circle r={150} fill="#c85a78" {...P} />
          {Array.from({ length: 6 }).map((_, i) => {
            const a = f / 8 + (i / 6) * Math.PI * 2;
            return <Burbuja key={i} x={Math.cos(a) * 90} y={Math.sin(a) * 90} r={30} ojos="normal" o={sale ? 1 - ip(f, [95, 110], [0, 1]) : 1} />;
          })}
        </g>
        {sale && <Burbujas n={6} x0={300} x1={780} y0={600} y1={1300} />}
      </Cam>
    </Stage>
  );
};

const P10: React.FC = () => { // Si vienen con dolor fuerte, sangre o pérdida de peso, ve al médico.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={ip(f, [0, 161], [560, 520])} cy={1020} s={ip(f, [0, 161], [1.2, 1.35])}>
        <Laboratorio mesa={false}>
          <Persona r={LUPE} x={330} y={1260} s={0.9} cabeza={{ boca: 'sonrisa', cejas: f > 100 ? 'normal' : 'preocupado', mira: [1, 0] }}
            brazoD={{ e: [200, 60], m: [170, -150], mano: 'señala' }} />
          <Persona r={GODIN} x={790} y={1300} s={0.85} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [-1, 0] }}
            brazoI={{ e: [-200, 200], m: [-40, 300] }} brazoD={{ e: [200, 200], m: [40, 300] }} />
          {/* cruz médica */}
          <g transform={`translate(540,760) scale(${pop(f, 100)})`}>
            <circle r={90} fill="#fff" {...P} />
            <path d="M-22,-60 L22,-60 L22,-22 L60,-22 L60,22 L22,22 L22,60 L-22,60 L-22,22 L-60,22 L-60,-22 L-22,-22 Z" fill="#e8453a" {...P} strokeWidth={5} />
          </g>
          <rect x={-200} y={1400} width={1480} height={600} fill="#16343a" />
        </Laboratorio>
      </Cam>
    </Stage>
  );
};

const P11: React.FC = () => { // Así que en la junta, tus bacterias solo están haciendo su trabajo.
  const f = useCurrentFrame();
  const camara = f > 70;
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={ip(f, [0, 70, 162], [540, 420, 400])} cy={ip(f, [0, 162], [1000, 960])} s={ip(f, [0, 70, 162], [1.0, 1.4, 1.55])}>
        <SalaJuntas baja={0.3}>
          <Persona r={GODIN} x={380} y={1200} s={0.9} cabeza={{ boca: camara ? 'culpable' : 'sonrisa', cejas: camara ? 'picaro' : 'normal', mira: camara ? [0, 0] : [1, 0], ojoGuino: f > 120, rubor: 1 }} />
          <Persona r={VALE_OF} x={860} y={1240} s={0.8} cabeza={{ boca: 'ondulada', cejas: 'arriba', mira: [-1, 0] }}
            brazoI={{ e: [-200, 60], m: [-120, -90], mano: 'abierta' }} />
          {/* bacteria trabajadora con casco y maletín */}
          <g transform={`translate(${ip(f, [10, 60], [380, 620])},${ip(f, [10, 60], [1300, 1060])})`}>
            <Bacteria x={0} y={0} s={0.4 * pop(f, 10)} c="#7ed957" casco ojos="feliz" boca="grande" baila={0.4} />
            <rect x={20} y={20} width={50} height={36} rx={6} fill="#6b4a3a" {...P} strokeWidth={4} opacity={pop(f, 10)} />
          </g>
          <Burbuja x={640} y={960 - (f % 60)} r={20} o={1 - (f % 60) / 60} />
        </SalaJuntas>
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [105, P2, 'barrido'], [200, P3, 'fundido'], [378, P4, 'zoom'], [471, P5, 'empuje'], [609, P6, 'destello'],
  [770, P7, 'iris'], [885, P8, 'barrido'], [950, P9, 'zoom'], [1065, P10, 'barrido'], [1226, P11, 'destello'],
];
const CLAVES = ['veinticinco', 'ninguno', 'aire', 'chicle', 'bacterias', 'fibra', 'frijoles', 'nitrógeno', 'olor', 'azufre', 'aguantarlos', 'panza', 'médico', 'junta', 'trabajo'];

export const Componente: React.FC = () => <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />;
