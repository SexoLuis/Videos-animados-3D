/**
 * ¿El chocolate y las ostras son afrodisíacos? (2026-12-01) — 35 s
 * Protagonistas: El Godín y Vale en una cita. Secundarios: Dra. Lupe y el barbudo como «Casanova» con peluca.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, INK, SW, mix, Video, PlanoDef } from '../../lib/base';
import { Barbudo } from '../../lib/Barbudo';
import { Persona, REPARTO } from '../../lib/Reparto';
import { Cerebro, Ojitos, Boquita } from '../../lib/Cuerpo';
import { Comedor, Plato } from '../../lib/Escenarios';
import { Laboratorio } from '../../lib/Lugares';
import { Hormona, Corazon, Corazones, Cifra } from '../../lib/Utileria';
import tiempos from './tiempos.json';

export const TOTAL = 1050;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const GODIN = REPARTO.oficinista, VALE = REPARTO.deportista, LUPE = REPARTO.doctora;

/** Caja de chocolates en forma de corazón */
const CajaChocolates: React.FC<{ x: number; y: number; s?: number; abierta?: number }> = ({ x, y, s = 1, abierta = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M0,110 C-50,70 -150,20 -150,-50 C-150,-110 -90,-140 -45,-120 C-20,-110 -6,-94 0,-80 C6,-94 20,-110 45,-120 C90,-140 150,-110 150,-50 C150,20 50,70 0,110 Z" fill="#c8202a" {...P} />
    <path d="M0,90 C-40,58 -125,16 -125,-44 C-125,-92 -76,-116 -40,-100 C-18,-92 -6,-78 0,-66 C6,-78 18,-92 40,-100 C76,-116 125,-92 125,-44 C125,16 40,58 0,90 Z" fill="#5a2a14" />
    {abierta > 0.5 && [[-70, -50], [-20, -40], [30, -40], [80, -50], [-40, 10], [10, 14], [60, 10], [0, 56]].map(([cx, cy], i) => (
      <circle key={i} cx={cx} cy={cy} r={20} fill={['#7a3a1a', '#a0582a', '#4a200e'][i % 3]} {...P} strokeWidth={3} />
    ))}
    {abierta <= 0.5 && <rect x={-20} y={-140} width={40} height={250} fill="#ffd23f" opacity={0.9} />}
  </g>
);

/** Cuadrito de chocolate con ojitos */
const Chocolatito: React.FC<{ x: number; y: number; s?: number; ojos?: any; boca?: any }> = ({ x, y, s = 1, ojos = 'feliz', boca = 'sonrisa' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-100} y={-90} width={200} height={180} rx={22} fill="#6a3418" {...P} />
    {[-50, 0, 50].map((dx) => <line key={dx} x1={dx} y1={-90} x2={dx} y2={90} stroke="#4a200e" strokeWidth={6} />)}
    <rect x={-80} y={-76} width={60} height={26} rx={10} fill="#fff" opacity={0.2} />
    <Ojitos y={-10} sep={34} r={22} tipo={ojos} piel="#6a3418" />
    <Boquita y={44} tipo={boca} w={22} />
  </g>
);

/** Ostra con perla y ojitos */
const Ostra: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${r})`}>
    <path d="M-110,20 Q-120,-60 0,-80 Q120,-60 110,20 Z" fill="#a8a0b8" {...P} />
    {[-60, -20, 20, 60].map((dx) => <path key={dx} d={`M${dx},-70 Q${dx * 1.1},-20 ${dx * 1.2},16`} fill="none" stroke="#7a7290" strokeWidth={5} />)}
    <path d="M-110,20 Q0,90 110,20 Q0,50 -110,20 Z" fill="#d8d0e4" {...P} />
    <circle cx={0} cy={30} r={22} fill="#fff" {...P} strokeWidth={4} />
    <circle cx={-30} cy={-34} r={10} fill="#fff" {...P} strokeWidth={3} /><circle cx={30} cy={-34} r={10} fill="#fff" {...P} strokeWidth={3} />
    <circle cx={-30} cy={-32} r={5} fill={INK} /><circle cx={30} cy={-32} r={5} fill={INK} />
  </g>
);

/** Peluca empolvada y sombrero de tres picos (para el «Casanova») — coordenadas de la cabeza */
const Peluca: React.FC = () => (
  <g>
    {[[-160, -40], [-170, 40], [-150, 120], [160, -40], [170, 40], [150, 120]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={44} fill="#f4f4f8" {...P} />)}
    <path d="M-170,-120 L170,-120 L120,-200 L0,-170 L-120,-200 Z" fill="#2a2a3a" {...P} />
    <path d="M-150,-130 L150,-130" stroke="#ffd23f" strokeWidth={10} />
  </g>
);

/** Pareja en la mesa: Godín izquierda, Vale derecha */
const Cita: React.FC<{ g?: any; v?: any; gBrazoD?: any; vBrazoI?: any; mesa?: React.ReactNode; hora?: number }> = ({ g = {}, v = {}, gBrazoD, vBrazoI, mesa, hora = 2 }) => (
  <>
    <Comedor hora={hora}>
      <Persona r={GODIN} x={330} y={1080} s={0.8} cabeza={{ boca: 'sonrisa', ...g }} brazoD={gBrazoD ?? { e: [220, 200], m: [160, 260] }} />
      <Persona r={VALE} x={750} y={1080} s={0.8} cabeza={{ boca: 'sonrisa', ...v }} brazoI={vBrazoI ?? { e: [-220, 200], m: [-160, 260] }} />
    </Comedor>
    {mesa}
  </>
);

// =============== planos ===============
const P1: React.FC = () => { // El chocolate no es afrodisíaco, y la ciencia ya lo revisó.
  const f = useCurrentFrame();
  const sello = pop(f, 55);
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 128], [1050, 1150])} s={ip(f, [0, 50, 128], [1.0, 1.0, 1.35])}>
        <Cita g={{ cejas: 'picaro', mira: [1, 0.3] }} v={{ boca: 'o', cejas: 'arriba', mira: [-1, 0.3] }}
          gBrazoD={{ e: [200, 160], m: [330, 200], mano: 'abierta' }}
          mesa={<>
            <CajaChocolates x={ip(f, [0, 30], [420, 560])} y={1220} s={0.8} />
            {/* sello rojo de "no" (una X) */}
            <g transform={`translate(560,1190) scale(${sello}) rotate(-12)`} opacity={sello}>
              <circle r={130} fill="none" stroke="#e8453a" strokeWidth={20} />
              <path d="M-70,-70 L70,70 M70,-70 L-70,70" stroke="#e8453a" strokeWidth={26} strokeLinecap="round" />
            </g>
          </>} />
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // Una revisión de estudios no encontró ningún efecto real sobre el deseo.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1050} s={ip(f, [0, 134], [1.05, 0.98])}>
        <Laboratorio>
          <Persona r={LUPE} x={300} y={1150} s={0.85} cabeza={{ boca: 'plana', cejas: 'normal', mira: [1, 0.4] }} brazoD={{ e: [230, 120], m: [360, 60], mano: 'abierta' }} />
          {/* pila de estudios */}
          {Array.from({ length: 7 }).map((_, i) => (
            <rect key={i} x={600 + (i % 2) * 8} y={1200 - i * 32 * pop(f, i * 4)} width={240} height={30} rx={4} fill={i % 2 ? '#f4f1ea' : '#e8e2d4'} {...P} strokeWidth={4} />
          ))}
          {/* medidor de deseo plano */}
          <g transform="translate(860,820)">
            <rect x={-40} y={-200} width={80} height={300} rx={40} fill="#2a1a2a" {...P} />
            <rect x={-26} y={40} width={52} height={46} rx={20} fill="#ff9ab0" />
            <Corazon x={0} y={-250} s={0.6} c="#a08a96" />
          </g>
        </Laboratorio>
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // Sí, tiene sustancias relacionadas con la serotonina, pero eso no se traduce en más ganas.
  const f = useCurrentFrame();
  const encoge = f > 110;
  return (
    <Stage fondo="ambar">
      <Cam cx={540} cy={1070} s={ip(f, [0, 178], [1.2, 1.3])}>
        <Chocolatito x={300} y={1300} s={1.0} ojos="feliz" boca="grande" />
        {[0, 1, 2].map((k) => {
          const p = lin(f, [20 + k * 15, 90 + k * 15], [0, 1]);
          return p > 0 ? <Hormona key={k} x={300 + p * 300 + k * 40} y={1200 - p * 380 - k * 30} s={0.32} c="#ffd23f" ojos="feliz" /> : null;
        })}
        <g transform="translate(760,780) scale(0.75)"><Cerebro ojos={encoge ? 'normal' : 'feliz'} boca={encoge ? 'plana' : 'sonrisa'} mira={[-1, 0.4]} /></g>
        {/* encogimiento de hombros: el corazón no cambia */}
        <Corazon x={780} y={1350} s={0.7} c="#c0909e" />
        {encoge && <path d="M700,1250 q20,-30 40,0 M820,1250 q20,-30 40,0" fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" />}
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // ¿Y las ostras? Dicen que Casanova comía cincuenta al día... pero no hay estudios serios que lo respalden.
  const f = useCurrentFrame();
  const n = Math.round(lin(f, [40, 110], [0, 50]));
  const lupe = f > 125;
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={ip(f, [0, 125, 200], [540, 540, 700])} cy={ip(f, [0, 200], [1050, 1000])} s={ip(f, [0, 125, 200], [1.0, 1.05, 1.1])}>
        <Comedor hora={1.2}>
          <Barbudo x={500} y={1100} s={0.85} cabeza={{ boca: 'mastica', cejas: 'picaro', mira: [0.5, 0.6] }}
            brazoD={{ e: [240, 120], m: [140, -20], mano: 'puño' }} />
          <g transform="translate(500,930) scale(0.85)"><Peluca /></g>
        </Comedor>
        {Array.from({ length: Math.min(9, Math.floor(n / 6) + 1) }).map((_, i) => (
          <Ostra key={i} x={240 + (i % 5) * 140} y={1250 - Math.floor(i / 5) * 60} s={0.5} r={(i % 3 - 1) * 10} />
        ))}
        {f > 40 && <Cifra x={540} y={1560} texto={String(n)} s={0.85} />}
        {lupe && (
          <Persona r={LUPE} x={ip(f, [125, 145], [1300, 900])} y={1200} s={0.75} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [-1, 0] }}
            brazoI={{ e: [-200, 60], m: [-120, -60], mano: 'abierta' }} />
        )}
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // Los expertos dicen que el deseo depende mucho más de tu cerebro que de tu plato.
  const f = useCurrentFrame();
  const ang = ip(f, [30, 70], [0, 16]) + Math.sin(f / 6) * 1.5 * lin(f, [70, 100], [1, 0]);
  const rad = (ang * Math.PI) / 180;
  const ly = 960 + Math.sin(rad) * 300, ry = 960 - Math.sin(rad) * 300;
  return (
    <Stage fondo="noche">
      <Cam cx={540} cy={1050} s={ip(f, [0, 145], [1.0, 1.05])}>
        <rect x={500} y={990} width={80} height={560} rx={20} fill="#c8a060" {...P} />
        <ellipse cx={540} cy={1560} rx={200} ry={44} fill="#a07840" {...P} />
        <line x1={240} y1={ly} x2={840} y2={ry} stroke={INK} strokeWidth={36} strokeLinecap="round" />
        <line x1={240} y1={ly} x2={840} y2={ry} stroke="#e0b860" strokeWidth={24} strokeLinecap="round" />
        <circle cx={540} cy={960} r={30} fill="#ffd23f" {...P} />
        {[[240, ly], [840, ry]].map(([x, y], i) => (
          <g key={i}>
            <line x1={x} y1={y} x2={x - 120} y2={y + 240} stroke={INK} strokeWidth={5} />
            <line x1={x} y1={y} x2={x + 120} y2={y + 240} stroke={INK} strokeWidth={5} />
            <path d={`M${x - 160},${y + 240} Q${x},${y + 320} ${x + 160},${y + 240} Z`} fill="#c8c8d8" {...P} />
          </g>
        ))}
        <g transform={`translate(240,${ly + 120}) scale(0.55)`}><Cerebro ojos="feliz" boca="sonrisa" mira={[1, -0.3]} /></g>
        <Plato x={840} y={ry + 220} s={0.6} montaña={0.6} />
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // Así que en tu próxima cita, el chocolate es para compartir... no para hacer magia. (+ remate)
  const f = useCurrentFrame();
  // 0-60 comparten · 60-130 Godín intenta magia con varita · 130-160 ¡puf! nada · 160+ Vale se ríe y Godín mira a cámara
  const magia = f > 60 && f < 130;
  const puf = lin(f, [128, 140, 160], [0, 1, 0]);
  const camara = f > 175;
  const [sx] = magia ? shake(f, 4, 1) : [0];
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Cam cx={ip(f, [0, 175, 265], [540, 540, 440])} cy={ip(f, [0, 265], [1080, 1000])} s={ip(f, [0, 175, 265], [1.1, 1.1, 1.4])}>
        <Cita
          g={{ boca: camara ? 'culpable' : magia ? 'grande' : 'sonrisa', cejas: camara ? 'picaro' : magia ? 'arriba' : 'normal', mira: camara ? [0, 0] : [1, 0.4] }}
          v={{ boca: f > 140 ? 'grande' : 'sonrisa', cejas: f > 140 ? 'arriba' : 'normal', mira: [-1, 0.3], ojoGuino: f > 200 }}
          gBrazoD={magia ? { e: [220, 60], m: [330 + sx, -40], mano: 'puño' } : { e: [200, 160], m: [330, 200], mano: 'abierta' }}
          vBrazoI={{ e: [-200, 160], m: [-330, 200], mano: 'abierta' }}
          mesa={<>
            <CajaChocolates x={540} y={1230} s={0.7} />
            {magia && (
              <g transform={`translate(${470 + sx},${960}) rotate(${-30 + Math.sin(f / 3) * 15})`}>
                <rect x={-8} y={0} width={16} height={180} rx={6} fill="#2a2a3a" {...P} strokeWidth={4} />
                <path transform="translate(0,-10)" d="M0,-40 L12,-12 L42,-12 L18,6 L26,36 L0,18 L-26,36 L-18,6 L-42,-12 L-12,-12 Z" fill="#ffd23f" {...P} strokeWidth={4} />
                {Array.from({ length: 4 }).map((_, k) => <circle key={k} cx={Math.cos(f / 4 + k) * 60} cy={-30 + Math.sin(f / 4 + k) * 40} r={6} fill="#fff6a0" />)}
              </g>
            )}
            {puf > 0 && [[-60, 0, 60], [0, -40, 70], [60, 0, 60], [0, 30, 60]].map(([dx, dy, r], i) => <circle key={i} cx={540 + dx} cy={1160 + dy} r={r * puf} fill="#d8d0e4" opacity={0.9} />)}
            {f > 140 && <Corazones x={540} y={1050} n={3} />}
          </>} />
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [128, P2, 'barrido'], [262, P3, 'zoom'], [440, P4, 'destello'], [640, P5, 'iris'], [785, P6, 'barrido'],
];
const CLAVES = ['afrodisíaco', 'revisó', 'deseo', 'serotonina', 'ganas', 'ostras', 'cincuenta', 'serios', 'cerebro', 'plato', 'compartir', 'magia'];

export const Componente: React.FC = () => <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />;
