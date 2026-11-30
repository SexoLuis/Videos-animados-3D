/**
 * «Hoy no, me duele la cabeza»… podría ser al revés (2026-11-30) — 35 s
 * Protagonistas: Doña Rosa y Don Chema. Secundaria: Dra. Lupe. Endorfinas = superhéroes con capa.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, INK, SW, mix, Video, PlanoDef } from '../../lib/base';
import { Persona, CabezaPersona, REPARTO, Rasgos } from '../../lib/Reparto';
import { Hormona, Corazon, Corazones, Cifra, CamaPareja } from '../../lib/Utileria';
import { Tapiz, Piso } from '../../lib/Escenarios';
import tiempos from './tiempos.json';

export const TOTAL = 1050;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const ROSA = REPARTO.abuela, CHEMA = REPARTO.abuelo, LUPE = REPARTO.doctora;
const ENDOR = '#ffd23f';

/** Rayitos de dolor alrededor de la cabeza */
const Dolor: React.FC<{ x: number; y: number; s?: number; o?: number; c?: string }> = ({ x, y, s = 1, o = 1, c = '#ffd23f' }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      {[[-170, -120, -30], [170, -120, 30], [0, -230, 0]].map(([dx, dy, r], i) => (
        <path key={i} transform={`translate(${dx},${dy}) rotate(${r + Math.sin(f / 2 + i) * 8})`} d="M8,-40 L-14,2 L4,2 L-8,40 L16,-6 L-2,-6 Z" fill={c} {...P} strokeWidth={4} />
      ))}
    </g>
  );
};

/** Bolsa de hielo */
const Hielo: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${r})`}>
    <ellipse rx={110} ry={56} fill="#6ec8ff" {...P} />
    <rect x={-20} y={-80} width={40} height={36} rx={8} fill="#e8453a" {...P} strokeWidth={4} />
    <path d="M-60,-10 L-40,-24 L-20,-8 M10,0 L30,-16 L50,2" fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.7} />
  </g>
);

/** Nube de tormenta enojada (la migraña) */
const Migraña: React.FC<{ x: number; y: number; s?: number; calma?: number }> = ({ x, y, s = 1, calma = 0 }) => {
  const f = useCurrentFrame();
  const c = mix('#4a4a6a', '#c8d8f0', calma);
  return (
    <g transform={`translate(${x},${y}) scale(${s * (1 - calma * 0.4)})`}>
      {[[-90, 0, 80], [0, -50, 100], [100, 0, 80], [-40, 50, 70], [60, 50, 70]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill={c} {...P} />)}
      {[[-90, 0, 74], [0, -50, 94], [100, 0, 74], [-40, 50, 64], [60, 50, 64]].map(([cx, cy, r], i) => <circle key={'i' + i} cx={cx} cy={cy} r={r} fill={c} />)}
      {calma < 0.5 ? (
        <g>
          {[-36, 36].map((ex) => <g key={ex}><ellipse cx={ex} cy={0} rx={18} ry={14} fill="#fff" {...P} strokeWidth={4} /><circle cx={ex} cy={2} r={7} fill={INK} /></g>)}
          <line x1={-56} y1={-26} x2={-16} y2={-12} stroke={INK} strokeWidth={8} strokeLinecap="round" /><line x1={56} y1={-26} x2={16} y2={-12} stroke={INK} strokeWidth={8} strokeLinecap="round" />
          <path d="M-24,44 Q0,30 24,44" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
          {[-60, 30].map((dx, i) => <path key={i} transform={`translate(${dx},${130 + (f % 10)})`} d="M8,-40 L-14,2 L4,2 L-8,40 L16,-6 L-2,-6 Z" fill="#ffd23f" {...P} strokeWidth={4} />)}
        </g>
      ) : (
        <g>
          {[-36, 36].map((ex) => <path key={ex} d={`M${ex - 16},4 Q${ex},-12 ${ex + 16},4`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />)}
          <path d="M-20,34 Q0,50 20,34" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};

/** Mini cabeza de paciente (para contar) */
const Paciente: React.FC<{ x: number; y: number; r: Rasgos; bien?: boolean; peor?: boolean; s?: number }> = ({ x, y, r, bien = false, peor = false, s = 0.28 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <CabezaPersona r={r} boca={bien ? 'sonrisa' : peor ? 'dientes' : 'ondulada'} cejas={bien ? 'normal' : 'preocupado'} rubor={peor ? 1 : 0} />
    {!bien && <Dolor x={0} y={0} s={1} c={peor ? '#ff5a3a' : '#ffd23f'} />}
    {bien && <path transform="translate(150,-160) scale(2)" d="M0,-26 C3,-8 8,-3 26,0 C8,3 3,8 0,26 C-3,8 -8,3 -26,0 C-8,-3 -3,-8 0,-26 Z" fill="#fff6a0" />}
  </g>
);

const Pareja: React.FC<{ rosa: any; chema: any; hielo?: boolean; chemaBrazoD?: any; rosaBrazoI?: any; encima?: React.ReactNode; hora?: number }> = ({ rosa, chema, hielo = true, chemaBrazoD, rosaBrazoI, encima, hora = 2 }) => (
  <CamaPareja hora={hora} cobija="#c0553f"
    personas={<>
      <Persona r={CHEMA} x={720} y={1090} s={0.8} cabeza={chema} brazoI={{ e: [-210, 220], m: [-140, 300] }} brazoD={chemaBrazoD ?? { e: [210, 220], m: [140, 300] }} />
      <Persona r={ROSA} x={360} y={1080} s={0.82} cabeza={rosa} brazoI={rosaBrazoI ?? { e: [-230, 220], m: [-150, 300] }} brazoD={{ e: [230, 220], m: [150, 300] }} />
      {hielo && <Hielo x={360} y={760} s={0.7} r={-8} />}
    </>}
    encima={encima} />
);

// =============== planos ===============
const P1: React.FC = () => { // "Hoy no, me duele la cabeza"... podría ser justo al revés.
  const f = useCurrentFrame();
  const giro = f > 78;
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={ip(f, [0, 78, 138], [460, 540, 720])} cy={ip(f, [0, 138], [950, 900])} s={ip(f, [0, 78, 138], [1.2, 1.05, 1.35])}>
        <Pareja rosa={{ boca: 'triste', cejas: 'preocupado', mira: [1, 0] }}
          chema={{ boca: giro ? 'grande' : 'triste', cejas: giro ? 'arriba' : 'preocupado', mira: giro ? [0, -1] : [-1, 0] }}
          rosaBrazoI={{ e: [-240, 60], m: [-300, -80], mano: 'abierta' }}
          chemaBrazoD={{ e: [240, 80], m: [200, -60], mano: 'puño' }}
          encima={<>
            <Dolor x={360} y={880} s={0.9} />
            {/* rosa que se marchita */}
            <g transform={`translate(880,${880}) rotate(${giro ? 0 : ip(f, [20, 60], [0, 50])})`}>
              <line x1={0} y1={0} x2={0} y2={-130} stroke="#3a8a2a" strokeWidth={10} />
              <circle cx={0} cy={-150} r={40} fill="#e8453a" {...P} />
            </g>
            {giro && (
              <g transform={`translate(720,${560}) scale(${pop(f, 80)})`}>
                <circle r={70} fill="#ffe26a" {...P} />
                <rect x={-30} y={60} width={60} height={50} rx={10} fill="#c8ccd8" {...P} strokeWidth={4} />
                {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={Math.cos(i * 0.8) * 90} y1={Math.sin(i * 0.8) * 90} x2={Math.cos(i * 0.8) * 120} y2={Math.sin(i * 0.8) * 120} stroke="#ffe26a" strokeWidth={10} strokeLinecap="round" />)}
              </g>
            )}
          </>} />
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // En un estudio con pacientes de migraña, seis de cada diez que tuvieron relaciones durante un ataque sintieron alivio.
  const f = useCurrentFrame();
  const rs = [ROSA, CHEMA, REPARTO.oficinista, REPARTO.deportista, REPARTO.pareja, ROSA, CHEMA, REPARTO.oficinista, REPARTO.deportista, REPARTO.pareja];
  const mejora = Math.floor(lin(f, [110, 180], [0, 6.99]));
  return (
    <Stage fondo="verdoso">
      <Cam cx={540} cy={1050} s={ip(f, [0, 207], [1.0, 1.05])}>
        <rect x={-300} y={-200} width={1680} height={2400} fill="#24524a" />
        <Tapiz y0={-200} y1={1500} color="#2e6a60" />
        {rs.map((r, i) => (
          <g key={i} opacity={pop(f, i * 5)}>
            <Paciente x={150 + (i % 5) * 195} y={i < 5 ? 830 : 1170} r={r} bien={i < mejora} s={0.42} />
          </g>
        ))}
        {f > 110 && <Cifra x={540} y={1560} texto={`${Math.min(6, mejora)} / 10`} s={0.75} />}
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // La sospecha: el cuerpo libera endorfinas, los analgésicos naturales del cerebro.
  const f = useCurrentFrame();
  const calma = ip(f, [80, 140], [0, 1]);
  return (
    <Stage fondo="noche">
      <Cam cx={540} cy={1050} s={ip(f, [0, 163], [1.1, 1.0])}>
        <Migraña x={540} y={900} s={1.4} calma={calma} />
        {[0, 1, 2].map((k) => {
          const t = lin(f, [20 + k * 12, 80 + k * 12], [0, 1]);
          const x = 160 + k * 380 + (540 - (160 + k * 380)) * t * 0.6;
          const y = 1550 - t * 520;
          return <Hormona key={k} x={x} y={y} s={0.55} c={ENDOR} acc="capa" ojos="feliz" boca="grande" brazos={[-120, 120]} rot={(1 - t) * (k - 1) * 20} />;
        })}
        {calma > 0.6 && <Corazones x={540} y={860} n={3} c="#ffd23f" />}
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // Algunos hombres hasta lo usaban como remedio.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={600} cy={920} s={1.3}>
        <Pareja hielo={false} rosa={{ boca: 'ondulada', cejas: 'cansado', mira: [1, -0.4] }} chema={{ boca: 'sonrisa', cejas: 'picaro', mira: [0, 0], ojoGuino: f > 30 }}
          chemaBrazoD={{ e: [240, 80], m: [200, -40], mano: 'puño' }}
          encima={
            <g transform="translate(900,820) rotate(10)">
              <rect x={-50} y={-90} width={100} height={150} rx={16} fill="#ffb04a" opacity={0.9} {...P} />
              <rect x={-40} y={-120} width={80} height={36} rx={8} fill="#fff" {...P} strokeWidth={4} />
              <Corazon x={0} y={-10} s={0.4} />
            </g>
          } />
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // Pero ojo: a uno de cada tres le empeoró el dolor.
  const f = useCurrentFrame();
  const peor = f > 35;
  const [sx, sy] = peor ? shake(f, 6, 2) : [0, 0];
  return (
    <Stage fondo="calor">
      <Cam cx={540} cy={1050} s={ip(f, [0, 110], [1.0, 1.15])}>
        {[0, 1, 2].map((i) => (
          <g key={i} transform={i === 2 ? `translate(${sx},${sy})` : undefined} opacity={pop(f, i * 6)}>
            <Paciente x={200 + i * 340} y={1020} r={[ROSA, REPARTO.oficinista, CHEMA][i]} bien={i < 2} peor={i === 2 && peor} s={0.58} />
          </g>
        ))}
        {peor && <Cifra x={540} y={1450} texto="1 / 3" s={0.75 * pop(f, 36)} />}
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // Y si tus dolores son fuertes o nuevos, consulta al médico.
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso">
      <Cam cx={540} cy={ip(f, [0, 105], [1080, 1030])} s={ip(f, [0, 105], [0.95, 1.08])}>
        <rect x={-300} y={-200} width={1680} height={1700} fill="#2a5a5a" />
        <Tapiz y0={-200} y1={1450} color="#3a7070" />
        <Piso y={1500} color="#1f3a3a" />
        <Persona r={LUPE} x={320} y={1150} s={0.9} cabeza={{ boca: 'sonrisa', cejas: 'normal', mira: [1, 0] }}
          brazoD={{ e: [220, 80], m: [340, 20], mano: 'abierta' }} />
        <Persona r={CHEMA} x={800} y={1220} s={0.8} cabeza={{ boca: 'o', cejas: 'preocupado', mira: [-1, 0] }} />
        <rect x={560} y={1450} width={520} height={240} rx={40} fill="#6ac0b0" {...P} />
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // Así que no es receta... pero esa excusa ya no suena tan convincente. (+ remate)
  const f = useCurrentFrame();
  // 0-70 Rosa piensa · 70-120 se quita el hielo · 120-170 Chema ilusionado · 170+ se apaga la luz y quedan los ojos
  const quita = ip(f, [70, 100], [0, 1]);
  const oscuro = lin(f, [175, 185], [0, 1]);
  const ph = (f % 40) < 4;
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={ip(f, [0, 70, 170], [400, 400, 540])} cy={ip(f, [0, 170], [900, 950])} s={ip(f, [0, 70, 170], [1.35, 1.35, 1.1])}>
        <Pareja hielo={false}
          rosa={{ boca: quita > 0.5 ? 'sonrisa' : 'plana', cejas: quita > 0.5 ? 'picaro' : 'preocupado', mira: f < 70 ? [0.5, -1] : [1, 0] }}
          chema={{ boca: f > 120 ? 'grande' : 'plana', cejas: f > 120 ? 'arriba' : 'normal', mira: [-1, 0] }}
          rosaBrazoI={{ e: [-200, 60], m: [-60 - quita * 200, -170 + quita * 60], mano: 'abierta' }}
          encima={<>
            <Hielo x={360 - quita * 380} y={760 + quita * 120} s={0.7} r={-8 - quita * 60} />
            {f < 70 && <Dolor x={360} y={880} s={0.9} o={0.6} />}
            {f > 120 && f < 180 && <Corazones x={720} y={760} n={4} />}
          </>} />
      </Cam>
      {/* se apaga la luz: solo quedan los ojos */}
      <rect x={0} y={0} width={1080} height={1920} fill="#05030a" opacity={oscuro * 0.96} />
      {oscuro > 0.9 && [[400, 880], [700, 900]].map(([x, y], i) => (
        <g key={i}>
          {[-28, 28].map((dx) => <ellipse key={dx} cx={x + dx} cy={y} rx={18} ry={ph && i === 1 ? 2 : 22} fill="#fff" />)}
          {[-28, 28].map((dx) => <circle key={'p' + dx} cx={x + dx + (i ? -6 : 6)} cy={y + 2} r={8} fill={INK} opacity={ph && i === 1 ? 0 : 1} />)}
        </g>
      ))}
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [138, P2, 'barrido'], [345, P3, 'zoom'], [508, P4, 'destello'], [585, P5, 'empuje'], [695, P6, 'iris'], [800, P7, 'barrido'],
];
const CLAVES = ['cabeza', 'revés', 'migraña', 'diez', 'alivio', 'endorfinas', 'remedio', 'tres', 'médico', 'receta', 'convincente'];

export const Componente: React.FC = () => <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />;
