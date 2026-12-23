/**
 * ¿Es normal tener un testículo más abajo que el otro? (2026-12-23, tanda extra pedida por el usuario). Protagonista: Kevin. Con el Dr. Ramiro y la Dra. Lupe.
 * Todo con metáforas («los gemelos» colgados de cuerdas, elevadores, plomería); nada explícito. Fuentes en fuentes.md.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, INK, SW, Video, PlanoDef, Gota, Zzz } from '../../lib/base';
import { Persona, REPARTO, Realce, Rasgos, pose, susto, rebote } from '../../lib/Reparto';
import { Consultorio, Playa, Sala, Sillon, NocheNevada } from '../../lib/Invierno';
import { Recamara } from '../../lib/Escenarios';
import { Bano, Parque, Aula, RayoDolor, Lupa } from '../../lib/Escenas2';
import { Laboratorio, Gimnasio, CalendarioPared } from '../../lib/Lugares';
import { Hospital } from '../../lib/Mujeres';
import { BurbujaSueno } from '../../lib/Utileria';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { Tache, Palomita } from '../../lib/Cancer';
import { LaminaDoc, camViaje } from '../../lib/Anatomia';
import { Flechota, Pers, Tubo } from '../../lib/Piezas';
import { Gemelo, ParColgado, ElevadorDoble, Plomeria } from '../../lib/Gemelos';
import tiempos from './tiempos.json';

export const TOTAL = 1566;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const L = (t: number) => t;
const KEV = REPARTO.kevin;
const KBATA: Rasgos = { ...KEV, ropa: 'albornoz', color: '#6ec8ff', colorS: '#4aa4e0' };
const KFIESTA: Rasgos = { ...KEV, ropa: 'navideno', color: '#7a4ad8', colorS: '#5a30a8', color2: '#ffe08a' };
const KGYM: Rasgos = { ...KEV, ropa: 'tirantes', color: '#ff8a3a', colorS: '#d8661a', manga: 'ninguna' };

const P1: React.FC = () => { // ¿Es normal tener un testículo más abajo que el otro?
  const f = useCurrentFrame();
  if (f < 56) {
    const c = camViaje(f, [[0, 520, 980, 1.08], [36, 540, 970, 1.12], [56, 745, 665, 6]]);
    return <Stage bokeh={false}><Cam {...c}><Bano vapor={false}><Persona r={KBATA} x={420} y={1090} s={1} mov={susto(f, 8)} cabeza={{ boca: 'o', cejas: 'preocupado', mira: [0.7, -0.7], rubor: 1, sudor: 1 }} {...pose('piensa', f)} /></Bano><BurbujaSueno x={770} y={680} s={1.25 * pop(f, 14)} desdeX={560} desdeY={840}><Gemelo x={-58} y={-26} s={0.62} ojos="normal" mira={[1, 0.5]} /><Gemelo x={58} y={22} s={0.62} ojos="normal" mira={[-1, -0.5]} seed={2} /></BurbujaSueno></Cam><rect width={1080} height={1920} fill="#fff" opacity={lin(f, [47, 56], [0, 1])} /></Stage>;
  }
  const g = f - 56;
  return <Stage bokeh={false}><Cam cx={540} cy={1040} s={ip(g, [0, 20], [1.9, 1.05])}><Parque><ParColgado y0={600} ld={420} li={640} pi={{ ojos: 'normal', boca: 'o', mira: [-1, -1] }} pd={{ ojos: 'normal', boca: 'plana', mira: [1, 1] }} /></Parque></Cam><Impacto x={540} y={1080} t={g / 14} r={420} /><rect width={1080} height={1920} fill="#fff" opacity={lin(g, [0, 7], [1, 0])} /></Stage>;
};
const P2: React.FC = () => { // Sí.
  const f = useCurrentFrame();
  return <Stage colores={['#3aba6a', '#063a1c']}><Impacto x={540} y={1060} t={(f % 30) / 30} r={640} c="#d8ffd0" /><Palomita x={540} y={930} s={6 * pop(f, 0, 9)} /><Gemelo x={280} y={1420} s={1.3} boca="grande" /><Gemelo x={800} y={1490} s={1.3} boca="grande" seed={2} /></Stage>;
};
const P3: React.FC = () => { // Lo raro sería que estuvieran perfectamente parejos.
  const f = useCurrentFrame();
  const k = ip(f, [30, 52], [150, 0]);
  return <LaminaDoc tono="noche"><g transform={`translate(540,1000) scale(${ip(f, [0, 90], [0.98, 1.1])}) translate(-540,-1000)`}><ParColgado y0={620} ld={420 } li={420 + k} balanceo={0} pi={{ acc: 'moño', ojos: 'normal', boca: 'plana' }} pd={{ acc: 'moño', ojos: 'normal', boca: 'plana', seed: 2 }} />
    <g transform={`translate(540,1290) rotate(${ip(f, [30, 54], [14, 0])})`}><rect x={-400} y={-56} width={800} height={112} rx={20} fill="#ffd23f" {...P} strokeWidth={9} /><rect x={-110} y={-34} width={220} height={68} rx={34} fill="#c8ff9a" {...P} /><path d="M-40,-34 L-40,34 M40,-34 L40,34" stroke={INK} strokeWidth={6} /><circle cx={ip(f, [30, 58], [74, 0])} r={26} fill="#fff" stroke={INK} strokeWidth={5} />{[-340, -290, -240, -190, 190, 240, 290, 340].map((x) => <path key={x} d={`M${x},-52 L${x},-20`} stroke={INK} strokeWidth={7} />)}</g>
    {f > 50 && [[150, 760], [930, 760], [140, 1180], [940, 1180]].map(([x, y], i) => <path key={i} transform={`translate(${x},${y}) rotate(${f * 4}) scale(${1.4 + Math.sin(f / 3 + i) * 0.4})`} d="M0,-34 L8,-8 L34,0 L8,8 L0,34 L-8,8 L-34,0 L-8,-8 Z" fill="#fff" stroke={INK} strokeWidth={4} />)}</g>
    <Callout x={540} y={1290} tx={560} ty={1560} t="¿Simetría perfecta?" s={1.15} o={lin(f, [50, 58], [0, 1])} /></LaminaDoc>;
};
const P4: React.FC = () => { // Casi siempre el izquierdo
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={ip(f, [0, 38], [540, 600])} cy={1040} s={ip(f, [0, 38], [1, 1.12])}><Sala><circle cx={715} cy={1230} r={230} fill="#fff27a" opacity={0.4 + 0.1 * Math.sin(f / 3)} /><ParColgado y0={600} ld={440} li={630} pi={{ ojos: 'feliz', boca: 'grande' }} pd={{ ojos: 'normal', mira: [1, 0.6] }} /></Sala></Cam><Callout x={680} y={1340} tx={560} ty={1590} t="Izquierdo" s={1.5} o={lin(f, [16, 24], [0, 1])} /></Stage>;
};
const P5: React.FC = () => { // cuelga un poquito más.
  const f = useCurrentFrame();
  const l = ip(f, [6, 34], [440, 640]);
  return <Stage colores={['#3f8ae0', '#0a1a44']}><Cam cx={540} cy={1040} s={1.06}><ParColgado y0={600} ld={440} li={l} pi={{ ojos: f > 10 && f < 36 ? 'susto' : 'feliz', boca: f > 10 && f < 36 ? 'o' : 'sonrisa' }} pd={{ ojos: 'normal', mira: [1, 0.8] }} />
    <path d={`M250,${600 + 440 + 134} L900,${600 + 440 + 134}`} stroke="#fff" strokeWidth={8} strokeDasharray="26 18" /><path d={`M560,${600 + l + 134} L960,${600 + l + 134}`} stroke="#fff" strokeWidth={8} strokeDasharray="26 18" /><Flechota x={930} y={1220} s={0.95 * pop(f, 24)} /></Cam></Stage>;
};
const P6: React.FC = () => { // No está roto,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1040} s={ip(f, [0, 28], [1.05, 1.18])}><Consultorio><Gemelo x={540} y={1070} s={3} acc="curita" ojos="normal" boca="plana" mira={[0.4, -0.8]} /></Consultorio></Cam><Tache x={840} y={760} s={2.2 * pop(f, 12)} /></Stage>;
};
const P7: React.FC = () => { // ni cansado,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1060} s={ip(f, [0, 28], [1.05, 1.18])}><Recamara camaY={1300}><Gemelo x={540} y={1130} s={2.7} acc="pijama" ojos="cerrados" boca="bostezo" r={-8} /><Zzz x={690} y={880} s={1.6} /></Recamara></Cam><Tache x={860} y={1430} s={2.2 * pop(f, 14)} /></Stage>;
};
const P8: React.FC = () => { // ni perdiendo una carrera contra su hermano.
  const f = useCurrentFrame();
  const a = ip(f, [0, 60], [260, 640], L), b = ip(f, [0, 60], [180, 480], L);
  return (
    <Stage bokeh={false}><rect width={1080} height={1920} fill="#8ad8ff" /><circle cx={880} cy={560} r={74} fill="#ffd23f" {...P} />{[0, 1, 2].map((k) => <ellipse key={k} cx={((k * 420 - f * 3 + 1500) % 1500) - 160} cy={640 + k * 60} rx={110} ry={34} fill="#fff" />)}
      <rect x={-20} y={800} width={1120} height={170} fill="#7a5ab8" {...P} />{Array.from({ length: 24 }).map((_, i) => <circle key={i} cx={((i * 52 - f * 5 + 2600) % 1248) - 60} cy={850 + (i % 3) * 40} r={24} fill={['#ffb0c0', '#ffe08a', '#a8e0ff', '#c8f0a0'][i % 4]} stroke={INK} strokeWidth={5} />)}
      <rect x={-20} y={960} width={1120} height={980} fill="#e0603a" {...P} />{[960, 1220, 1480].map((y) => <path key={y} d={`M-100,${y} L1200,${y}`} stroke="#fff" strokeWidth={14} strokeDasharray="120 60" strokeDashoffset={f * 16} />)}
      <g transform={`translate(${ip(f, [0, 60], [1250, 960], L)},0)`}>{Array.from({ length: 24 }).map((_, i) => <rect key={i} x={(i % 2) * 40} y={960 + Math.floor(i / 2) * 44} width={40} height={44} fill={(Math.floor(i / 2) + i) % 2 ? '#fff' : INK} />)}</g>
      {[[a, 1120, '#e8303f', 0], [b, 1390, '#3f7fe0', 2]].map(([x, y, c, sd], i) => <g key={i}>{[0, 1, 2].map((k) => <path key={k} d={`M${(x as number) - 170 - k * 30},${(y as number) - 40 + k * 44} l-90,0`} stroke="#fff" strokeWidth={13} strokeLinecap="round" />)}{[-1, 1].map((k) => <path key={k} d={`M${(x as number) + k * 36},${(y as number) + 80} l${Math.sin(f / 1.6 + k + i) * 44},58 l30,0`} stroke={INK} strokeWidth={20} fill="none" strokeLinecap="round" strokeLinejoin="round" />)}<Gemelo x={x as number} y={(y as number) - Math.abs(Math.sin(f / 1.8 + i)) * 20} s={1.2} r={10} acc="banda" ca={c as string} ojos={i ? 'feliz' : 'enojo'} boca="grande" seed={sd as number} sudor /></g>)}
      <Tache x={860} y={1590} s={1.6 * pop(f, 40)} /></Stage>
  );
};
const P9: React.FC = () => { // ¿Por qué pasa?
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1000} s={ip(f, [0, 34], [1.1, 1.25])}><NocheNevada><Pers r={KFIESTA} x={540} y={1100} s={0.95} mov={susto(f, 3)} cabeza={{ boca: 'o', cejas: 'arriba', mira: [0, -0.7] }} {...pose('encoge', f)} /></NocheNevada></Cam></Stage>;
};
const P10: React.FC = () => { // La ciencia todavía no se pone de acuerdo.
  const f = useCurrentFrame();
  const c = Math.sin(f / 5);
  return <Stage bokeh={false}><Cam cx={540} cy={1010} s={ip(f, [0, 78], [1.02, 1.14])}><Laboratorio><Persona r={REPARTO.doctora} x={270} y={1130} s={0.82} inclina={4 + c * 3} cabeza={{ boca: 'abierta', cejas: 'enojo', mira: [1, 0] }} brazoD={{ e: [270, 120], m: [330, 20 + c * 30], mano: 'señala', rot: 60 }} /><Persona r={REPARTO.ramiro} x={820} y={1130} s={0.8} inclina={-4 + c * 3} cabeza={{ boca: 'abierta', cejas: 'enojo', mira: [-1, 0] }} brazoI={{ e: [-270, 120], m: [-330, 20 - c * 30], mano: 'señala', rot: -60 }} /></Laboratorio>
    <g transform={`translate(270,600) scale(${0.62 * pop(f, 6)})`}><rect x={-190} y={-130} width={380} height={260} rx={60} fill="#fff" {...P} strokeWidth={9} /><Gemelo x={-70} y={-10} s={0.8} /><Gemelo x={76} y={28} s={0.8} seed={2} /></g><g transform={`translate(820,600) scale(${0.62 * pop(f, 14)})`}><rect x={-190} y={-130} width={380} height={260} rx={60} fill="#fff" {...P} strokeWidth={9} /><path d="M-60,-70 Q-60,-100 0,-100 Q64,-96 60,-40 Q50,0 0,14 L0,40" stroke={INK} strokeWidth={30} fill="none" strokeLinecap="round" /><circle cy={90} r={20} fill={INK} /></g></Cam></Stage>;
};
const P11: React.FC = () => { // Lo que sí sabe es que cada lado tiene su propia plomería:
  const f = useCurrentFrame();
  if (f < 38) return <Stage bokeh={false}><Cam cx={540} cy={980} s={ip(f, [0, 38], [1.15, 1.25])}><Aula><Persona r={REPARTO.ramiro} x={540} y={1130} s={1} cabeza={{ boca: 'sonrisa', cejas: 'arriba' }} brazoD={{ e: [270, 130], m: [270, -90], mano: 'señala' }} /></Aula></Cam></Stage>;
  const g = f - 38;
  return <LaminaDoc tono="petroleo"><g transform={`translate(540,1000) scale(${ip(g, [0, 18], [1.8, 1])}) translate(-540,-1000)`}><Plomeria /></g><Callout x={225} y={700} tx={330} ty={560} t="Riñón" s={1.2} o={lin(g, [16, 24], [0, 1])} /><Callout x={460} y={1080} tx={560} ty={1580} t="Vena cava" s={1.2} o={lin(g, [24, 32], [0, 1])} /></LaminaDoc>;
};
const P12: React.FC = () => { // la vena izquierda es más larga
  const f = useCurrentFrame();
  return <LaminaDoc tono="petroleo"><g transform={`translate(540,1000) scale(${ip(f, [0, 24], [1, 1.22])}) translate(${ip(f, [0, 24], [-540, -640])},${ip(f, [0, 24], [-1000, -1040])})`}><Plomeria resalta={lin(f, [4, 14], [0, 1])} /></g><Callout x={690} y={1010} tx={540} ty={1590} t="Vena izquierda" s={1.4} o={lin(f, [8, 16], [0, 1])} /></LaminaDoc>;
};
const P13: React.FC = () => { // y da más vuelta para regresar la sangre.
  const f = useCurrentFrame();
  return <LaminaDoc tono="noche"><g transform={`translate(540,1000) scale(${ip(f, [0, 78], [1.08, 1.0])}) translate(-540,-1000)`}><Plomeria resalta={1} /></g>{[[905, 1130, 180], [650, 690, 90]].map(([x, y, r], i) => <Flechota key={i} x={x} y={y} r={r} s={0.8 * pop(f, 6 + i * 14)} />)}<Callout x={690} y={792} tx={620} ty={560} t="Vena renal" s={1.2} o={lin(f, [24, 32], [0, 1])} /></LaminaDoc>;
};
const P14: React.FC = () => { // Y se mueven todo el día.
  const f = useCurrentFrame();
  const a = f * 14, d = Math.sin(f / 5);
  return <Stage colores={['#f0a83a', '#3a1a08']}><circle cx={540} cy={1040} r={450} fill="#fff7ea" {...P} strokeWidth={14} />{Array.from({ length: 12 }).map((_, i) => <rect key={i} x={532} y={620} width={16} height={i % 3 ? 34 : 60} rx={8} fill={INK} transform={`rotate(${i * 30},540,1040)`} />)}<path d="M540,1040 L540,740" stroke={INK} strokeWidth={22} strokeLinecap="round" transform={`rotate(${a},540,1040)`} /><path d="M540,1040 L540,830" stroke="#e8303f" strokeWidth={26} strokeLinecap="round" transform={`rotate(${a / 6},540,1040)`} /><Gemelo x={400} y={1130 + d * 110} s={1.25} /><Gemelo x={680} y={1190 - d * 110} s={1.25} seed={2} boca="grande" /></Stage>;
};
const P15: React.FC = () => { // Con frío suben,
  const f = useCurrentFrame();
  const k = ip(f, [4, 22], [0, 190]);
  return <Stage bokeh={false}><Cam cx={540} cy={1040} s={1.04}><NocheNevada muneco={false} farol={false}><ParColgado y0={600} ld={440 - k} li={600 - k} pi={{ acc: 'gorro', ca: '#e8303f', ojos: 'susto', boca: 'plana', tiembla: 1 }} pd={{ acc: 'gorro', ojos: 'susto', boca: 'o', tiembla: 1 }} /></NocheNevada>{[150, 930].map((x) => <Flechota key={x} x={x} y={1330} r={180} c="#6ec8ff" s={1.1} />)}</Cam></Stage>;
};
const P16: React.FC = () => { // con calor bajan.
  const f = useCurrentFrame();
  const k = ip(f, [4, 26], [0, 210]);
  return <Stage bokeh={false}><Cam cx={540} cy={1040} s={1.04}><Playa horizonte={1240}><ParColgado y0={600} ld={270 + k} li={400 + k} pi={{ acc: 'lentes', boca: 'grande', sudor: true }} pd={{ acc: 'lentes', boca: 'sonrisa', sudor: true }} /></Playa>{[140, 940].map((x) => <Flechota key={x} x={x} y={1100} c="#ff6a3a" s={1.1} />)}</Cam></Stage>;
};
const P17: React.FC = () => { // Son como dos elevadores
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1040} s={ip(f, [0, 40], [1.12, 1])}><ElevadorDoble y1={ip(f, [0, 45], [1400, 900], L)} y2={ip(f, [0, 45], [780, 1240], L)} n1={f > 24 ? '3' : '2'} n2={f > 20 ? '2' : '4'} /></Cam></Stage>;
};
const P18: React.FC = () => { // que nunca paran en el mismo piso.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1040} s={ip(f, [0, 60], [1, 1.08])}><ElevadorDoble y1={ip(f, [0, 24], [900, 860])} y2={ip(f, [0, 30], [1240, 1330])} n1="3" n2="1" ojos={f > 32 ? 'susto' : 'feliz'} /></Cam>{f > 30 && <Tache x={540} y={1090} s={1.8 * pop(f, 32)} />}</Stage>;
};
const P19: React.FC = () => { // ¿Cuándo sí importa?
  const f = useCurrentFrame();
  return <Stage colores={['#b8303f', '#26060c']}><Impacto x={540} y={1000} t={(f % 30) / 30} r={640} c="#ffd0c8" /><Cam cx={540} cy={990} s={ip(f, [0, 10, 50], [1.1, 1.36, 1.44])}><Persona r={REPARTO.ramiro} x={540} y={1160} s={1} cabeza={{ boca: 'plana', cejas: 'enojo' }} brazoD={{ e: [270, 130], m: [240, -90], mano: 'señala' }} /></Cam></Stage>;
};
const P20: React.FC = () => { // Si notas una bolita,
  const f = useCurrentFrame();
  return <LaminaDoc tono="vino"><Gemelo x={500} y={1100} s={3.4} bolita={pop(f, 4)} ojos="susto" boca="o" mira={[1, -0.8]} /><Lupa x={ip(f, [4, 20], [950, 712])} y={ip(f, [4, 20], [1500, 985])} s={1.7} r={48} /><Callout x={740} y={960} tx={620} ty={620} t="Bolita" s={1.6} o={lin(f, [18, 26], [0, 1])} /></LaminaDoc>;
};
const P21: React.FC = () => { // si uno crece
  const f = useCurrentFrame();
  return <LaminaDoc tono="ambar"><Gemelo x={260} y={1240} s={1.5} ojos="susto" boca="o" mira={[1, -0.4]} /><Gemelo x={710} y={1110} s={ip(f, [2, 20], [1.5, 3.1])} ojos="normal" boca="plana" seed={2} /><Flechota x={270} y={840} r={180} s={1.1} /></LaminaDoc>;
};
const P22: React.FC = () => { // o si se hincha,
  const f = useCurrentFrame();
  return <LaminaDoc tono="vino"><circle cx={540} cy={1100} r={420} fill="#ff3a3a" opacity={0.25 + 0.12 * Math.sin(f / 2.4)} /><Gemelo x={540} y={1100} s={3.3 + Math.sin(f / 2.4) * 0.12} c="#f0485a" ojos="susto" boca="triste" sudor />{[[170, 820, -30], [910, 820, 30], [180, 1430, -150], [900, 1430, 150]].map(([x, y, r], i) => <RayoDolor key={i} x={x} y={y} s={1.4} r={r} />)}</LaminaDoc>;
};
const P23: React.FC = () => { // ve al médico.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1000} s={ip(f, [0, 40], [1.04, 1.12])}><Consultorio><Pers r={REPARTO.ramiro} x={770} y={1120} s={0.82} cabeza={{ boca: 'sonrisa', mira: [-1, 0] }} {...pose('pulgar', f)} /><Pers r={KEV} x={290} y={1140} s={0.84} pantalon="#5a5a6a" cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, 0] }} /></Consultorio></Cam></Stage>;
};
const P24: React.FC = () => { // Y si te duele fuerte y de repente,
  const f = useCurrentFrame();
  const d = f > 16;
  return <Stage bokeh={false}><Cam cx={540} cy={1040} s={ip(f, [0, 16, 24], [1, 1.02, 1.22])} r={d && f < 40 ? Math.sin(f) * 0.7 : 0}><Gimnasio><Pers r={KGYM} pantalon="#2a3a6a" x={540} y={d ? 1120 : 1060} s={0.95} mov={susto(f, 16)} inclina={d ? 6 : 0} cabeza={d ? { boca: 'dientes', cejas: 'preocupado', dormido: true, sudor: 1, rubor: 1 } : { boca: 'sonrisa', cejas: 'arriba' }} {...(d ? { brazoI: { e: [-250, 220], m: [-60, 390], mano: 'puño' as const }, brazoD: { e: [250, 220], m: [60, 390], mano: 'puño' as const } } : pose('celebra', f))} /></Gimnasio>{d && [[230, 1300, -20], [850, 1300, 20], [230, 1000, -40], [850, 1000, 40]].map(([x, y, r], i) => <RayoDolor key={i} x={x} y={y} s={1.1} r={r} />)}</Cam>{d && <Impacto x={540} y={1360} t={(f - 16) / 14} r={420} c="#ffd0a0" />}</Stage>;
};
const P25: React.FC = () => { // corre a urgencias:
  const f = useCurrentFrame();
  return <Stage bokeh={false}><rect width={1080} height={1920} fill="#1b2a55" />{Array.from({ length: 20 }).map((_, i) => <circle key={i} cx={(i * 137) % 1080} cy={440 + (i * 71) % 420} r={4} fill="#fff" opacity={0.7} />)}<Hospital x={740} y={1480} s={0.9} /><rect x={-20} y={1480} width={1120} height={460} fill="#4a5068" {...P} /><path d="M-40,1690 L1120,1690" stroke="#ffd23f" strokeWidth={16} strokeDasharray="90 60" strokeDashoffset={f * 18} />{[0, 1, 2].map((k) => <path key={k} d={`M${10 + k * 26},${1080 + k * 120} l-110,0`} stroke="#fff" strokeWidth={13} strokeLinecap="round" />)}<Pers r={KGYM} pantalon="#2a3a6a" x={ip(f, [0, 34], [140, 420], L)} y={1090} s={0.85} inclina={12} mov={rebote(f, 3.2, 1.2)} cabeza={{ boca: 'dientes', cejas: 'preocupado', sudor: 1, mira: [1, 0] }} brazoI={{ e: [-240, 160], m: [-90, 60 + Math.sin(f / 1.5) * 90], mano: 'puño' }} brazoD={{ e: [240, 160], m: [130, 60 - Math.sin(f / 1.5) * 90], mano: 'puño' }} /></Stage>;
};
const P26: React.FC = () => { // no esperes a mañana.
  const f = useCurrentFrame();
  return <Stage fondo="noche"><Cam cx={540} cy={1040} s={ip(f, [0, 40], [1, 1.1])}><path d="M880,560 a110,110 0 1 0 70,150 a90,90 0 1 1 -70,-150 Z" fill="#ffe8a0" {...P} /><CalendarioPared x={480} y={1080} s={1.8} cara mira={1} hojas={1} /></Cam><Tache x={760} y={1380} s={3 * pop(f, 14)} /></Stage>;
};
const P27: React.FC = () => { // Si no, tranquilo.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1020} s={ip(f, [0, 40], [1.05, 1.2])}><Sala><Sillon y={1150} c="#3f9a7a" /><Persona r={KFIESTA} x={540} y={1120} s={1} cabeza={{ boca: 'sonrisa', dormido: true, rubor: 1 }} brazoI={{ e: [-290, 10], m: [-130, -190], mano: 'abierta' }} brazoD={{ e: [290, 10], m: [130, -190], mano: 'abierta' }} brazosDelante={false} /></Sala></Cam></Stage>;
};
const P28: React.FC = () => { // No están chuecos:
  const f = useCurrentFrame();
  return <Stage bokeh={false}><rect width={1080} height={1920} fill="#5a3a6a" />{Array.from({ length: 12 }).map((_, i) => <rect key={i} x={i * 100} width={48} height={1920} fill="#66447a" />)}<circle cx={540} cy={560} r={16} fill="#c8ccd8" {...P} /><g transform={`rotate(${13 + Math.sin(f / 4) * 3},540,560)`}><path d="M540,560 L330,760 M540,560 L750,760" stroke={INK} strokeWidth={9} /><rect x={210} y={750} width={660} height={560} rx={16} fill="#d8a03a" {...P} strokeWidth={11} /><rect x={262} y={802} width={556} height={456} fill="#a8e0ff" {...P} /><Gemelo x={420} y={1000} s={1.35} ojos="normal" boca="plana" /><Gemelo x={660} y={1070} s={1.35} ojos="normal" boca="plana" seed={2} /></g><Tache x={840} y={1400} s={2.2 * pop(f, 10)} /></Stage>;
};
const Carrito: React.FC<{ x: number; y: number; c: string; s?: number; seed?: number; f: number }> = ({ x, y, c, s = 1, seed = 0, f }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}><ellipse cy={104} rx={210} ry={20} fill="#000" opacity={0.3} /><Gemelo x={-6} y={-78} s={0.95} acc="lentes" boca="grande" seed={seed} /><path d="M-200,70 L-200,0 Q-196,-34 -120,-40 L110,-40 Q190,-34 204,20 L204,70 Z" fill={c} {...P} strokeWidth={9} /><path d="M-170,-6 L80,-10" stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.6} /><circle cx={178} cy={14} r={18} fill="#fff6a0" {...P} strokeWidth={5} />{[-116, 116].map((k) => <g key={k} transform={`translate(${k},72)`}><circle r={44} fill="#2a2a3a" {...P} /><circle r={18} fill="#c8ccd8" stroke={INK} strokeWidth={4} /><path d="M-18,0 L18,0" stroke={INK} strokeWidth={4} transform={`rotate(${Math.min(f, 24) * 12})`} /></g>)}</g>
);
const P29: React.FC = () => { // están estacionados en desnivel.
  const f = useCurrentFrame();
  const g = f > 72;
  return (
    <Stage bokeh={false}><Cam cx={540} cy={ip(f, [0, 60], [1080, 1050])} s={ip(f, [0, 60], [1.08, 1])}>
      <rect x={-400} y={-300} width={1880} height={2700} fill="#7a8ab0" />{Array.from({ length: 9 }).map((_, i) => <rect key={i} x={-300 + i * 200} y={-300} width={26} height={2300} fill="#6a7aa0" />)}{[250, 800].map((x) => <g key={x}><path d={`M${x - 90},480 L${x + 90},480 L${x + 230},1200 L${x - 230},1200 Z`} fill="#fff6c0" opacity={0.2} /><rect x={x - 90} y={462} width={180} height={22} rx={8} fill="#fff6c0" {...P} strokeWidth={5} /></g>)}
      <path d="M-400,1080 L520,1080 L620,1330 L1480,1330 L1480,2300 L-400,2300 Z" fill="#4a5068" {...P} strokeWidth={10} /><path d="M-400,1108 L508,1108 M632,1358 L1480,1358" stroke="#ffd23f" strokeWidth={18} strokeDasharray="60 34" />
      <Carrito x={ip(f, [0, 22], [-260, 250])} y={966} c="#e8303f" f={f} s={0.98} /><Carrito x={ip(f, [6, 30], [1340, 820])} y={1216} c="#3f7fe0" f={f} s={0.98} seed={2} />
      {f > 30 && <Palomita x={540} y={900} s={1.7 * pop(f, 32)} />}
      <Persona r={KFIESTA} x={330} y={ip(f, [44, 62], [2300, 1590])} s={0.8} cabeza={{ boca: g ? 'grande' : 'sonrisa', cejas: 'picaro', ojoGuino: g && f < 100 }} {...pose('pulgar', f)} />
    </Cam></Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [96, P2, 'destello'], [118, P3, 'barrido'], [211, P4, 'fundido'], [252, P5, 'zoom'], [317, P6, 'barrido'], [345, P7, 'barrido'], [374, P8, 'empuje'], [442, P9, 'destello'], [478, P10, 'barrido'],
  [557, P11, 'iris'], [669, P12, 'fundido'], [720, P13, 'zoom'], [801, P14, 'iris'], [852, P15, 'empuje'], [884, P16, 'barrido'], [927, P17, 'empuje'], [972, P18, 'fundido'], [1040, P19, 'destello'], [1092, P20, 'zoom'],
  [1134, P21, 'barrido'], [1160, P22, 'zoom'], [1193, P23, 'fundido'], [1233, P24, 'barrido'], [1296, P25, 'barrido'], [1330, P26, 'empuje'], [1373, P27, 'fundido'], [1415, P28, 'barrido'], [1449, P29, 'iris'],
];
const CLAVES = ['normal', 'Sí.', 'parejos.', 'izquierdo', 'poquito', 'roto,', 'cansado,', 'carrera', 'acuerdo.', 'plomería:', 'larga', 'vuelta', 'suben,', 'bajan.', 'elevadores', 'piso.', 'importa?', 'bolita,', 'crece', 'hincha,', 'médico.', 'repente,', 'urgencias:', 'tranquilo.', 'chuecos:', 'desnivel.'];

export const Componente: React.FC = () => (
  <Realce><Caricatura><Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} /></Caricatura></Realce>
);
