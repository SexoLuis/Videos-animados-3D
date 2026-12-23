/**
 * ¿Por qué la cebolla te hace llorar? (2026-12-23, tarea diaria, de temporada: cena de Nochebuena). Protagonista: Toño. Con Kevin, Doña Chela, Don Beto y la Dra. Lupe.
 * Ciencia: enzima y precursor en compartimentos separados → syn-propanetial-S-óxido → nervios de la córnea → lágrimas reflejas; gotitas a presión (Cornell, PNAS 2025). Ver fuentes.md.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, rnd, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Persona, REPARTO, Realce, Rasgos, pose, susto, rebote } from '../../lib/Reparto';
import { Posada, Sala, NocheNevada, Pino } from '../../lib/Invierno';
import { Comedor, SalaControl, Ventana } from '../../lib/Escenarios';
import { Lab3D, Aula } from '../../lib/Escenas2';
import { Cocina, Laboratorio } from '../../lib/Lugares';
import { BurbujaSueno, Corazon, Cifra } from '../../lib/Utileria';
import { Ojitos, Boquita, Cerebro } from '../../lib/Cuerpo';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { Tache, Palomita } from '../../lib/Cancer';
import { LaminaDoc, camViaje } from '../../lib/Anatomia';
import { Tubo, Gotita, Flechota } from '../../lib/Piezas';
import { OjoCorte } from '../../lib/Vista';
import { DefsC, CebollaX, CebollaMitad, Cuchillo, Tabla, Ingrediente, CelulasCebolla, GasMalo, CorneaCapas, OjoMacro, Lagrimones, Refri } from '../../lib/Cebolla';
import tiempos from './tiempos.json';

export const TOTAL = 1540;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const L = (t: number) => t;
const TONO: Rasgos = { ...REPARTO.tono, ropa: 'mandil', color: '#3f7fe0', colorS: '#2a5ab8', color2: '#fff4e0', manga: 'corta' };
const GALA: Rasgos = { ...REPARTO.tono, ropa: 'navideno', color: '#c8303f', colorS: '#981a2c', color2: '#fff4e0', manga: 'larga' };

const Pica: React.FC<{ f: number; vel?: number; filo?: boolean; r?: Rasgos; x?: number; llora?: number; cabeza: any }> = ({ f, vel = 0.5, filo = true, r = TONO, x = 540, llora = 0, cabeza }) => {
  const k = Math.abs(Math.sin(f * vel));
  return (
    <g><DefsC /><Cocina barraY={1420}><Persona r={r} x={x} y={1080} s={1.02} cabeza={cabeza} brazoI={{ e: [-260, 200], m: [-130, 300], mano: 'puño' }} brazoD={{ e: [270, 160], m: [200, 210 - k * 60], mano: 'puño' }} /></Cocina>
      {llora > 0 && <Lagrimones x={x} y={1080} s={1.02} k={llora} />}<Tabla x={540} y={1426} w={820} /><CebollaMitad x={390} y={1330} s={0.56} r={-6} />{[0, 1, 2, 3].map((i) => <path key={i} d="M0,-60 Q46,-30 34,50" transform={`translate(${590 + i * 52},1380)`} stroke={INK} strokeWidth={26} fill="none" strokeLinecap="round" />)}{[0, 1, 2, 3].map((i) => <path key={i} d="M0,-60 Q46,-30 34,50" transform={`translate(${590 + i * 52},1380)`} stroke={i % 2 ? '#f4d8f8' : '#d89ae0'} strokeWidth={14} fill="none" strokeLinecap="round" />)}
      <Cuchillo x={650} y={1300 - k * 80} s={0.74} r={-8 + k * 10} filo={filo} /></g>
  );
};
const P1: React.FC = () => { // ¿Por qué la cebolla te hace llorar?
  const f = useCurrentFrame();
  if (f < 38) {
    const c = camViaje(f, [[0, 540, 1010, 1.1], [22, 540, 960, 1.25], [38, 596, 850, 9]]);
    return <Stage bokeh={false}><Cam {...c}><Pica f={f} llora={1} cabeza={{ boca: 'triste', cejas: 'preocupado', rubor: 1, parpadea: false }} /></Cam><rect width={1080} height={1920} fill="#6ec8ff" opacity={lin(f, [31, 38], [0, 1])} /></Stage>;
  }
  const g = f - 38;
  return <Stage bokeh={false}><Cam cx={540} cy={1080} s={ip(g, [0, 16], [1.8, 1.02])}><OjoMacro irrita={1} lagrima={0.8} /></Cam><Impacto x={540} y={1080} t={g / 14} r={420} /><rect width={1080} height={1920} fill="#6ec8ff" opacity={lin(g, [0, 6], [1, 0])} /></Stage>;
};
const P2: React.FC = () => { // Porque cuando la cortas,
  const f = useCurrentFrame();
  const c = ip(f, [6, 18], [0, 1], (t) => t * t);
  return <Stage colores={['#3a8a7a', '#06201c']} bokeh={false}><DefsC /><Cam cx={540} cy={1080} s={ip(f, [0, 20, 40], [1, 1.12, 1.2])}><Tabla x={540} y={1440} w={1000} />
    {c < 0.6 ? <CebollaX x={540} y={1200} s={1.25} ojos="susto" boca="o" mira={[0, -1]} /> : <g><CebollaMitad x={540 - (c - 0.6) * 480} y={1220} s={1.2} r={-(c - 0.6) * 24} /><CebollaMitad x={540 + (c - 0.6) * 480} y={1220} s={1.2} r={(c - 0.6) * 24} ojos="enojo" boca="plana" /></g>}
    <Cuchillo x={600} y={640 + c * 700} s={1.15} r={-4} brillo={f < 8 ? 1 : 0} /></Cam>{f > 17 && <Impacto x={540} y={1380} t={(f - 17) / 14} r={420} c="#fff6a0" />}</Stage>;
};
const P3: React.FC = () => { // se defiende con gas.
  const f = useCurrentFrame();
  return <Stage colores={['#6a8a2a', '#141c04']} bokeh={false}><DefsC /><Cam cx={540} cy={1060} s={ip(f, [0, 54], [1.02, 1.14])}><Tabla x={540} y={1500} w={1000} /><CebollaX x={540} y={1290} s={1.15} casco ojos="enojo" boca="grande" r={Math.sin(f / 2) * 2} />{[[230, 900, 0], [560, 760, 1], [860, 920, 2]].map(([x, y, k]) => { const p = pop(f, 10 + k * 6); return <GasMalo key={k} x={540 + (x - 540) * p} y={1180 + (y - 1180) * p} s={0.95 * p} seed={k} />; })}</Cam></Stage>;
};
const P4: React.FC = () => { // La cebolla guarda sus ingredientes
  const f = useCurrentFrame();
  if (f < 24) return <Stage colores={['#7a3a9a', '#16061e']} bokeh={false}><DefsC /><Cam {...camViaje(f, [[0, 540, 1060, 1.05], [10, 540, 1080, 1.3], [24, 600, 1160, 8]])}><CebollaMitad x={540} y={1100} s={1.7} ojos="feliz" boca="sonrisa" /></Cam><rect width={1080} height={1920} fill="#f0dcf4" opacity={lin(f, [18, 24], [0, 1])} /></Stage>;
  const g = f - 24;
  return <Stage bokeh={false}><Cam cx={540} cy={980} s={ip(g, [0, 26], [2, 1])}><CelulasCebolla /></Cam><rect width={1080} height={1920} fill="#f0dcf4" opacity={lin(g, [0, 6], [1, 0])} /></Stage>;
};
const P5: React.FC = () => { // en cuartos separados.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={ip(f, [0, 44], [540, 550])} cy={ip(f, [0, 44], [980, 1220])} s={ip(f, [0, 20], [1.05, 1.5])}><CelulasCebolla /></Cam><Callout x={205} y={985} tx={350} ty={600} t="Azufre" s={1.5} o={lin(f, [8, 16], [0, 1])} /><Callout x={560} y={950} tx={530} ty={1560} t="Enzima" s={1.5} o={lin(f, [16, 24], [0, 1])} /></Stage>;
};
const P6: React.FC = () => { // Tu cuchillo rompe las paredes,
  const f = useCurrentFrame();
  const k = ip(f, [8, 26], [0, 1], L);
  return <Stage bokeh={false}><Cam cx={540} cy={1040} s={ip(f, [0, 26, 60], [1, 1.12, 1.2])} r={f > 12 && f < 30 ? Math.sin(f * 2) * 1.2 : 0}><CelulasCebolla rompe={lin(f, [16, 34], [0, 1])} ojos={f > 14 ? 'susto' : 'normal'} /><g transform={`translate(540,${-250 + k * 900}) rotate(-90) scale(1.6)`}><Cuchillo x={0} y={0} /></g></Cam>{f > 20 && <Impacto x={540} y={1200} t={(f - 20) / 16} r={460} c="#fff6a0" />}</Stage>;
};
const P7: React.FC = () => { // todo se mezcla
  const f = useCurrentFrame();
  return <LaminaDoc tono="noche"><DefsC />{Array.from({ length: 10 }).map((_, i) => { const a = i / 10 * Math.PI * 2 + f / 6, r = 330 - Math.min(f, 24) * 7; return <Ingrediente key={i} x={540 + Math.cos(a) * r} y={1060 + Math.sin(a) * r * 1.1} s={1.35} t={i % 2 ? 'a' : 'b'} ojos="susto" />; })}{[0, 1].map((k) => <path key={k} d="M0,-430 A430,430 0 0 1 430,0" transform={`translate(540,1060) rotate(${k * 180 + f * 9})`} stroke="#fff" strokeWidth={16} fill="none" strokeLinecap="round" opacity={0.6} />)}</LaminaDoc>;
};
const P8: React.FC = () => { // y nace un gas irritante
  const f = useCurrentFrame();
  return <LaminaDoc tono="petroleo"><DefsC /><g transform={`translate(0,${ip(f, [0, 14], [60, 0])})`}><Ingrediente x={190} y={700} s={1.15} t="a" /><text x={305} y={735} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={110} fill="#fff" stroke={INK} strokeWidth={16} paintOrder="stroke">+</text><Ingrediente x={420} y={700} s={1.15} t="b" /></g><Flechota x={640} y={760} r={-50} s={0.9 * pop(f, 6)} /><Impacto x={540} y={1130} t={f / 20} r={480} c="#f4ff9a" /><GasMalo x={540} y={1130} s={1.7 * pop(f, 8, 8)} /><Callout x={440} y={1420} tx={470} ty={1600} t="Propanetial S-óxido" s={1.2} o={lin(f, [16, 24], [0, 1])} /></LaminaDoc>;
};
const P9: React.FC = () => { // que flota hasta tus ojos.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={ip(f, [0, 48], [1130, 960])} s={ip(f, [0, 48], [1.08, 1.45])}><Pica f={0} cabeza={{ boca: 'o', cejas: 'preocupado', mira: [0, 1], parpadea: false }} />{[0, 1, 2].map((k) => { const p = lin(f, [k * 7, 34 + k * 7], [0, 1]); return <GasMalo key={k} x={400 + (k - 1) * 90 + p * [60, 150, 230][k] + Math.sin(p * 6.28 + k * 3.14) * 40 * (1 - p) - (k === 0 ? p * 100 : 0)} y={1300 - p * [400, 190, 400][k]} s={0.4} seed={k} o={p > 0 ? 0.95 : 0} />; })}</Cam></Stage>;
};
const P10: React.FC = () => { // Ahí toca la córnea,
  const f = useCurrentFrame();
  return <Stage colores={['#e0903a', '#2a1004']} bokeh={false}><DefsC /><Cam cx={ip(f, [0, 34], [560, 470])} cy={1040} s={ip(f, [0, 34], [1, 1.25])}><OjoCorte a={1} foco={830} rayos={0} piel={TONO.piel} />{[-90, 60].map((dy, k) => <GasMalo key={dy} x={ip(f, [0, 20], [-120, 170 - k * 20])} y={1050 + dy * 1.5} s={0.5} seed={k} />)}</Cam>{f > 16 && <Impacto x={350} y={1050} t={(f - 16) / 14} r={260} />}<Callout x={330} y={980} tx={420} ty={600} t="Córnea" s={1.6} o={lin(f, [6, 12], [0, 1])} /></Stage>;
};
const P11: React.FC = () => { // que está llena de nervios.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={ip(f, [0, 30], [960, 1080])} s={ip(f, [0, 24], [1.7, 1.02])}><CorneaCapas /></Cam><Callout x={310} y={960} tx={330} ty={620} t="Terminaciones nerviosas" s={1.15} o={lin(f, [8, 16], [0, 1])} /><Callout x={860} y={1300} tx={760} ty={1580} t="Estroma" s={1.3} o={lin(f, [16, 24], [0, 1])} /></Stage>;
};
const P12: React.FC = () => { // Ellos gritan: ¡nos atacan!
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1010} s={ip(f, [0, 22, 30], [1.05, 1.12, 1.35])} r={f > 22 ? Math.sin(f * 0.8) * 0.6 : 0}><CorneaCapas alarma={lin(f, [2, 12], [0.4, 1])} />{[0, 1, 2].map((k) => <GasMalo key={k} x={230 + k * 310} y={ip(f, [0, 26], [380, 660 + (k % 2) * 30])} s={0.62} seed={k * 2} />)}</Cam><rect width={1080} height={1920} fill="#ff2a2a" opacity={0.13 + 0.12 * Math.sin(f / 2.4)} /></Stage>;
};
const P13: React.FC = () => { // Y tu cerebro abre la llave:
  const f = useCurrentFrame();
  const g = ip(f, [16, 40], [0, 300], L);
  return <Stage bokeh={false}><Cam cx={540} cy={1040} s={ip(f, [0, 54], [1, 1.14])}><SalaControl modo={0} />
    <g transform={`translate(${330 + Math.sin(f / 2) * 5},1130) scale(1.35)`}><Cerebro ojos="enojo" boca="grande" audifonos patas={1} mira={[1, 0]} /></g>
    <Tubo d="M790,460 L790,1250 Q790,1330 870,1330 L940,1330 L940,1420" w={96} c="#8aa0b8" borde={18} /><g transform={`translate(790,1010) rotate(${g})`}><circle r={150} fill="none" stroke={INK} strokeWidth={58} /><circle r={150} fill="none" stroke="#e8303f" strokeWidth={38} />{[0, 60, 120].map((a) => <g key={a} transform={`rotate(${a})`}><rect x={-150} y={-17} width={300} height={34} fill="#e8303f" {...P} /></g>)}<circle r={40} fill="#ffd23f" {...P} /></g>
    <Tubo d="M560,1210 Q610,1130 660,1050" w={26} c="#f59ac0" />
    {f > 30 && [0, 1, 2, 3].map((k) => { const p = ((f * 2 + k * 9) % 36) / 36; return <Gotita key={k} x={940 + (k % 2 ? 20 : -20)} y={1470 + p * 420} s={0.6} c="#6ec8ff" cara={false} />; })}</Cam></Stage>;
};
const P14: React.FC = () => { // lágrimas para lavar el ojo.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1050} s={ip(f, [0, 50], [0.98, 1.06])}><OjoMacro irrita={ip(f, [16, 46], [1, 0.2])} lagrima={lin(f, [4, 26], [0, 1])} glandula={1} />{f < 40 && <GasMalo x={ip(f, [14, 40], [300, -260], L)} y={ip(f, [14, 40], [1060, 1600], L)} s={0.6} ojos="susto" boca="o" />}</Cam><Callout x={760} y={690} tx={620} ty={560} t="Glándula lagrimal" s={1.15} o={lin(f, [4, 12], [0, 1])} /></Stage>;
};
const P15: React.FC = () => { // No es tristeza,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1010} s={1.08}><Sala><Persona r={REPARTO.tono} x={430} y={1130} s={1} inclina={-6} cabeza={{ boca: 'triste', cejas: 'preocupado', mira: [0.7, 0] }} brazoD={{ e: [260, 200], m: [40, 160], mano: 'puño' }} /><Lagrimones x={430} y={1130} s={1} /><g transform={`translate(850,980) scale(${1 + Math.sin(f / 4) * 0.04})`}><Corazon x={0} y={0} s={2.4} /><path d="M0,-90 L-26,-30 L22,10 L-18,60 L4,110" stroke={INK} strokeWidth={14} fill="none" strokeLinejoin="round" /></g></Sala></Cam><Tache x={950} y={1140} s={1.9 * pop(f, 12)} /></Stage>;
};
const P16: React.FC = () => { // es una manguera de emergencia.
  const f = useCurrentFrame();
  const on = lin(f, [10, 16], [0, 1]);
  return (
    <Stage bokeh={false}><Cam cx={540} cy={1040} s={ip(f, [0, 54], [1, 1.12])}><NocheNevada muneco={false} farol={false} suelo={1480}><DefsC />
      <circle cx={760} cy={920} r={250} fill="#fff" {...P} strokeWidth={10} /><circle cx={720} cy={940} r={128} fill="#8a5028" {...P} strokeWidth={8} /><circle cx={712} cy={945} r={62} fill="#120a0c" /><circle cx={676} cy={900} r={30} fill="#fff" />{[0, 1, 2, 3].map((k) => <path key={k} d={`M${900 + k * 22},${800 + k * 70} q-40,10 -70,-6 t-50,14`} stroke="#e8303a" strokeWidth={6} fill="none" opacity={1 - 0.6 * on} />)}
      <GasMalo x={ip(f, [14, 44], [560, 1200], L)} y={ip(f, [14, 44], [760, 560], L)} s={0.55} ojos="susto" boca="o" />
      {on > 0 && <g><path d={`M450,1160 Q540,960 ${450 + on * 260},940`} stroke={INK} strokeWidth={78} fill="none" strokeLinecap="round" /><path d={`M450,1160 Q540,960 ${450 + on * 260},940`} stroke="#6ec8ff" strokeWidth={60} fill="none" strokeLinecap="round" /><path d={`M450,1160 Q540,960 ${450 + on * 260},940`} stroke="#fff" strokeWidth={14} fill="none" strokeDasharray="40 34" strokeDashoffset={-f * 16} strokeLinecap="round" />{Array.from({ length: 9 }).map((_, i) => { const p = ((f + i * 4) % 18) / 18, a = i / 9 * Math.PI * 2; return <circle key={i} cx={700 + Math.cos(a) * p * 220} cy={940 + Math.sin(a) * p * 200} r={18 * (1 - p) + 5} fill="#bfeaff" stroke={INK} strokeWidth={4} />; })}</g>}
      <Tubo d="M430,1200 Q340,1500 120,1480 T-100,1560" w={50} c="#e8303f" /><g transform="translate(446,1172) rotate(-58)"><rect x={-70} y={-30} width={130} height={60} rx={12} fill="#ffd23f" {...P} /><path d="M56,-24 L110,-40 L110,40 L56,24 Z" fill="#c8ccd8" {...P} /></g>
      <Gotita x={250} y={1250 + Math.sin(f) * 4} s={2.3} c="#6ec8ff" ojos="enojo" boca="grande" /><g transform="translate(250,1090)"><path d="M-104,30 Q-100,-96 0,-104 Q100,-96 104,30 Z" fill="#e8303f" {...P} strokeWidth={8} /><path d="M-150,40 Q0,-14 150,40 L140,58 Q0,14 -140,58 Z" fill="#b81a2a" {...P} strokeWidth={8} /><path d="M0,-84 L34,-30 L0,10 L-34,-30 Z" fill="#ffd23f" {...P} /></g><Tubo d="M350,1290 Q420,1280 440,1200" w={30} c="#6ec8ff" /></NocheNevada></Cam></Stage>
  );
};
const P17: React.FC = () => { // Y hay más:
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={960} s={ip(f, [0, 10, 28], [1, 1.2, 1.25])}><Aula><Persona r={REPARTO.doctora} x={540} y={1130} s={1.05} mov={susto(f, 2)} cabeza={{ boca: 'grande', cejas: 'picaro' }} brazoD={{ e: [270, 130], m: [270, -90], mano: 'señala' }} /></Aula></Cam></Stage>;
};
const Camarota: React.FC<{ x: number; y: number; s: number; esp?: boolean }> = ({ x, y, s, esp }) => { const f = useCurrentFrame(); return <g transform={`translate(${x},${y}) scale(${esp ? -s : s},${s})`}><path d="M-20,90 L-110,440 M10,90 L10,450 M40,90 L130,440" stroke={INK} strokeWidth={26} strokeLinecap="round" /><rect x={-150} y={-90} width={260} height={190} rx={24} fill="#3a3a4a" {...P} strokeWidth={8} /><rect x={104} y={-50} width={90} height={110} rx={10} fill="#5a5a70" {...P} strokeWidth={7} /><ellipse cx={196} cy={5} rx={22} ry={62} fill="#8af0ff" {...P} strokeWidth={6} />{[-90, 30].map((a) => <g key={a} transform={`translate(${a},-140) rotate(${f * 14})`}><circle r={56} fill="#5a5a70" {...P} strokeWidth={7} />{[0, 120, 240].map((q) => <circle key={q} cx={30} r={11} transform={`rotate(${q})`} fill={INK} />)}</g>)}<circle cx={-110} cy={-50} r={14} fill={f % 16 < 8 ? '#ff3a3a' : '#5a1a1a'} /><Ojitos x={-30} y={10} sep={34} r={22} tipo="feliz" piel="#3a3a4a" /></g>; };
const P18: React.FC = () => { // en un estudio la grabaron
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1040} s={ip(f, [0, 38], [1.02, 1.12])}><Lab3D><DefsC /><path d="M400,300 L680,300 L820,1420 L260,1420 Z" fill="#fff6c0" opacity={0.2} /><rect x={280} y={1380} width={520} height={180} rx={14} fill="#e8303f" {...P} strokeWidth={9} />{Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M${330 + i * 72},1395 L${330 + i * 72},1545`} stroke="#b81a2a" strokeWidth={8} />)}<CebollaX x={540} y={1190} s={1.05} ojos="feliz" boca="grande" r={Math.sin(f / 4) * 5} /><path d="M-60,0 L0,-30 L60,0 L60,50 L0,24 L-60,50 Z" transform="translate(540,1350) scale(1.2)" fill="#ff5aa0" {...P} /><Camarota x={110} y={1110} s={0.72} /></Lab3D></Cam></Stage>;
};
const P18b: React.FC = () => { // con cámaras ultrarrápidas.
  const f = useCurrentFrame();
  return <LaminaDoc tono="noche"><DefsC /><g transform={`translate(${-(f * 7) % 480},0)`}>{[720, 1080, 1440].map((y, r) => <g key={y}><rect x={-60} y={y - 170} width={1800} height={330} fill="#120c1c" stroke={INK} strokeWidth={8} />{Array.from({ length: 4 }).map((_, c) => <g key={c}><rect x={20 + c * 480 - r * 0} y={y - 120} width={440} height={230} rx={14} fill={['#ffe0a0', '#ffc8dc', '#c0f0ff'][r]} /><CebollaMitad x={240 + c * 480 - 18 - ((c + r * 2) % 5) * 9} y={y + 24} s={0.42} r={-((c + r) % 4) * 4} /><CebollaMitad x={240 + c * 480 + 60 + ((c + r * 2) % 5) * 12} y={y + 24} s={0.42} r={((c + r) % 4) * 4} /></g>)}{Array.from({ length: 24 }).map((_, k) => <g key={k}><rect x={-40 + k * 74} y={y - 156} width={36} height={22} rx={5} fill="#fff" opacity={0.85} /><rect x={-40 + k * 74} y={y + 124} width={36} height={22} rx={5} fill="#fff" opacity={0.85} /></g>)}</g>)}</g>
    <g transform={`translate(810,1530) scale(${pop(f, 4)})`}><circle r={120} fill="#fff" {...P} strokeWidth={12} /><rect x={-20} y={-160} width={40} height={40} fill="#e8303f" {...P} /><path d="M0,0 L0,-84" stroke="#e8303f" strokeWidth={12} strokeLinecap="round" transform={`rotate(${f * 17})`} /><circle r={14} fill={INK} /></g></LaminaDoc>;
};
/** Corte en cámara lenta: capas, cuchillo y chorros de gotitas. n = cantidad, v = velocidad */
const Corte: React.FC<{ f: number; n: number; v?: number; filo?: boolean; baja?: number; id: number }> = ({ f, n, v = 1, filo = true, baja = 1, id }) => (
  <g>
    {[0, 1, 2, 3].map((k) => <g key={k}>{[-1, 1].map((sg) => <path key={sg} d={`M${540 + sg * (26 + baja * 14)},${1230 + k * 110 - (filo ? 0 : 26) * (k === 0 ? 1 : 0)} Q${540 + sg * 260},${1150 + k * 116} ${540 + sg * 760},${1240 + k * 130} L${540 + sg * 760},${1350 + k * 130} Q${540 + sg * 260},${1262 + k * 116} ${540 + sg * (26 + baja * 10)},${1335 + k * 110} Z`} fill={k === 0 ? '#a84ab8' : k % 2 ? '#f8ecfc' : '#e8c8f0'} {...P} strokeWidth={8} />)}</g>)}
    {Array.from({ length: 22 }).map((_, i) => <circle key={i} cx={-160 + i * 66} cy={1330 + (i % 4) * 90 + Math.abs(i - 10.5) * 7} r={14} fill="#fff" opacity={0.7} />)}
    {baja > 0.5 && Array.from({ length: n }).map((_, i) => { const p = ((f * v + rnd(i + id) * 40) % 40) / 40; const a = -Math.PI / 2 + (rnd(i * 3 + id) - 0.5) * 2.1; const d = 60 + p * (460 + rnd(i) * 260); return <g key={i} transform={`translate(${540 + Math.cos(a) * d},${1190 + Math.sin(a) * d + p * p * 170}) rotate(${a * 57.3 + 90}) scale(${0.45 + rnd(i + 7) * 0.5})`} opacity={1 - p * 0.35}><path d="M0,-50 C16,-20 30,0 30,20 A30,30 0 0 1 -30,20 C-30,0 -16,-20 0,-50 Z" fill="#d8f8a0" stroke={INK} strokeWidth={6} /><circle cx={-9} cy={10} r={7} fill="#fff" /></g>; })}
    <g transform={`translate(${filo ? 540 : 545},${760 + baja * 200}) rotate(-90) scale(0.95)`}><Cuchillo x={0} y={0} filo={filo} /></g>
  </g>
);
const P19: React.FC = () => { // Al cortarla, dispara gotitas a presión.
  const f = useCurrentFrame();
  return <Stage colores={['#2a9aa8', '#04202a']} bokeh={false}><DefsC /><Cam cx={540} cy={ip(f, [0, 30, 78], [1150, 1080, 1060])} s={ip(f, [0, 26, 34, 78], [1.35, 1.4, 1.02, 1.08])}><Corte f={f} n={26} v={0.8} baja={ip(f, [0, 26], [0, 1], L)} id={3} /></Cam>{f > 25 && <Impacto x={540} y={1150} t={(f - 25) / 16} r={440} />}<Callout x={760} y={860} tx={560} ty={1600} t="Hasta 40 m/s" s={1.5} o={lin(f, [40, 48], [0, 1])} /></Stage>;
};
const P20: React.FC = () => { // Con un cuchillo sin filo
  const f = useCurrentFrame();
  return <LaminaDoc tono="ambar"><DefsC /><g transform={`translate(560,${1040 + Math.sin(f / 5) * 12}) rotate(-14) scale(${1.5 * pop(f, 0)})`}><Cuchillo x={-20} y={0} filo={false} /></g><g transform="translate(430,1010) rotate(-14)"><Ojitos sep={50} r={34} tipo="sueño" piel="#9a9088" /><Boquita y={52} tipo="bostezo" w={26} /></g>{[[230, 1400], [420, 1480], [640, 1420], [820, 1500]].map(([x, y], i) => <path key={i} transform={`translate(${x},${y + ((f * 2 + i * 9) % 30)}) rotate(${i * 50 + f * 3})`} d="M-20,-8 L10,-18 L24,6 L-6,18 Z" fill="#b8602a" {...P} strokeWidth={5} />)}</LaminaDoc>;
};
const P21: React.FC = () => { // y a lo loco,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1080} s={1.12} r={Math.sin(f * 1.4) * 2}><Pica f={f} vel={1.3} filo={false} r={REPARTO.kevin} cabeza={{ boca: 'grande', cejas: 'enojo', parpadea: false }} />{Array.from({ length: 14 }).map((_, i) => { const p = ((f * 1.6 + i * 5) % 22) / 22, a = -Math.PI * (0.1 + 0.8 * rnd(i)); return <path key={i} transform={`translate(${460 + Math.cos(a) * p * 560},${1300 + Math.sin(a) * p * 460}) rotate(${p * 400})`} d="M-26,-6 Q0,-26 26,-6 Q0,8 -26,-6 Z" fill={i % 2 ? '#e8b0f0' : '#c86ad4'} {...P} strokeWidth={5} />; })}</Cam></Stage>;
};
const P22: React.FC = () => { // salen muchas más.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><DefsC /><defs><clipPath id="cl-a"><rect x={0} y={0} width={534} height={1920} /></clipPath><clipPath id="cl-b"><rect x={546} y={0} width={534} height={1920} /></clipPath></defs>
    <g clipPath="url(#cl-a)"><rect width={540} height={1920} fill="#1f8a6a" /><g transform="translate(-60,330) scale(0.61)"><Corte f={f} n={6} v={0.6} id={5} /></g></g><g clipPath="url(#cl-b)"><rect x={540} width={540} height={1920} fill="#b83a2a" /><g transform="translate(480,330) scale(0.61)"><Corte f={f} n={44} v={1.6} filo={false} id={9} /></g></g><rect x={532} width={16} height={1920} fill={INK} />
    <Palomita x={270} y={1530} s={1.5 * pop(f, 4)} /><Tache x={810} y={1530} s={1.5 * pop(f, 10)} /><Callout x={150} y={1400} tx={150} ty={1660} t="Con filo" s={1.05} /><Callout x={680} y={1400} tx={680} ty={1660} t="Sin filo" s={1.05} /></Stage>;
};
const P23: React.FC = () => { // ¿El truco?
  const f = useCurrentFrame();
  return <Stage colores={['#e0a02a', '#3a1c04']}><Impacto x={540} y={1000} t={(f % 30) / 30} r={620} c="#fff6c0" /><Cam cx={540} cy={990} s={ip(f, [0, 8], [1.1, 1.42])}><Persona r={TONO} x={540} y={1170} s={1.02} mov={susto(f, 1)} cabeza={{ boca: 'sonrisa', cejas: 'picaro' }} {...pose('señala', f)} brazoD={{ e: [270, 120], m: [230, -80], mano: 'señala' }} /></Cam></Stage>;
};
const P24: React.FC = () => { // Cuchillo afilado,
  const f = useCurrentFrame();
  return <LaminaDoc tono="petroleo"><DefsC /><g transform={`translate(540,1330)`}><rect x={-330} y={-50} width={660} height={130} rx={20} fill="#8a8a98" {...P} strokeWidth={9} /><rect x={-330} y={-50} width={660} height={44} rx={18} fill="#c8a878" {...P} /></g><g transform={`translate(${560 + Math.sin(f / 3) * 90},1150) rotate(-6) scale(1.5)`}><Cuchillo x={0} y={0} brillo={0.8 + 0.5 * Math.sin(f / 2)} /></g>{Array.from({ length: 10 }).map((_, i) => { const p = ((f * 2 + i * 7) % 24) / 24; return <path key={i} d="M0,-22 L5,-5 L22,0 L5,5 L0,22 L-5,5 L-22,0 L-5,-5 Z" fill="#ffd23f" stroke={INK} strokeWidth={3} transform={`translate(${420 + i * 28 + (rnd(i) - 0.5) * 300 * p},${1270 - p * 260}) scale(${1.4 - p})`} />; })}<g transform="translate(330,800)"><Palomita x={210} y={0} s={2 * pop(f, 10)} /></g></LaminaDoc>;
};
const P25: React.FC = () => { // cortes lentos
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1090} s={ip(f, [0, 32], [1.05, 1.16])}><Pica f={f} vel={0.09} cabeza={{ boca: 'sonrisa', dormido: true }} /><g transform="translate(880,1290)"><path d="M-110,60 Q-90,30 -40,40 L60,40 Q110,30 112,-20 L84,-50 M112,-20 L130,-52" stroke={INK} strokeWidth={34} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d="M-110,60 Q-90,30 -40,40 L60,40 Q110,30 112,-20" stroke="#ffd08a" strokeWidth={20} fill="none" strokeLinecap="round" /><circle cx={-10} cy={-20} r={66} fill="#c87a3a" {...P} strokeWidth={8} /><path d="M-10,-20 q16,-16 24,6 q0,32 -34,26 q-34,-16 -18,-46 q24,-30 58,-8" stroke={INK} strokeWidth={7} fill="none" /><circle cx={84} cy={-54} r={11} fill="#fff" {...P} strokeWidth={4} /><circle cx={130} cy={-56} r={11} fill="#fff" {...P} strokeWidth={4} /></g></Cam></Stage>;
};
const P26: React.FC = () => { // y ventana abierta.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1010} s={ip(f, [0, 40], [1.02, 1.12])}><DefsC /><Cocina barraY={1460}><rect x={500} y={540} width={500} height={700} rx={16} fill="#fff" {...P} strokeWidth={10} /><rect x={530} y={570} width={440} height={640} fill="#8ad8ff" {...P} /><circle cx={860} cy={690} r={60} fill="#ffd23f" {...P} /><path d="M530,1100 Q640,980 760,1080 T970,1050 L970,1210 L530,1210 Z" fill="#4cba6a" {...P} />{[-1, 1].map((sg) => <path key={sg} d={sg < 0 ? 'M530,570 L430,520 L430,1260 L530,1210 Z' : 'M970,570 L1070,520 L1070,1260 L970,1210 Z'} fill="#e8f8ff" {...P} strokeWidth={9} />)}{[0, 1].map((k) => <path key={k} d={`M${k ? 990 : 510},530 Q${(k ? 960 : 540) + Math.sin(f / 4 + k) * 60},900 ${(k ? 1010 : 490) + Math.sin(f / 4) * 90},1230 L${k ? 1080 : 420},1230 L${k ? 1080 : 420},530 Z`} fill="#ff8a5a" {...P} opacity={0.95} />)}
    <Persona r={TONO} x={270} y={1150} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, -0.3] }} brazoD={{ e: [270, 160], m: [300, 0], mano: 'abierta' }} /></Cocina>{[0, 1].map((k) => <GasMalo key={k} x={ip(f, [k * 8, 32 + k * 8], [480, 830], L)} y={ip(f, [k * 8, 32 + k * 8], [1340, 760], L)} s={ip(f, [k * 8, 32 + k * 8], [0.62, 0.2], L)} ojos="susto" boca="o" seed={k} />)}{[0, 1, 2].map((k) => <path key={k} d={`M${420 + k * 60},${1300 - k * 90} q90,-50 160,-150`} stroke="#fff" strokeWidth={11} strokeLinecap="round" fill="none" opacity={0.7} strokeDasharray="60 40" strokeDashoffset={-f * 8} />)}</Cam></Stage>;
};
const P27: React.FC = () => { // ¿Y meterla al refri?
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={ip(f, [0, 40], [560, 500])} cy={ip(f, [0, 40], [1050, 1030])} s={ip(f, [0, 40], [0.98, 1.3])}><rect x={-400} y={-300} width={1900} height={2700} fill="#4a5a8a" />{Array.from({ length: 20 }).map((_, r) => Array.from({ length: 14 }).map((_, c) => <rect key={r + '-' + c} x={-400 + c * 140} y={-200 + r * 140} width={130} height={130} rx={8} fill="#5668a0" opacity={(r + c) % 2 ? 0.8 : 0.45} />))}<rect x={-400} y={1590} width={1900} height={800} fill="#2a3458" {...P} /><DefsC /><Refri x={480} y={1080} s={1.05} abre={ip(f, [0, 12], [0.05, 1])}><g transform={`translate(${Math.sin(f * 2) * 5},70)`}><CebollaX x={0} y={0} s={0.78} ojos="normal" boca="triste" frio={lin(f, [8, 30], [0, 1])} /></g></Refri>{Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={240 + rnd(i) * 520} cy={700 + ((f * 3 + i * 60) % 800)} r={5 + rnd(i + 2) * 7} fill="#fff" opacity={0.8} />)}</Cam></Stage>;
};
const P28: React.FC = () => { // En ese estudio no ayudó.
  const f = useCurrentFrame();
  const B: React.FC<{ x: number; h: number; c: string; t: string; ini: number; children: React.ReactNode }> = ({ x, h, c, t, ini, children }) => { const k = ip(f, [ini, ini + 14], [0, 1]); return <g><rect x={x - 95} y={1390 - h * k} width={190} height={h * k} rx={18} fill={c} {...P} strokeWidth={8} /><g transform={`translate(${x},${1390 - h * k - 88})`}>{children}</g><text x={x} y={1462} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={46} fill={INK}>{t}</text></g>; };
  return <LaminaDoc tono="petroleo"><DefsC /><rect x={90} y={600} width={900} height={930} rx={50} fill="#fff7ea" {...P} strokeWidth={9} /><path d="M190,690 L190,1394 L920,1394" stroke={INK} strokeWidth={10} fill="none" strokeLinecap="round" /><text x={152} y={1050} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={700} fontSize={40} fill={INK} transform="rotate(-90,152,1050)">Gotitas</text>
    <B x={380} h={300} c="#ffb04a" t="Ambiente" ini={0}><CebollaX x={0} y={0} s={0.4} ojos="normal" boca="sonrisa" /></B><B x={720} h={430} c="#6ec8ff" t="Fría" ini={8}><CebollaX x={0} y={0} s={0.4} ojos="feliz" boca="grande" frio={1} /></B><Tache x={870} y={700} s={1.6 * pop(f, 24)} /></LaminaDoc>;
};
const Cena: React.FC<{ children?: React.ReactNode }> = ({ children }) => { const f = useCurrentFrame(); return (
  <Comedor mesaY={1360} tono={0.4}><Pino x={930} y={1290} s={0.9} luces nieve={false} />{children}<g /></Comedor>
); };
const Platillos: React.FC = () => { const f = useCurrentFrame(); return <g><g transform="translate(540,1310)"><ellipse cy={36} rx={230} ry={30} fill="#fff" {...P} strokeWidth={7} /><path d="M-160,24 Q-170,-100 -20,-110 Q140,-110 160,24 Z" fill="#c8742a" {...P} strokeWidth={8} /><path d="M120,-30 Q190,-70 210,-20 Q200,20 140,16 Z" fill="#b8641e" {...P} /><circle cx={214} cy={-34} r={18} fill="#fff" {...P} strokeWidth={4} /><path d="M-110,-40 Q-90,-84 -30,-90" stroke="#ffd8a0" strokeWidth={14} fill="none" strokeLinecap="round" />{[-40, 30].map((x, i) => <path key={x} d={`M${x},-130 q-14,-26 0,-50 q14,-24 0,-50`} stroke="#fff" strokeWidth={9} fill="none" opacity={0.6} transform={`translate(0,${Math.sin(f / 5 + i) * 7})`} strokeLinecap="round" />)}</g></g>; };
const P29: React.FC = () => { // Así que en la cena de Nochebuena,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1040} s={ip(f, [0, 58], [1.14, 1])}><Cena><Persona r={{ ...REPARTO.chela, color: '#8a2ab0', colorS: '#6a1a88' }} x={200} y={1110} s={0.74} mov={rebote(f, 1, 0.4)} cabeza={{ boca: 'grande', cejas: 'arriba' }} {...pose('celebra', f)} /><Persona r={{ ...REPARTO.beto, ropa: 'navideno', color: '#2f8a5a', colorS: '#1e6a42', color2: '#ffe08a', manga: 'larga' }} x={880} y={1110} s={0.74} mov={rebote(f + 6, 1, 0.4)} cabeza={{ boca: 'grande', cejas: 'arriba' }} {...pose('saluda', f)} /><Persona r={GALA} x={540} y={1060} s={0.82} cabeza={{ boca: 'sonrisa', cejas: 'arriba' }} /></Cena><Platillos /></Cam></Stage>;
};
const P30: React.FC = () => { // llora tranquilo.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1000} s={ip(f, [0, 32], [1.25, 1.5])}><Posada><Persona r={GALA} x={540} y={1160} s={1} cabeza={{ boca: 'sonrisa', dormido: true, rubor: 1 }} {...pose('jarras', f)} /><Lagrimones x={540} y={1160} s={1} /></Posada></Cam></Stage>;
};
const P31: React.FC = () => { // La culpa es de la cebolla…
  const f = useCurrentFrame();
  return <Stage bokeh={false}><rect width={1080} height={1920} fill="#7a8aa0" />{Array.from({ length: 12 }).map((_, i) => <g key={i}><path d={`M0,${520 + i * 100} L1080,${520 + i * 100}`} stroke="#5a6a80" strokeWidth={i % 2 ? 5 : 11} /></g>)}<DefsC /><Cam cx={540} cy={1060} s={ip(f, [0, 10, 56], [0.9, 1.1, 1.18])}><CebollaX x={540} y={1050} s={1.5} ojos={f > 34 ? 'enojo' : 'normal'} boca={f > 34 ? 'grande' : 'plana'} mira={[Math.sin(f / 6), 0]} /><g transform="translate(540,1400) rotate(-3)"><rect x={-250} y={-84} width={500} height={168} rx={16} fill="#1a1a24" {...P} strokeWidth={9} /><rect x={-232} y={-66} width={464} height={132} rx={8} fill="none" stroke="#fff" strokeWidth={5} /><text y={36} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={104} fill="#fff">0001</text></g>{[-1, 1].map((k) => <circle key={k} cx={540 + k * 252} cy={1400 - k * 10} r={38} fill="#b85ac0" {...P} />)}</Cam><rect width={1080} height={1920} fill="#fff" opacity={f > 24 ? lin(f, [24, 34], [0.85, 0]) : 0} /></Stage>;
};
const P32: React.FC = () => { // no de tu ex.
  const f = useCurrentFrame();
  const g = f > 44;
  return <Stage bokeh={false}><Cam cx={ip(f, [40, 54], [540, 480])} cy={ip(f, [40, 54], [1030, 1000])} s={ip(f, [0, 40, 54], [1.02, 1.06, 1.5])}><NocheNevada><Persona r={GALA} x={450} y={1170} s={1} cabeza={{ boca: g ? 'grande' : 'ondulada', cejas: g ? 'picaro' : 'preocupado', mira: g ? [0, 0] : [0.8, -0.7], ojoGuino: f > 58 && f < 80 }} {...(g ? pose('pulgar', f) : pose('piensa', f))} /><Lagrimones x={450} y={1170} s={1} k={g ? 0.0 : 1} /></NocheNevada>{f < 48 && <BurbujaSueno x={790} y={680} s={1.15 * pop(f, 3)} desdeX={600} desdeY={900} o={lin(f, [40, 48], [1, 0])}><g transform="translate(0,20) scale(0.4)"><Persona r={{ ...REPARTO.ana, ropa: 'playera', color: '#4cba6a', colorS: '#2f9a4a' }} x={0} y={110} s={0.85} cabeza={{ boca: 'sonrisa', cejas: 'picaro' }} alto={200} brazoI={{ e: [-190, 120], m: [-150, 180] }} brazoD={{ e: [190, 120], m: [150, 180] }} /></g></BurbujaSueno>}</Cam>{f < 46 && <Tache x={945} y={810} s={1.7 * pop(f, 18)} />}</Stage>;
};

const PLANOS: PlanoDef[] = [
  [0, P1], [60, P2, 'zoom'], [101, P3, 'destello'], [156, P4, 'barrido'], [207, P5, 'fundido'], [252, P6, 'zoom'], [313, P7, 'iris'], [338, P8, 'destello'], [384, P9, 'barrido'], [434, P10, 'zoom'],
  [467, P11, 'zoom'], [514, P12, 'fundido'], [574, P13, 'empuje'], [629, P14, 'zoom'], [681, P15, 'barrido'], [713, P16, 'iris'], [768, P17, 'destello'], [796, P18, 'barrido'], [835, P18b, 'empuje'], [893, P19, 'zoom'],
  [972, P20, 'barrido'], [1012, P21, 'barrido'], [1035, P22, 'empuje'], [1078, P23, 'destello'], [1102, P24, 'zoom'], [1138, P25, 'barrido'], [1169, P26, 'fundido'], [1210, P27, 'empuje'], [1251, P28, 'zoom'],
  [1299, P29, 'iris'], [1359, P30, 'zoom'], [1392, P31, 'barrido'], [1450, P32, 'empuje'],
];
const CLAVES = ['llorar?', 'cortas,', 'gas.', 'separados.', 'paredes,', 'mezcla', 'irritante', 'córnea,', 'nervios.', 'atacan!', 'llave:', 'lágrimas', 'manguera', 'ultrarrápidas.', 'gotitas', 'filo', 'loco,', 'más.', 'afilado,', 'lentos', 'ventana', 'refri?', 'ayudó.', 'Nochebuena,', 'cebolla…', 'ex.'];

export const Componente: React.FC = () => (
  <Realce><Caricatura><Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} /></Caricatura></Realce>
);
