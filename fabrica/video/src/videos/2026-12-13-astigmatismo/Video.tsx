/**
 * Astigmatismo: ¿ves las luces de noche como estrellas con rayos? (2026-12-13, guion del usuario) — 55,8 s + remate
 * Estilo v6: <Realce> + <Caricatura> y explicaciones en láminas caricaturescas (lib/Histologia.tsx).
 * Protagonista: Sofi. Secundarias: la Dra. Lupe; cameo de Don Chema y Doña Rosa (herencia) y El Godín (remate).
 * Fuentes: AAO, Harvard Health, Cleveland Clinic, Univ. de Washington (ver fuentes.md).
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Persona, REPARTO, Realce } from '../../lib/Reparto';
import type { Rasgos } from '../../lib/Reparto';
import { Consultorio, Sala } from '../../lib/Invierno';
import { Oficina } from '../../lib/Lugares';
import { RayoDolor } from '../../lib/Escenas2';
import { Helice } from '../../lib/Nadador';
import { Caricatura, Impacto, Rejilla, Acabado, Callout, FONDO_LAMINA } from '../../lib/Histologia';
import tiempos from './tiempos.json';

export const TOTAL = 1727;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const SOFI: Rasgos = { ...REPARTO.pareja };
const SOFI_LENTES: Rasgos = { ...REPARTO.pareja, lentes: true };
const LUPE = REPARTO.doctora, CHEMA = REPARTO.abuelo, ROSA = REPARTO.abuela, GODIN = REPARTO.oficinista;
const abajoI = { e: [-230, 200] as [number, number], m: [-200, 380] as [number, number] };
const abajoD = { e: [230, 200] as [number, number], m: [200, 380] as [number, number] };
const volante = { I: { e: [-200, 230] as [number, number], m: [-110, 330] as [number, number], mano: 'puño' as const }, D: { e: [200, 230] as [number, number], m: [110, 330] as [number, number], mano: 'puño' as const } };

// ---------- utilería propia ----------
/** Luz con destello de astigmatismo: rayos largos que giran un poco */
const Destello: React.FC<{ x: number; y: number; r?: number; c?: string; k?: number; seed?: number }> = ({ x, y, r = 40, c = '#ffe08a', k = 1, seed = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y})`}>
      <circle r={r * (2.6 + 0.3 * Math.sin(f / 6 + seed)) * k} fill={c} opacity={0.18} />
      <g transform={`rotate(${Math.sin(f / 20 + seed) * 6})`}>
        {Array.from({ length: 8 }).map((_, i) => (
          <path key={i} transform={`rotate(${i * 45})`} d={`M0,${-r * 0.4} L${r * 0.12},0 L0,${r * (1.8 + (i % 2) * 1.4) * k} L${-r * 0.12},0 Z`} fill={c} opacity={0.85} />
        ))}
      </g>
      <circle r={r * 0.55} fill="#fff" stroke={INK} strokeWidth={4} />
    </g>
  );
};

/** Calle de noche con farolas y carros (fondo de los planos de manejo) */
const NocheCalle: React.FC<{ destello?: number; children?: React.ReactNode }> = ({ destello = 1, children }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-400} y={-300} width={1880} height={2600} fill="#141a36" />
      {Array.from({ length: 30 }).map((_, i) => <circle key={i} cx={-300 + rnd(i) * 1700} cy={300 + rnd(i + 9) * 500} r={2 + rnd(i + 3) * 3} fill="#fff" opacity={0.4 + 0.4 * Math.abs(Math.sin(f / 15 + i))} />)}
      {/* edificios */}
      {Array.from({ length: 8 }).map((_, i) => {
        const x = -300 + i * 220, h = 300 + rnd(i) * 300;
        return <g key={'b' + i}><rect x={x} y={1100 - h} width={200} height={h} fill={i % 2 ? '#232a50' : '#1c2244'} {...P} strokeWidth={4} />
          {Array.from({ length: 6 }).map((_, j) => <rect key={j} x={x + 24 + (j % 3) * 56} y={1100 - h + 40 + Math.floor(j / 3) * 90} width={36} height={44} fill={rnd(i * 7 + j) > 0.4 ? '#ffd23f' : '#2a3060'} opacity={0.85} />)}</g>;
      })}
      {/* carretera en perspectiva */}
      <path d="M-400,2300 L460,1100 L620,1100 L1480,2300 Z" fill="#2a2a34" {...P} />
      {Array.from({ length: 6 }).map((_, i) => { const t = ((f / 40 + i / 6) % 1); const y = 1100 + t * t * 1200; return <rect key={i} x={540 - 6 - t * 30} y={y} width={12 + t * 60} height={30 + t * 120} fill="#ffd23f" opacity={0.9} />; })}
      {/* farolas */}
      {[[80, 1], [1000, 1]].map(([x], i) => (
        <g key={'f' + i}>
          <rect x={x - 10} y={700} width={20} height={600} fill="#3a3a48" {...P} strokeWidth={4} />
          <path d={`M${x},700 Q${x + (i ? -80 : 80)},660 ${x + (i ? -150 : 150)},690`} fill="none" stroke={INK} strokeWidth={14} />
          <Destello x={x + (i ? -150 : 150)} y={705} r={34} k={destello} seed={i} />
        </g>
      ))}
      {/* faros de un carro que viene */}
      {[-50, 50].map((dx, i) => <Destello key={'c' + i} x={780 + dx} y={1130} r={22} c="#fff6d0" k={destello} seed={i + 4} />)}
      {children}
    </g>
  );
};

/** Interior de carro: tablero y volante (frente a la persona) */
const Tablero: React.FC<{ y: number; gira?: number }> = ({ y, gira = 0 }) => (
  <g>
    <path d={`M-400,${y} Q540,${y - 120} 1480,${y} L1480,2300 L-400,2300 Z`} fill="#2a2a38" {...P} />
    <g transform={`translate(540,${y + 120}) rotate(${gira})`}>
      <circle r={190} fill="none" stroke={INK} strokeWidth={56} /><circle r={190} fill="none" stroke="#4a4a5a" strokeWidth={40} />
      <path d="M-180,0 L180,0 M0,0 L0,180" stroke="#4a4a5a" strokeWidth={30} /><circle r={46} fill="#5a5a6a" {...P} strokeWidth={5} />
    </g>
  </g>
);

/** Balón de fútbol (soccer) */
const BalonFut: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <circle r={120} fill="#f8f8f8" {...P} />
    <path d="M0,-34 L32,-10 L20,28 L-20,28 L-32,-10 Z" fill={INK} />
    {[0, 72, 144, 216, 288].map((a) => <g key={a} transform={`rotate(${a})`}><path d="M0,-34 L0,-74 M-30,-96 L0,-74 L30,-96" stroke={INK} strokeWidth={5} fill="none" /><path d="M-30,-96 L-8,-120 L8,-120 L30,-96 Z" fill={INK} /></g>)}
    <circle r={120} fill="none" stroke={INK} strokeWidth={SW} />
    <ellipse cx={-50} cy={-60} rx={30} ry={14} fill="#fff" opacity={0.8} transform="rotate(-30,-50,-60)" />
  </g>
);

/** Balón de fútbol americano */
const BalonAmericano: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <path d="M-170,0 Q0,-120 170,0 Q0,120 -170,0 Z" fill="#a0522d" {...P} />
    <path d="M-120,-36 Q-140,0 -120,36 M120,-36 Q140,0 120,36" fill="none" stroke="#fff" strokeWidth={8} />
    <path d="M-50,0 L50,0" stroke="#fff" strokeWidth={8} />
    {[-36, -12, 12, 36].map((dx) => <path key={dx} d={`M${dx},-12 L${dx},12`} stroke="#fff" strokeWidth={6} />)}
    <ellipse cx={-60} cy={-40} rx={40} ry={10} fill="#fff" opacity={0.4} transform="rotate(-12,-60,-40)" />
  </g>
);

/** Córnea vista de frente: círculo (normal) u óvalo (astigmatismo), con iris y pupila */
const CorneaFrente: React.FC<{ x: number; y: number; s?: number; oval?: number }> = ({ x, y, s = 1, oval = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-260,0 Q0,-190 260,0 Q0,190 -260,0 Z" fill="#f4ecea" {...P} />
    <circle r={120} fill="#6b8ac8" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 14 }).map((_, i) => <line key={i} x1={0} y1={0} x2={Math.cos(i * 0.45) * 116} y2={Math.sin(i * 0.45) * 116} stroke="#9ab4e8" strokeWidth={4} opacity={0.6} />)}
    <circle r={48} fill={INK} />
    <ellipse rx={150 * (1 + oval * 0.35)} ry={150 * (1 - oval * 0.25)} fill="#bfe3f5" fillOpacity={0.25} stroke="#fff" strokeWidth={6} strokeDasharray="16 10" />
    <ellipse cx={-50} cy={-50} rx={26} ry={16} fill="#fff" opacity={0.85} />
  </g>
);

/** Ojo en corte (lámina caricatura): córnea a la izquierda, cristalino, retina a la derecha.
 *  focos: x donde convergen los rayos verticales y horizontales (iguales = enfoque normal). */
const OjoCorteLam: React.FC<{ x: number; y: number; s?: number; f1: number; f2: number; t?: number }> = ({ x, y, s = 1, f1, f2, t = 1 }) => {
  const rayos = (fx: number, col: string, dy: number) => [-90, -45, 0, 45, 90].map((oy, i) => {
    const sx = -700, sy = oy + dy;
    const cx = -270, cy = oy * 0.95 + dy;
    const ex = cx + (fx - cx) * t, ey = cy + (dy - cy) * t;
    return <path key={col + i} d={`M${sx},${sy} L${cx},${cy} L${ex},${ey}`} fill="none" stroke={col} strokeWidth={7} strokeLinecap="round" opacity={0.95} />;
  });
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {/* globo ocular */}
      <circle r={300} fill="#f4ecea" {...P} strokeWidth={7} />
      <circle r={268} fill="#fbf3f2" />
      <path d="M260,-150 A300,300 0 0 1 260,150" fill="none" stroke="#e8606a" strokeWidth={30} />
      {Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M${290 - i * 8},${-120 + i * 60} q-40,${10 - i * 5} -80,${-10 + i * 6}`} fill="none" stroke="#e8606a" strokeWidth={4} opacity={0.6} />)}
      {/* córnea y cristalino */}
      <path d="M-282,-120 Q-370,0 -282,120" fill="#bfe3f5" fillOpacity={0.6} stroke={INK} strokeWidth={6} />
      <path d="M-250,-130 L-250,-60 M-250,60 L-250,130" stroke="#6b8ac8" strokeWidth={22} />
      <ellipse cx={-190} cy={0} rx={46} ry={96} fill="#e8f4ff" fillOpacity={0.8} stroke={INK} strokeWidth={5} />
      {/* rayos: verticales (ámbar) y horizontales (cian) */}
      {rayos(f1, '#ffcf5a', 0)}
      {rayos(f2, '#6ee0ff', 0)}
      {t > 0.95 && <g><circle cx={f1} cy={0} r={14} fill="#ffcf5a" stroke={INK} strokeWidth={4} />{f2 !== f1 && <circle cx={f2} cy={0} r={14} fill="#6ee0ff" stroke={INK} strokeWidth={4} />}</g>}
      <ellipse cx={-80} cy={-200} rx={60} ry={20} fill="#fff" opacity={0.6} transform="rotate(-25,-80,-200)" />
    </g>
  );
};

/** Letrero de carretera con flecha (sin texto) */
const Letrero: React.FC<{ x: number; y: number; s?: number; borroso?: number }> = ({ x, y, s = 1, borroso = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-12} y={0} width={24} height={420} fill="#8a8aa0" {...P} strokeWidth={4} />
    {borroso > 0 && <g opacity={0.45} transform={`translate(${26 * borroso},${-14 * borroso}) scale(1.06,1)`}>
      <rect x={-200} y={-200} width={400} height={220} rx={20} fill="#2a9a5a" />
      <path d="M-120,-90 L80,-90 L80,-140 L150,-70 L80,0 L80,-50 L-120,-50 Z" fill="#fff" /></g>}
    <rect x={-200} y={-200} width={400} height={220} rx={20} fill="#2a9a5a" {...P} />
    <rect x={-186} y={-186} width={372} height={192} rx={14} fill="none" stroke="#fff" strokeWidth={6} />
    <path d="M-120,-90 L80,-90 L80,-140 L150,-70 L80,0 L80,-50 L-120,-50 Z" fill="#fff" stroke={INK} strokeWidth={4} />
  </g>
);

/** Lámina de fondo gris con cuadrícula, con cámara */
const Lamina: React.FC<{ cx: number; cy: number; s: number; children: React.ReactNode }> = ({ cx, cy, s, children }) => (
  <Stage colores={FONDO_LAMINA} bokeh={false}>
    <Rejilla />
    <Cam cx={cx} cy={cy} s={s}>{children}</Cam>
    <Acabado />
  </Stage>
);

// =============== planos ===============
const P1: React.FC = () => { // ¿Ves las luces de noche como estrellas con rayos?
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 25, 93], [760, 1000, 1020])} s={ip(f, [0, 25, 93], [2.0, 1.05, 1.1])}>
        <NocheCalle destello={ip(f, [0, 30], [0.4, 1.3])}>
          <Persona r={SOFI} x={540} y={1440} s={0.9} cabeza={{ boca: 'o', cejas: 'preocupado', parpado: 0.45, mira: [0, -0.4] }} brazoI={volante.I} brazoD={volante.D} />
          <Tablero y={1560} />
        </NocheCalle>
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // No es tu celular ni la calle está mal iluminada:
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 93], [1.05, 1.12])}>
        <NocheCalle destello={0.8}>
          <Persona r={SOFI} x={540} y={1380} s={0.8} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [0.6, 0.3] }} brazoI={abajoI}
            brazoD={{ e: [220, 100], m: [160, -20], mano: 'abierta' }} />
          {/* celular */}
          <g transform="translate(700,1230) rotate(-8)">
            <rect x={-60} y={-110} width={120} height={220} rx={18} fill="#2a2a38" {...P} strokeWidth={5} />
            <rect x={-48} y={-94} width={96} height={180} rx={8} fill="#6ec8ff" />
          </g>
          {[[700, 1050, 20], [210, 820, 50]].map(([x, y, t0], i) => (
            <g key={i} transform={`translate(${x},${y}) scale(${pop(f, t0)})`}>
              <circle r={50} fill="#3fb85a" {...P} strokeWidth={5} /><path d="M-24,0 L-6,20 L26,-18" fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
            </g>
          ))}
        </NocheCalle>
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // puede ser astigmatismo.
  const f = useCurrentFrame();
  return (
    <Lamina cx={540} cy={1060} s={ip(f, [0, 10, 62], [1.6, 1.0, 1.05])}>
      <CorneaFrente x={540} y={1060} s={1.6 * pop(f, 0)} oval={ip(f, [10, 40], [0, 1])} />
      <Impacto x={540} y={1060} t={(f - 8) / 18} r={330} c="#ffe08a" />
    </Lamina>
  );
};

const P4: React.FC = () => { // Tu córnea debería ser redonda como una pelota de fútbol,
  const f = useCurrentFrame();
  return (
    <Lamina cx={540} cy={1080} s={1.0}>
      <CorneaFrente x={540} y={820} s={1.05 * pop(f, 0)} oval={0} />
      <BalonFut x={540} y={1360} s={1.3 * pop(f, 40)} r={f * 2} />
      <Callout x={540 - 157} y={820} tx={410} ty={640} t="Córnea redonda" o={pop(f, 20)} />
    </Lamina>
  );
};

const P5: React.FC = () => { // pero la tuya es más ovalada, como una de fútbol americano.
  const f = useCurrentFrame();
  return (
    <Lamina cx={540} cy={1080} s={1.0}>
      <CorneaFrente x={540} y={820} s={1.05} oval={ip(f, [0, 30], [0, 1])} />
      <BalonAmericano x={540} y={1370} s={1.4 * pop(f, 45)} r={Math.sin(f / 8) * 12} />
      <Callout x={540 - 205} y={820} tx={380} ty={640} t="Córnea ovalada" o={pop(f, 25)} />
    </Lamina>
  );
};

const P6: React.FC = () => { // Entonces la luz no cae en un solo punto dentro de tu ojo, cae en dos,
  const f = useCurrentFrame();
  const t = lin(f, [10, 70], [0, 1]);
  const dos = f > 105;
  return (
    <Lamina cx={ip(f, [0, 147], [560, 600])} cy={1080} s={ip(f, [0, 147], [1.05, 1.15])}>
      <OjoCorteLam x={620} y={1080} s={1.0} f1={dos ? 120 : 268} f2={dos ? 268 : 268} t={t} />
      <Callout x={620 - 330} y={1080 - 60} tx={180} ty={760} t="Córnea" o={pop(f, 5)} />
      <Callout x={620 + 290} y={1080 + 60} tx={860} ty={1420} t="Retina" o={pop(f, 15)} />
      <Callout x={620 + 120} y={1080} tx={700} ty={800} t="Dos focos" o={dos ? pop(f, 110) : 0} />
      <Impacto x={620 + 120} y={1080} t={(f - 106) / 16} r={60} c="#ffcf5a" />
    </Lamina>
  );
};

const P7: React.FC = () => { // y la imagen llega borrosa, estirada o con sombras, de lejos y de cerca.
  const f = useCurrentFrame();
  const b = ip(f, [10, 50], [0, 1]);
  const cerca = f > 105;
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 151], [1.05, 1.12])}>
        <Sala piso={1640}>
          {!cerca ? <Letrero x={540} y={1060} s={1.25} borroso={b} /> : (
            <g transform="translate(540,1080)">
              <rect x={-150} y={-260} width={300} height={520} rx={36} fill="#2a2a38" {...P} />
              <rect x={-126} y={-230} width={252} height={440} rx={14} fill="#f4f6f8" />
              {[0, 1, 2, 3, 4].map((i) => <g key={i}><rect x={-100} y={-190 + i * 80} width={200 - (i % 2) * 60} height={26} rx={10} fill="#8a8aa0" />
                <rect x={-100 + 14} y={-190 + i * 80 - 10} width={200 - (i % 2) * 60} height={26} rx={10} fill="#8a8aa0" opacity={0.4} /></g>)}
            </g>
          )}
          <Persona r={SOFI} x={cerca ? 860 : 200} y={1460} s={0.55} cabeza={{ boca: 'ondulada', cejas: 'preocupado', parpado: 0.5, mira: [cerca ? -1 : 1, -0.5] }} brazoI={abajoI} brazoD={abajoD} />
        </Sala>
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // Por eso entrecierras los ojos para leer letreros,
  const f = useCurrentFrame();
  return (
    <Stage fondo="ambar" bokeh={false}>
      <Cam cx={ip(f, [0, 82], [460, 520])} cy={ip(f, [0, 82], [1000, 960])} s={ip(f, [0, 82], [1.3, 1.5])}>
        <Sala piso={1640}>
          <Letrero x={860} y={800} s={0.8} borroso={0.8} />
          <Persona r={SOFI} x={420} y={1300} s={0.85} cabeza={{ boca: 'dientes', cejas: 'enojo', parpado: 0.75, mira: [1, -0.6] }} brazoI={abajoI}
            brazoD={{ e: [220, 60], m: [120, -170], mano: 'abierta', rot: -20 }} />
        </Sala>
      </Cam>
    </Stage>
  );
};

const P9: React.FC = () => { // te duele la cabeza al final del día
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 59], [1.1, 1.2])}>
        <Oficina>
          <Persona r={SOFI} x={540} y={1260} s={0.85} cabeza={{ boca: 'triste', cejas: 'preocupado', parpado: 0.5, sudor: 1 }}
            brazoI={{ e: [-220, 60], m: [-130, -170], mano: 'abierta' }} brazoD={{ e: [220, 60], m: [130, -170], mano: 'abierta' }} />
          <RayoDolor x={330} y={840} s={0.8 * pop(f, 6)} />
          <RayoDolor x={760} y={830} s={0.8 * pop(f, 12)} r={30} />
        </Oficina>
      </Cam>
    </Stage>
  );
};

const P10: React.FC = () => { // y manejar de noche se vuelve una pesadilla de halos y destellos.
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, 3);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540 + sx} cy={1000 + sy} s={ip(f, [0, 121], [1.05, 1.2])}>
        <NocheCalle destello={ip(f, [0, 60], [1.2, 2.0])}>
          <Persona r={SOFI} x={540} y={1440} s={0.9} cabeza={{ boca: 'dientes', cejas: 'preocupado', parpado: 0.6, sudor: 1, mira: [0, -0.5] }} brazoI={volante.I} brazoD={volante.D} />
          <Tablero y={1560} gira={Math.sin(f / 8) * 6} />
        </NocheCalle>
      </Cam>
    </Stage>
  );
};

const P11: React.FC = () => { // Y no, no te dio por leer a oscuras ni por ver tele de cerca.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 115], [1.0, 1.08])}>
        <Sala piso={1640}>
          <rect x={-400} y={-300} width={1880} height={2600} fill="#000" opacity={0.35} />
          {/* lectura a oscuras */}
          <g transform="translate(280,1300)">
            <Persona r={SOFI} x={0} y={0} s={0.6} cabeza={{ boca: 'plana', cejas: 'normal', mira: [0.3, 0.8] }} brazoI={{ e: [-200, 150], m: [-40, 220], mano: 'abierta' }} brazoD={{ e: [200, 150], m: [40, 220], mano: 'abierta' }} />
            <rect x={-70} y={90} width={140} height={100} rx={6} fill="#f4ecd8" {...P} strokeWidth={4} />
          </g>
          {/* tele de cerca */}
          <g transform="translate(800,1240)">
            <rect x={-130} y={-110} width={260} height={190} rx={16} fill="#2a2a38" {...P} />
            <rect x={-110} y={-92} width={220} height={150} rx={8} fill="#6ec8ff" opacity={0.6 + 0.3 * Math.sin(f / 3)} />
            <rect x={-20} y={80} width={40} height={60} fill="#3a3a48" stroke={INK} strokeWidth={4} />
          </g>
          {[[280, 1440, 40], [800, 1215, 75]].map(([x, y, t0], i) => (
            <path key={i} d={`M${x - 80},${y - 80} L${x + 80},${y + 80} M${x + 80},${y - 80} L${x - 80},${y + 80}`} stroke="#ff3a4a" strokeWidth={26} strokeLinecap="round" opacity={pop(f, t0)} />
          ))}
        </Sala>
      </Cam>
    </Stage>
  );
};

const P12: React.FC = () => { // Muchas veces naces así, y si tu mamá o tu papá lo tienen, es más probable que lo heredes.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 168], [1080, 1040])} s={ip(f, [0, 168], [1.0, 1.1])}>
        <Sala piso={1640}>
          <Persona r={CHEMA} x={200} y={1300} s={0.62} cabeza={{ boca: 'sonrisa', cejas: 'arriba', parpado: 0.5 }} brazoI={abajoI} brazoD={abajoD} />
          <Persona r={ROSA} x={880} y={1300} s={0.62} cabeza={{ boca: 'sonrisa', cejas: 'arriba', parpado: 0.5 }} brazoI={abajoI} brazoD={abajoD} />
          <Persona r={SOFI} x={540} y={1360} s={0.7} cabeza={{ boca: f > 120 ? 'o' : 'sonrisa', cejas: 'arriba', parpado: 0.5 }} brazoI={abajoI} brazoD={abajoD} />
          {f > 60 && [200, 880].map((x, i) => {
            const t = lin(f, [60 + i * 15, 110 + i * 15], [0, 1]);
            return <g key={i} transform={`translate(${x + (540 - x) * t},${1000 - Math.sin(t * Math.PI) * 200})`} opacity={t < 1 ? 1 : 0}><Helice x={0} y={0} h={110} w={26} o={1} /></g>;
          })}
          <Impacto x={540} y={1100} t={(f - 112) / 18} r={120} c="#ffe08a" />
        </Sala>
      </Cam>
    </Stage>
  );
};

const P13: React.FC = () => { // La buena noticia: lentes, lentillas o láser lo corrigen.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1080} s={ip(f, [0, 125], [1.0, 1.08])}>
        <Consultorio piso={1640}>
          {/* lentes */}
          <g transform={`translate(240,880) scale(${pop(f, 30)})`}>
            {[-60, 60].map((dx) => <circle key={dx} cx={dx} cy={0} r={52} fill="#cfeaff" fillOpacity={0.4} stroke={INK} strokeWidth={10} />)}
            <path d="M-8,-6 Q0,-16 8,-6" stroke={INK} strokeWidth={8} fill="none" />
          </g>
          {/* lentilla */}
          <g transform={`translate(540,860) scale(${pop(f, 45)})`}>
            <path d="M-70,20 Q0,-80 70,20 Q0,0 -70,20 Z" fill="#9ad8f0" fillOpacity={0.7} stroke={INK} strokeWidth={6} />
            <ellipse cx={-20} cy={-14} rx={16} ry={6} fill="#fff" opacity={0.8} />
          </g>
          {/* láser */}
          <g transform={`translate(840,880) scale(${pop(f, 62)})`}>
            <rect x={-60} y={-90} width={120} height={90} rx={14} fill="#c8ccd8" {...P} strokeWidth={5} />
            <rect x={-6} y={0} width={12} height={90 * Math.abs(Math.sin(f / 4))} fill="#ff3a4a" />
          </g>
          <Persona r={LUPE} x={760} y={1380} s={0.72} cabeza={{ boca: 'grande', cejas: 'arriba', mira: [-1, -0.3] }} brazoI={{ e: [-220, 40], m: [-300, -60], mano: 'abierta' }} brazoD={abajoD} />
          <Persona r={f > 80 ? SOFI_LENTES : SOFI} x={300} y={1400} s={0.7} cabeza={{ boca: f > 80 ? 'grande' : 'o', cejas: 'arriba', mira: [1, 0] }} brazoI={abajoI} brazoD={abajoD} />
          <Impacto x={300} y={1240} t={(f - 80) / 16} r={140} c="#ffe08a" />
        </Consultorio>
      </Cam>
    </Stage>
  );
};

const P14: React.FC = () => { // Así que si las luces te hacen guiñar, no eres tú: es tu córnea jugando otro deporte.
  const f = useCurrentFrame();
  const guino = f > 20 && f < 80;
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 156], [1060, 1020])} s={ip(f, [0, 156], [1.05, 1.15])}>
        <Sala piso={1640}>
          <Destello x={820} y={760} r={36} k={1.2} />
          <Persona r={SOFI_LENTES} x={460} y={1330} s={0.85} cabeza={{ boca: f > 90 ? 'sonrisa' : 'plana', cejas: f > 90 ? 'picaro' : 'normal', ojoGuino: guino, mira: [0.5, -0.3] }} brazoI={abajoI} brazoD={abajoD} />
          {f > 90 && <g transform={`translate(${lin(f, [90, 156], [1100, 800])},${1200 - Math.sin(lin(f, [90, 156], [0, Math.PI])) * 250}) rotate(${f * 6})`}><BalonAmericano x={0} y={0} s={0.55} /></g>}
        </Sala>
      </Cam>
    </Stage>
  );
};

const P15: React.FC = () => { // Compártelo con ese amigo que maneja entrecerrando los ojos.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 40, 147], [1100, 1020, 1000])} s={ip(f, [0, 40, 147], [1.0, 1.2, 1.25])}>
        <NocheCalle destello={1.4}>
          <Persona r={GODIN} x={540} y={1440} s={0.9} cabeza={{ boca: 'dientes', cejas: 'enojo', parpado: 0.8, mira: [0, -0.5] }} brazoI={volante.I} brazoD={volante.D} />
          <Tablero y={1560} gira={Math.sin(f / 6) * 8} />
          {/* ícono de compartir */}
          <g transform={`translate(860,820) scale(${pop(f, 40)})`}>
            <circle r={80} fill="#3fb85a" {...P} />
            <circle cx={-28} cy={0} r={14} fill="#fff" /><circle cx={28} cy={-30} r={14} fill="#fff" /><circle cx={28} cy={30} r={14} fill="#fff" />
            <path d="M-28,0 L28,-30 M-28,0 L28,30" stroke="#fff" strokeWidth={8} />
          </g>
        </NocheCalle>
      </Cam>
    </Stage>
  );
};

// cortes justo antes de cada frase (alineación por energía)
const PLANOS: PlanoDef[] = [
  [0, P1], [92, P2, 'barrido'], [184, P3, 'zoom'], [247, P4, 'iris'], [348, P5, 'destello'], [455, P6, 'zoom'],
  [601, P7, 'barrido'], [752, P8, 'empuje'], [834, P9, 'barrido'], [893, P10, 'destello'], [1015, P11, 'fundido'],
  [1130, P12, 'barrido'], [1298, P13, 'iris'], [1423, P14, 'zoom'], [1582, P15, 'destello'],
];
const CLAVES = ['estrellas', 'celular', 'astigmatismo', 'fútbol', 'ovalada', 'dos', 'borrosa', 'entrecierras', 'cabeza', 'halos', 'oscuras', 'heredes', 'lentes', 'deporte', 'amigo'];

export const Componente: React.FC = () => (
  <Realce>
    <Caricatura>
      <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />
    </Caricatura>
  </Realce>
);
