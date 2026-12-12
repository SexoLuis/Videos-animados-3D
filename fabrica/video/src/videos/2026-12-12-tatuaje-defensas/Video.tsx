/**
 * Tus defensas se comen tu tatuaje… y por eso nunca se borra (2026-12-12, idea del usuario, guion aprobado) — 44,5 s + remate
 * Protagonista: Leo (con un tatuaje en el antebrazo). Secundaria: la Dra. Lupe.
 * Estudio: Baranska y col., J Exp Med 2018 (en ratones): ciclo «capturar, soltar, recapturar» de la tinta por macrófagos.
 * La tinta también llega a los ganglios (PNAS 2025); lo de las vacunas se dejó fuera por preliminar.
 * v2 (pedido del usuario): los planos dentro del cuerpo son láminas científicas realistas (lib/Histologia.tsx):
 * corte de piel H&E, macrófagos con seudópodos y fagosomas, apoptosis, monocito que sale del capilar, ganglio en corte y pulso láser.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, Video, PlanoDef } from '../../lib/base';
import { Persona, REPARTO, Realce } from '../../lib/Reparto';
import type { Rasgos } from '../../lib/Reparto';
import { Sala } from '../../lib/Invierno';
import { Laboratorio, Microscopio } from '../../lib/Lugares';
import { Caricatura, Impacto, Rejilla, Acabado, FigCap, Callout, ReglaCapas, CortePiel, TintaR, PolvoTinta, MacrofagoR, AgujaR, VasoLinfatico, GanglioR, PulsoLaser, FONDO_LAMINA } from '../../lib/Histologia';
import tiempos from './tiempos.json';

export const TOTAL = 1389;
const LEO: Rasgos = { ...REPARTO.leo, ropa: 'playera', color: '#2fb5a6', colorS: '#21948a', manga: 'corta', extras: [] };
const LUPE = REPARTO.doctora;
const abajoI = { e: [-230, 200] as [number, number], m: [-200, 380] as [number, number] };
const abajoD = { e: [230, 200] as [number, number], m: [200, 380] as [number, number] };
const BRAZO = { e: [230, 60] as [number, number], m: [150, -100] as [number, number], mano: 'puño' as const };

/** Tatuaje (estrella con corazón) sobre el antebrazo de una Persona */
const TatuajeBrazo: React.FC<{ x: number; y: number; s: number; e: [number, number]; m: [number, number]; o?: number; brillo?: number }> = ({ x, y, s, e, m, o = 1, brillo = 0 }) => {
  const f = useCurrentFrame();
  const px = e[0] * 0.5 + m[0] * 0.5, py = e[1] * 0.5 + m[1] * 0.5;
  const ang = (Math.atan2(m[1] - e[1], m[0] - e[0]) * 180) / Math.PI;
  return (
    <g transform={`translate(${x},${y}) scale(${s}) translate(${px},${py}) rotate(${ang + 90})`} opacity={o}>
      {brillo > 0 && <circle r={50} fill="#fff6a0" opacity={0.35 * brillo * (0.6 + 0.4 * Math.sin(f / 4))} />}
      <path d="M0,-22 L6,-7 L22,-7 L9,3 L14,19 L0,9 L-14,19 L-9,3 L-22,-7 L-6,-7 Z" fill="none" stroke="#2a3a8a" strokeWidth={4} strokeLinejoin="round" />
      <path d="M0,4 C-6,-2 -4,-8 0,-5 C4,-8 6,-2 0,4 Z" fill="#c0304a" />
    </g>
  );
};

/** Lámina: fondo de cuadrícula fijo + cámara + acabado + pie de figura */
const Lamina: React.FC<{ cx: number; cy: number; s: number; fig: number; t: string; dy?: number; children: React.ReactNode }> = ({ cx, cy, s, fig, t, dy = 140, children }) => (
  <Stage colores={FONDO_LAMINA} bokeh={false}>
    <Rejilla />
    <Cam cx={cx} cy={cy} s={s}><g transform={`translate(0,${dy})`}>{children}</g></Cam>
    <Acabado />
  </Stage>
);

// posiciones fijas de tinta en la dermis (corte con epidermis en y0=520)
const Y0 = 520;
const DEP: [number, number][] = [[300, 900], [470, 980], [640, 890], [380, 1120], [720, 1080], [560, 1210], [250, 1260], [820, 1240]];

// =============== planos ===============
const P1: React.FC = () => { // Tus defensas se comen tu tatuaje todos los días.
  const f = useCurrentFrame();
  if (f < 38) return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={ip(f, [0, 38], [640, 680])} cy={ip(f, [0, 38], [1150, 1260])} s={ip(f, [0, 38], [1.3, 2.4])}>
        <Sala piso={1600}>
          <Persona r={LEO} x={540} y={1300} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'picaro', mira: [1, 0.3] }} brazoI={abajoI} brazoD={BRAZO} />
          <TatuajeBrazo x={540} y={1300} s={0.85} e={BRAZO.e} m={BRAZO.m} brillo={1} />
        </Sala>
      </Cam>
    </Stage>
  );
  const t = f - 38;
  return (
    <Lamina cx={540} cy={ip(t, [0, 58], [1000, 1060])} s={ip(t, [0, 58], [1.25, 1.12])} fig={1} t="Corte de piel tatuada">
      <CortePiel y0={Y0} y1={1700} vaso={[880, 1450]} />
      <MacrofagoR x={420} y={1000} s={1.15 * pop(t, 0)} seed={1} tinta={0.9} />
      <MacrofagoR x={720} y={1160} s={1.0 * pop(t, 6)} seed={4} tinta={0.7} />
      <TintaR x={260} y={1240} s={1.1} seed={3} />
      <Callout x={450} y={1000} tx={560} ty={800} t="Macrófago con tinta" o={pop(t, 12)} />
    </Lamina>
  );
};

const P2: React.FC = () => { // Pero lo raro es que justo por eso nunca se borra.
  const f = useCurrentFrame();
  const brazo = { e: [230, 40] as [number, number], m: [60, -60] as [number, number], mano: 'puño' as const };
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={ip(f, [0, 106], [560, 600])} cy={ip(f, [0, 106], [1080, 1040])} s={ip(f, [0, 106], [1.15, 1.3])}>
        <Sala piso={1600}>
          <Persona r={LEO} x={540} y={1300} s={0.85} cabeza={{ boca: 'o', cejas: 'arriba', mira: [0.6, 0.8] }} brazoI={abajoI} brazoD={brazo} />
          <TatuajeBrazo x={540} y={1300} s={0.85} e={brazo.e} m={brazo.m} brillo={1} />
          {f > 40 && <text x={820} y={940} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={130 * pop(f, 40)} fill="#ffd23f" stroke="#1a1218" strokeWidth={6}>?</text>}
        </Sala>
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // Cuando te tatúan, tu cuerpo trata la tinta como un invasor.
  const f = useCurrentFrame();
  const prof = 300 + Math.abs(Math.sin(f / 2.2)) * 260;
  return (
    <Lamina cx={540} cy={ip(f, [0, 115], [980, 1040])} s={ip(f, [0, 115], [1.05, 1.15])} fig={2} t="La aguja deposita la tinta en la dermis">
      <CortePiel y0={Y0} y1={1700} vaso={[860, 1420]} inflama={ip(f, [55, 95], [0, 1])} />
      {DEP.slice(0, 6).map(([x, y], i) => {
        const t = lin(f, [6 + i * 9, 30 + i * 9], [0, 1]);
        return t > 0 ? <g key={i}><TintaR x={x} y={Y0 + 300 + (y - Y0 - 300) * t} s={pop(f, 6 + i * 9, 7, 180)} seed={i} /><Impacto x={x} y={y} t={(f - 30 - i * 9) / 14} r={50} /></g> : null;
      })}
      <AgujaR x={480} y={Y0 - 300} prof={prof} />
      <ReglaCapas x={70} capas={[[Y0, Y0 + 200, 'Epidermis'], [Y0 + 200, 1560, 'Dermis']]} o={pop(f, 10)} />
      <Callout x={640} y={890} tx={760} ty={720} t="Tinta" o={pop(f, 40)} />
      <Callout x={860} y={1420} tx={700} ty={1560} t="Inflamación" o={pop(f, 70)} />
    </Lamina>
  );
};

const P4: React.FC = () => { // Unas células llamadas macrófagos corren a tragársela… pero las partículas son tan grandes que no las pueden digerir.
  const f = useCurrentFrame();
  const come = lin(f, [40, 110], [0, 1]);
  const z = ip(f, [120, 150], [0, 1]);
  return (
    <Lamina cx={ip(f, [0, 120, 150], [540, 540, 430])} cy={ip(f, [0, 120, 150], [1080, 1080, 1010])} s={ip(f, [0, 120, 150, 211], [1.05, 1.05, 2.0, 2.1])} fig={3} t="Los macrófagos engullen la tinta, pero no la digieren">
      <CortePiel y0={Y0} y1={1700} vaso={[860, 1440]} />
      {/* tinta suelta que va desapareciendo dentro de las células */}
      {DEP.slice(0, 5).map(([x, y], i) => <TintaR key={i} x={x} y={y} seed={i} s={1 - lin(f, [40 + i * 12, 60 + i * 12], [0, 1]) * 0.6} o={1 - lin(f, [40 + i * 12, 60 + i * 12], [0, 1])} />)}
      {DEP.slice(0, 5).map(([x, y], i) => <Impacto key={'i' + i} x={x} y={y} t={(f - 58 - i * 12) / 14} r={60} />)}
      <MacrofagoR x={lin(f, [0, 60], [150, 430])} y={980} s={1.1} seed={2} tinta={come} pseudo={[10, f < 60 ? 0.9 : 0.3]} lis={z} />
      <MacrofagoR x={lin(f, [0, 60], [980, 690])} y={1130} s={1.0} seed={7} tinta={come * 0.8} pseudo={[190, f < 60 ? 0.9 : 0.3]} />
      <Callout x={lin(f, [0, 60], [150, 430])} y={960} tx={lin(f, [0, 60], [150, 430]) + 110} ty={780} t="Macrófago" o={pop(f, 15) * (1 - z)} />
      <Callout x={410} y={1015} tx={470} ty={820} t="Tinta sin digerir" o={z} s={0.5} />
      <Callout x={470} y={1050} tx={420} ty={1180} t="Lisosomas" o={z} s={0.5} />
    </Lamina>
  );
};

const P5: React.FC = () => { // Un estudio en ratones descubrió que,
  const f = useCurrentFrame();
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={ip(f, [0, 62], [520, 560])} cy={1100} s={ip(f, [0, 62], [1.05, 1.15])}>
        <Laboratorio>
          <Microscopio x={200} y={1150} s={0.75} />
          {/* monitor con la imagen del microscopio */}
          <g transform="translate(500,1000)">
            <rect x={-190} y={-150} width={380} height={300} rx={16} fill="#3a3a48" stroke="#1a1218" strokeWidth={6} />
            <rect x={-170} y={-130} width={340} height={260} rx={8} fill="#111113" />
            <clipPath id="monT"><rect x={-170} y={-130} width={340} height={260} rx={8} /></clipPath>
            <g clipPath="url(#monT)"><MacrofagoR x={0} y={0} s={0.9} seed={5} tinta={0.9} /></g>
            <rect x={-20} y={150} width={40} height={90} fill="#5a5a6a" stroke="#1a1218" strokeWidth={5} />
          </g>
          <Persona r={LUPE} x={860} y={1380} s={0.74} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-1, 0] }}
            brazoI={{ e: [-220, 60], m: [-300, 0], mano: 'señala' }} brazoD={abajoD} />
        </Laboratorio>
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // cuando uno de esos macrófagos muere, suelta la tinta, y otro nuevo llega a tragársela de vuelta.
  const f = useCurrentFrame();
  const apo = lin(f, [10, 60], [0, 1]);
  const suelta = lin(f, [55, 95], [0, 1]);
  const sale = lin(f, [85, 130], [0, 1]);
  const come = lin(f, [140, 175], [0, 1]);
  const VX = 820, VY = 1430;
  const mx = VX + (520 - VX) * sale, my = VY + (1090 - VY) * sale;
  return (
    <Lamina cx={600} cy={1150} s={ip(f, [0, 181], [1.2, 1.1])} fig={4} t="Muere, libera la tinta y otro macrófago la recaptura">
      <CortePiel y0={Y0 - 160} y1={1740} vaso={[VX, VY]} />
      {apo < 0.98 && <MacrofagoR x={500} y={1080} s={1.15} seed={3} tinta={1 - suelta} apo={apo} o={1 - lin(f, [90, 120], [0, 1])} />}
      <Impacto x={500} y={1080} t={(f - 55) / 18} r={170} c="#ffe08a" />
      {suelta > 0 && come < 1 && [0, 1, 2].map((k) => <TintaR key={k} x={500 + (k - 1) * 70 * suelta} y={1080 + (k % 2 ? 40 : -30) * suelta} s={0.9} seed={k + 3} o={1 - come} />)}
      {f > 85 && <MacrofagoR x={mx} y={my} s={0.55 + 0.6 * sale} seed={9} tinta={come} pseudo={[200, sale > 0.9 && come < 1 ? 0.9 : 0.2]} />}
      <Callout x={500} y={1060} tx={600} ty={820} t="Macrófago que muere" o={pop(f, 8) * (1 - lin(f, [70, 85], [0, 1]))} />
      <Callout x={560} y={1060} tx={640} ty={830} t="Tinta liberada" o={lin(f, [70, 85], [0, 1]) * (1 - lin(f, [110, 120], [0, 1]))} />
      <Callout x={VX} y={VY - 60} tx={640} ty={1540} s={0.85} t="Monocito sale del vaso" o={lin(f, [95, 110], [0, 1]) * (1 - lin(f, [140, 150], [0, 1]))} />
      <Callout x={560} y={1090} tx={640} ty={840} t="Nuevo macrófago" o={lin(f, [145, 160], [0, 1])} />
    </Lamina>
  );
};

const P7: React.FC = () => { // Una y otra vez, como un relevo que nunca termina.
  const f = useCurrentFrame();
  const CX = 540, CY = 1080, R = 250;
  const etapas: [number, string, number, number][] = [[-90, 'Captura', 0.9, 0], [30, 'Muerte', 0.9, 0.85], [150, 'Recaptura', 0.6, 0]];
  const activo = Math.floor(f / 36) % 3;
  return (
    <Lamina cx={540} cy={1080} s={1.0} fig={5} dy={0} t="Ciclo captura – liberación – recaptura (ratones)">
      <circle cx={CX} cy={CY} r={R} fill="none" stroke="#fff" strokeOpacity={0.25} strokeWidth={6} strokeDasharray="18 14" />
      {[0, 1, 2].map((k) => {
        const a0 = ((-90 + k * 120 + 30) * Math.PI) / 180, a1 = ((-90 + k * 120 + 90) * Math.PI) / 180;
        return <path key={k} d={`M${CX + Math.cos(a0) * R},${CY + Math.sin(a0) * R} A${R},${R} 0 0 1 ${CX + Math.cos(a1) * R},${CY + Math.sin(a1) * R}`}
          fill="none" stroke="#ffcf5a" strokeWidth={8} opacity={k === activo ? 1 : 0.35} markerEnd="" />;
      })}
      {etapas.map(([ang, t, tin, apo], k) => {
        const a = (ang * Math.PI) / 180, x = CX + Math.cos(a) * R, y = CY + Math.sin(a) * R;
        return (
          <g key={k} opacity={k === activo ? 1 : 0.55}>
            <MacrofagoR x={x} y={y} s={0.75} seed={k + 2} tinta={tin} apo={apo} />
            {k === 1 && <TintaR x={x + 70} y={y + 40} s={0.8} seed={8} />}
            <Callout x={x} y={y - 80} tx={x + (k === 2 ? -60 : 60)} ty={y - 150} t={t} s={0.9} />
          </g>
        );
      })}
    </Lamina>
  );
};

const P8: React.FC = () => { // Algo de tinta escapa a los ganglios:
  const f = useCurrentFrame();
  const ruta = 'M80,560 C260,640 300,860 420,960';
  return (
    <Lamina cx={540} cy={1060} s={ip(f, [0, 68], [1.0, 1.08])} fig={6} dy={0} t="Parte de la tinta viaja a los ganglios linfáticos">
      <VasoLinfatico d={ruta} w={90} />
      {[0, 1, 2].map((k) => {
        const t = (f / 60 + k / 3) % 1;
        const x = 80 + (420 - 80) * t + Math.sin(t * Math.PI) * 60, y = 560 + (960 - 560) * t;
        return <g key={k}>{k === 1 ? <MacrofagoR x={x} y={y} s={0.32} seed={k} tinta={1} /> : <TintaR x={x} y={y} s={0.7} seed={k} />}</g>;
      })}
      <GanglioR x={620} y={1170} s={1.15} tinta={lin(f, [0, 68], [0.35, 0.85])} />
      <Callout x={240} y={720} tx={330} ty={600} t="Vaso linfático" o={pop(f, 5)} />
      <Callout x={720} y={980} tx={760} ty={780} t="Ganglio" o={pop(f, 15)} />
    </Lamina>
  );
};

const P9: React.FC = () => { // por eso los tatuajes se destiñen.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={680} cy={1250} s={ip(f, [0, 60], [2.2, 2.4])}>
        <Sala piso={1600}>
          <Persona r={LEO} x={540} y={1300} s={0.85} cabeza={{ boca: 'triste', cejas: 'preocupado', mira: [1, 0.3] }} brazoI={abajoI} brazoD={BRAZO} />
          <TatuajeBrazo x={540} y={1300} s={0.85} e={BRAZO.e} m={BRAZO.m} o={ip(f, [5, 50], [1, 0.35])} />
        </Sala>
      </Cam>
    </Stage>
  );
};

const P10: React.FC = () => { // Y el láser no la borra: la rompe en pedacitos que tus defensas por fin pueden llevarse.
  const f = useCurrentFrame();
  const pulso = f > 22 && f < 52 ? Math.abs(Math.sin((f - 22) / 2.5)) : 0;
  const rota = lin(f, [32, 62], [0, 1]);
  const come = lin(f, [100, 150], [0, 1]);
  const [sx, sy] = shake(f, pulso > 0.5 ? 4 : 0);
  return (
    <Lamina cx={540 + sx} cy={1080 + sy} s={ip(f, [0, 168], [1.15, 1.05])} fig={7} t="El láser fragmenta la tinta en partículas diminutas">
      <CortePiel y0={Y0} y1={1720} vaso={[860, 1460]} />
      {rota <= 0 && <TintaR x={540} y={1020} s={2.2} n={10} seed={4} />}
      {rota > 0 && <PolvoTinta x={540} y={1020} t={rota * (1 - come * 0.6)} n={60} seed={4} o={1 - come * 0.8} />}
      <PulsoLaser x={540} y={1020} i={pulso} />
      <Impacto x={540} y={1020} t={(f - 32) / 20} r={200} c="#fff6a0" />
      {f > 80 && <MacrofagoR x={lin(f, [80, 168], [250, 640])} y={lin(f, [80, 168], [1180, 1240])} s={1.0} seed={6} tinta={come * 0.6} pseudo={[-20, come < 1 ? 0.7 : 0.2]} />}
      <Callout x={540} y={900} tx={720} ty={720} t="Pulso láser" o={lin(f, [22, 32], [0, 1]) * (1 - lin(f, [70, 80], [0, 1]))} />
      <Callout x={640} y={1060} tx={760} ty={760} t="Fragmentos" o={lin(f, [70, 82], [0, 1]) * (1 - lin(f, [110, 120], [0, 1]))} />
      <Callout x={lin(f, [80, 168], [250, 640])} y={1160} tx={lin(f, [80, 168], [250, 640]) + 60} ty={1440} t="Macrófago" o={lin(f, [115, 125], [0, 1])} />
    </Lamina>
  );
};

const P11: React.FC = () => { // O sea: tu tatuaje no vive en tu piel… vive dentro de tu sistema inmune.
  const f = useCurrentFrame();
  const guino = f > 80;
  const lupa = pop(f, 40);
  return (
    <Stage fondo="ciruela" bokeh={false}>
      <Cam cx={ip(f, [0, 80, 212], [560, 600, 600])} cy={ip(f, [0, 80, 212], [1100, 1020, 1000])} s={ip(f, [0, 80, 212], [1.0, 1.2, 1.25])}>
        <Sala piso={1600}>
          <Persona r={LEO} x={540} y={1300} s={0.85} cabeza={{ boca: guino ? 'sonrisa' : 'o', cejas: guino ? 'picaro' : 'arriba', ojoGuino: guino, mira: guino ? [0, 0] : [1, 0.3] }} brazoI={abajoI} brazoD={BRAZO} />
          <TatuajeBrazo x={540} y={1300} s={0.85} e={BRAZO.e} m={BRAZO.m} brillo={1} />
          {/* lupa con la vista microscópica del tatuaje */}
          {lupa > 0.01 && (
            <g opacity={lupa}>
              <line x1={700} y1={1250} x2={820} y2={1060} stroke="#fff" strokeWidth={4} strokeDasharray="10 8" />
              <circle cx={850} cy={900} r={170 * lupa} fill="#111113" stroke="#fff" strokeWidth={8} />
              <clipPath id="lupaT"><circle cx={850} cy={900} r={162 * lupa} /></clipPath>
              <g clipPath="url(#lupaT)">
                <rect x={680} y={730} width={340} height={340} fill="#e9b0c2" />
                <MacrofagoR x={850} y={900} s={1.0} seed={5} tinta={1} />
              </g>
            </g>
          )}
        </Sala>
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [96, P2, 'barrido'], [202, P3, 'zoom'], [317, P4, 'fundido'], [528, P5, 'barrido'], [590, P6, 'zoom'],
  [771, P7, 'fundido'], [881, P8, 'empuje'], [949, P9, 'zoom'], [1009, P10, 'barrido'], [1177, P11, 'destello'],
];
const CLAVES = ['tatuaje', 'borra', 'invasor', 'macrófagos', 'ratones', 'relevo', 'ganglios', 'destiñen', 'láser', 'inmune'];

// v5 (pedido del usuario): personajes con más brillo, sombra y contorno (Realce).
export const Componente: React.FC = () => (
  <Realce>
    <Caricatura>
      <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />
    </Caricatura>
  </Realce>
);
