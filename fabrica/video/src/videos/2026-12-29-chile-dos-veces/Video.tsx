/**
 * ¿Por qué el chile te arde dos veces? (2026-12-29, segunda tanda). Protagonista: Vale (con la capsaicina, los sensores TRPV1, El Godín, Doña Rosa, el durazno y la Dra. Lupe).
 * Ciencia: la capsaicina activa TRPV1 (sensor de calor, > 43 °C) en la boca y también a la salida, porque no se absorbe toda. Nada explícito: durazno y puerta. Ver fuentes.md.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, INK, SW, Video, PlanoDef, Zzz } from '../../lib/base';
import { REPARTO, Realce, Rasgos, Persona, CabezaPersona, pose, susto, rebote, salto } from '../../lib/Reparto';
import { Consultorio, Posada, Sala, NocheNevada } from '../../lib/Invierno';
import { Cocina } from '../../lib/Lugares';
import { Bano, Parque } from '../../lib/Escenas2';
import { Comedor, Reloj } from '../../lib/Escenarios';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { LaminaDoc } from '../../lib/Anatomia';
import { Pers, Flama, HojaCal } from '../../lib/Piezas';
import { Cerebro } from '../../lib/Cuerpo';
import { Cifra } from '../../lib/Utileria';
import { Megafono, DefsV } from '../../lib/Vientre';
import { DefsS, Villi } from '../../lib/Sidra';
import { DefsH, ChileP, Capsa, MembranaTRP, Pozole } from '../../lib/Chile';
import { DefsT, SentadoTaza, PuertaB } from '../../lib/Trono';
import { DefsC, Durazno, Rollo } from '../../lib/Comezon';
import { DefsF, ColonTunel } from '../../lib/Flota';
import { DefsR, EstEso } from '../../lib/Reflujo';
import { DefsPi, SensorP, BocaMacro, CuerpoRuta, puntoR, PuertaSal, TrenC, TermoP, CascoB, CajaAl, Fichaje } from '../../lib/Picante';
import tiempos from './tiempos.json';

export const TOTAL = 1512;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const R = REPARTO;
const VA: Rasgos = { ...R.deportista, ropa: 'navideno', color: '#2a9a5a', colorS: '#1a7040', color2: '#e8303a', manga: 'larga', extras: ['aros'] };
const VR: Rasgos = { ...VA, piel: '#f08a6a', pielS: '#d0603e', cachete: '#ff3a3a' };
const D: React.FC = () => <><DefsPi /><DefsV /><DefsS /><DefsH /><DefsT /><DefsC /><DefsF /><DefsR /></>;
type F = () => React.ReactElement;
const S: React.FC<{ s0?: number; s1?: number; d?: number; cx?: number; cy?: number; c?: [string, string]; children: React.ReactNode }> = ({ s0 = 1, s1 = 1.08, d = 50, cx = 540, cy = 1070, c, children }) => { const f = useCurrentFrame(); return <Stage bokeh={false} colores={c}><D /><Cam cx={cx} cy={cy} s={ip(f, [0, d], [s0, s1])}>{children}</Cam></Stage>; };
const L: React.FC<{ tono?: 'petroleo' | 'vino' | 'noche' | 'ambar'; s0?: number; s1?: number; d?: number; cy?: number; children: React.ReactNode; fuera?: React.ReactNode }> = ({ tono, s0 = 1, s1 = 1.07, d = 50, cy = 1080, children, fuera }) => { const f = useCurrentFrame(); return <LaminaDoc tono={tono}><D /><Cam cx={540} cy={cy} s={ip(f, [0, d], [s0, s1])}>{children}</Cam>{fuera}</LaminaDoc>; };
const Llamas: React.FC<{ pts: [number, number, number][]; cara?: boolean }> = ({ pts, cara = false }) => { const f = useCurrentFrame(); return <g>{pts.map(([x, y, s], i) => <Flama key={i} x={x} y={y} s={s * (1 + 0.1 * Math.sin(f / 2 + i))} cara={cara} />)}</g>; };

const P1: F = () => { // ¿Por qué el chile te arde
  const f = useCurrentFrame(), z = f >= 22, [dx] = shake(f, 8);
  if (!z) return <Stage bokeh={false}><D /><Cam cx={540} cy={ip(f, [6, 22], [1010, 960])} s={ip(f, [0, 10, 22], [1.05, 1.14, 2.4])}><Posada piso={1560}><Persona r={VA} x={540} y={1080} s={1.12} cabeza={{ boca: 'bostezo', cejas: 'arriba', mira: [0.4, 0.8] }} brazoI={pose('jarras').brazoI} brazoD={{ e: [260, 120], m: [150, -20], mano: 'puño' }} /><ChileP x={660} y={960} s={0.42} r={70} /></Posada></Cam></Stage>;
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1070} s={ip(f, [22, 46], [1.12, 1])}><g transform={`translate(${dx},0)`}><BocaMacro rojo={1}><ChileP x={540} y={1330} s={1.15} r={Math.sin(f / 3) * 8} /></BocaMacro></g><Llamas pts={[[180, 1060, 1.5], [900, 1060, 1.5]]} /><Impacto x={540} y={1100} t={(f - 22) / 15} r={600} c="#fff27a" /></Cam></Stage>;
};
const P2: F = () => { // dos veces?
  const f = useCurrentFrame();
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1070} s={ip(f, [0, 42], [1, 1.05])}><rect x={-300} y={-300} width={1700} height={1360} fill="#e8602a" /><rect x={-300} y={1060} width={1700} height={1500} fill="#3a7ac8" />
    <Llamas pts={[[120, 900, 1.4], [960, 900, 1.4]]} /><g transform="translate(600,760) scale(1.12)"><CabezaPersona r={VR} boca="abierta" cejas="preocupado" mira={[0, 0.3]} sudor={1} /></g><Cifra x={210} y={760} texto="1" s={1.1 * pop(f, 2)} />
    <Llamas pts={[[400, 1500, 1.5], [860, 1500, 1.5]]} /><Durazno x={620} y={1390} s={0.86} ojos="susto" boca="grande" rojo={0.9} /><Cifra x={210} y={1430} texto="2" s={1.1 * pop(f, 12)} /><rect x={-300} y={1040} width={1700} height={34} fill="#fff" {...P} strokeWidth={12} /></Cam></Stage>;
};
const P3: F = () => { // Porque tu cuerpo tiene sensores de picante
  const f = useCurrentFrame();
  return <L tono="noche" d={62} s0={0.98} s1={1.06}><CuerpoRuta arriba={pop(f, 32)} abajo={pop(f, 42)} t={lin(f, [0, 60], [0, 1])} /></L>;
};
const P4: F = () => { // en la entrada...
  const f = useCurrentFrame();
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1070} s={ip(f, [0, 36], [1.1, 1])}><BocaMacro rojo={0.3}>{[[300, 1380], [540, 1300], [780, 1380]].map(([x, y], i) => <SensorP key={i} x={x} y={y} s={0.56 * pop(f, 2 + i * 4)} alarma={f > 18 ? 1 : 0} ojos="feliz" boca="grande" brazos="saluda" />)}</BocaMacro></Cam></Stage>;
};
const P5: F = () => { // y en la salida.
  const f = useCurrentFrame();
  return <S d={40} s0={0.98} s1={1.08}><PuertaSal><SensorP x={170} y={1420} s={0.72 * pop(f, 6)} alarma={f > 18 ? 1 : 0} ojos="normal" boca="sonrisa" brazos="saluda" mira={[0.5, 0]} /><SensorP x={910} y={1420} s={0.72 * pop(f, 10)} alarma={f > 18 ? 1 : 0} ojos="normal" boca="sonrisa" brazos="saluda" mira={[-0.5, 0]} /></PuertaSal></S>;
};
const P6: F = () => { // El culpable se llama capsaicina.
  const f = useCurrentFrame(), fl = f > 24 && f < 29 ? 0.7 : f > 48 && f < 53 ? 0.6 : 0;
  return <S d={76} s0={1} s1={1.16} cy={1060}><Fichaje><ChileP x={170} y={1290} s={1.05} r={-6} /><Capsa x={510} y={1090} s={ip(f, [0, 14], [1, 2.3])} ojos={f > 40 ? 'enojo' : 'normal'} boca="sonrisa" /><g transform="translate(560,1430)"><rect x={-240} y={-80} width={480} height={170} rx={20} fill="#1a2036" {...P} strokeWidth={14} />{Array.from({ length: 11 }).map((_, i) => <rect key={i} x={-190 + i * 36} y={-40} width={i % 3 ? 12 : 22} height={90} fill="#fff" />)}</g></Fichaje><rect x={-300} y={-300} width={1700} height={2700} fill="#fff" opacity={fl} /></S>;
};
const P7: F = () => { // En tu boca,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><D /><Cam cx={540} cy={ip(f, [0, 28], [1000, 1180])} s={ip(f, [0, 28], [1, 1.35])}><BocaMacro rojo={0.35}><Capsa x={540} y={ip(f, [0, 18], [700, 1290])} s={1.25} r={ip(f, [0, 18], [-120, 0])} boca="grande" /></BocaMacro></Cam></Stage>;
};
const P8: F = () => { // abraza un sensor
  const f = useCurrentFrame(), k = ip(f, [0, 16], [1200, 470]);
  return <S d={30} s0={1.02} s1={1.18} c={['#6a2a8a', '#180828']}><MembranaTRP y0={1320} xs={[]} /><SensorP x={600} y={1150} s={1.65} ojos="susto" boca="o" mira={[-0.8, 0]} alarma={f > 14 ? 1 : 0} /><g transform="translate(0,0)"><Capsa x={k - 160} y={1230} s={1.7} ojos="feliz" boca="grande" />{f > 12 && <g fill="none" strokeLinecap="round"><path d="M390,1290 Q600,1400 860,1240" stroke={INK} strokeWidth={62} /><path d="M390,1290 Q600,1400 860,1240" stroke="#ff8a3a" strokeWidth={42} /></g>}</g></S>;
};
const P9: F = () => { // que normalmente detecta calor,
  const f = useCurrentFrame(), v = ip(f, [6, 40], [0.25, 0.86]);
  return <L tono="ambar" d={60} fuera={<Callout x={330} y={760} tx={440} ty={620} t="43 °C o más" s={1.8} o={lin(f, [30, 36], [0, 1])} />}><TermoP x={280} y={1250} s={1.25} v={v} ojos={v > 0.7 ? 'susto' : 'normal'} boca={v > 0.7 ? 'o' : 'plana'} /><SensorP x={740} y={1200} s={1.2} alarma={v > 0.7 ? 1 : 0} ojos={v > 0.7 ? 'enojo' : 'normal'} boca={v > 0.7 ? 'grande' : 'plana'} mira={[-0.7, 0]} brazos="jarras" /></L>;
};
const P10: F = () => { // y tu cerebro grita:
  const f = useCurrentFrame(), [dx, dy] = shake(f, 9);
  return <S d={40} s0={1} s1={1.1} c={['#ff5a3a', '#4a0818']}><g transform={`translate(${380 + dx},${1120 + dy}) scale(1.5)`}><Cerebro ojos="enojo" boca="grande" /><CascoB x={0} y={-130} s={0.9} /></g><Megafono x={700} y={1190} s={1.6} r={-10} /></S>;
};
const P11: F = () => { // ¡incendio!
  const f = useCurrentFrame(), [dx] = shake(f, 14);
  return <S d={40} s0={1.05} s1={1.2} cy={1040}><Comedor mesaY={1560} hora={0.4}><g transform={`translate(${540 + dx},900) scale(1.5)`}><CabezaPersona r={VR} boca="abierta" cejas="preocupado" mira={[0, 0.7]} sudor={1} parpadea={false} /></g></Comedor><Llamas pts={[[540, 1420, 2.2]]} cara /><Llamas pts={[[190, 1480, 2.1], [890, 1480, 2.1]]} /></S>;
};
const P12: F = () => { // Luego te la tragas,
  const f = useCurrentFrame();
  return <L tono="petroleo" d={40} s0={1.02} s1={1.1}><EstEso abre={ip(f, [6, 20], [0.1, 1])} ojos="susto" boca="o" /><Capsa x={560 + Math.sin(f / 4) * 14} y={ip(f, [0, 38], [480, 1090])} s={1.1} r={f * 5} boca="grande" /></L>;
};
const P13: F = () => { // pero tu intestino no la absorbe toda.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1070} s={ip(f, [0, 70], [1.08, 1])}><Villi>{[0, 1, 2].map((i) => { const k = ip(f, [10 + i * 8, 34 + i * 8], [0, 1]); return <Capsa key={i} x={150 + i * 390} y={620 + k * 930} s={0.72} boca="o" ojos="susto" seed={i} />; })}{[0, 1, 2, 3].map((i) => <Capsa key={'b' + i} x={((i * 330 + f * 9) % 1500) - 200} y={580 + (i % 2) * 130} s={0.95} boca="grande" seed={i + 4} />)}</Villi></Cam><Callout x={760} y={1000} tx={690} ty={1615} t="Vellosidades" s={1.25} o={lin(f, [6, 12], [0, 1])} /></Stage>;
};
const P14: F = () => { // Una parte sigue de polizón,
  const f = useCurrentFrame(), a = Math.abs(Math.sin(f / 9));
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1070} s={ip(f, [0, 50], [1, 1.06])}><ColonTunel a={600} b={1480}><TrenC x={552} y={1240} s={0.98} vel={0.6}><Capsa x={0} y={-20 - a * 60} s={1.25} ojos="normal" boca="sonrisa" /></TrenC></ColonTunel></Cam></Stage>;
};
const P15: F = () => { // y hasta puede acelerar el viaje.
  const f = useCurrentFrame(), [dx] = shake(f, 7);
  return <Stage bokeh={false}><D /><Cam cx={540} cy={1070} s={ip(f, [0, 56], [1.1, 1])}><ColonTunel a={600} b={1480} aprieta={0.8}>{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${((i * 337 - f * 70) % 1900 + 1900) % 1900 - 400},${680 + i * 84} l280,0`} stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.6} />)}<TrenC x={500 + dx + ip(f, [0, 50], [-60, 120])} y={1240} s={1.02} r={-3} vel={2.6} ojos="susto" boca="grande"><Capsa x={0} y={-90} s={1.25} boca="grande" /></TrenC></ColonTunel></Cam></Stage>;
};
const P16: F = () => { // Al final llega a la última puerta,
  const f = useCurrentFrame();
  return <S d={64} s0={0.98} s1={1.06} cy={985}><PuertaSal><Capsa x={ip(f, [0, 34], [-160, 440])} y={1430} s={1.7} ojos={f > 34 ? 'normal' : 'feliz'} boca="sonrisa" /></PuertaSal></S>;
};
const P17: F = () => { // que tiene los mismos sensores.
  const f = useCurrentFrame();
  return <L tono="vino" d={56} s0={1} s1={1.08}>{[300, 780].map((x, i) => <g key={x}><rect x={x - 220} y={600} width={440} height={960} rx={50} fill={i ? '#ff9ab0' : '#ffc88a'} {...P} strokeWidth={15} /><SensorP x={x} y={900} s={0.92 * pop(f, 2 + i * 8)} ojos="normal" boca="sonrisa" mira={[i ? -0.8 : 0.8, 0]} brazos="jarras" /></g>)}<g transform="translate(300,1370) scale(0.7)"><CabezaPersona r={VA} boca="bostezo" /></g><Durazno x={780} y={1370} s={0.56} ojos="normal" boca="o" /><Cifra x={540} y={1130} texto="=" s={1.05 * pop(f, 20)} /></L>;
};
const P18: F = () => { // Y ahí...
  const f = useCurrentFrame();
  return <S d={28} s0={1.02} s1={1.14}><Bano vapor={false} lavaboY={2500}><SentadoTaza x={540} y={1330} s={0.98} pantalon="#3a5ab0" piel={VA.piel}><Persona r={VA} x={540} y={1010} s={0.86} cabeza={{ boca: 'plana', cejas: 'arriba', mira: [0, 0.9], parpadea: false }} brazoI={{ e: [-240, 210], m: [-110, 330], mano: 'puño' }} brazoD={{ e: [240, 210], m: [110, 330], mano: 'puño' }} /></SentadoTaza></Bano></S>;
};
const P19: F = () => { // segundo incendio.
  const f = useCurrentFrame(), [dx] = shake(f, 13);
  return <S d={44} s0={1.12} s1={1}><Bano vapor={false} lavaboY={2500}><Llamas pts={[[190, 1300, 2.3], [890, 1300, 2.3], [330, 1130, 1.6], [750, 1130, 1.6]]} /><g transform={`translate(${dx},${-Math.abs(Math.sin(f / 2.4)) * 30})`}><SentadoTaza x={540} y={1330} s={0.98} pantalon="#3a5ab0" piel={VR.piel} tiembla={1}><Persona r={VR} x={540} y={1010} s={0.86} cabeza={{ boca: 'abierta', cejas: 'preocupado', mira: [0, -0.4], sudor: 1, parpadea: false }} {...pose('celebra', f)} /></SentadoTaza></g><Llamas pts={[[250, 1640, 1.6], [830, 1640, 1.6]]} cara /></Bano></S>;
};
const P20: F = () => { // Tranquilo: no te estás quemando,
  const f = useCurrentFrame(), v = ip(f, [30, 46], [0.86, 0.42]);
  return <S d={64} s0={1} s1={1.08}><Consultorio piso={1600}><Pers r={R.doctora} x={350} y={1110} s={1} pantalon="#3a4a5a" cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0.6, 0.2] }} {...pose('ok', f)} mov={rebote(f, 1, 0.5)} /><TermoP x={850} y={1160} s={1.02} v={v} ojos={v < 0.5 ? 'feliz' : 'susto'} boca={v < 0.5 ? 'sonrisa' : 'o'} /></Consultorio></S>;
};
const P21: F = () => { // es una falsa alarma.
  const f = useCurrentFrame(), on = f < 26;
  return <S d={48} c={on ? ['#c8303a', '#3a0814'] : ['#3a8a6a', '#062a20']}><Sala piso={1600}><CajaAl x={350} y={1050} s={1.12} on={on} ojos={on ? 'susto' : 'cerrados'} boca={on ? 'grande' : 'plana'} /><Pers r={R.tono} x={810} y={1130} s={0.95} pantalon="#d8a02a" cabeza={{ boca: 'plana', cejas: 'cansado', mira: [-0.8, 0] }} {...pose('encoge', f)} /><CascoB x={810} y={800} s={1.06} /></Sala></S>;
};
const P22: F = () => { // Y si comes picante seguido,
  const f = useCurrentFrame();
  return <S d={52}><Cocina barraY={1540}><Persona r={R.abuela} x={540} y={1120} s={1.08} cabeza={{ boca: 'mastica', cejas: 'normal', mira: [0.4, 0.4] }} {...pose('pulgar', f)} mov={rebote(f, 1, 0.5)} /><rect x={-300} y={1500} width={1700} height={80} fill="#c87a3a" {...P} strokeWidth={14} />{[0, 1, 2, 3, 4].map((i) => <ChileP key={i} x={130 + i * 205} y={1410} s={0.62 * pop(f, 4 + i * 4)} r={-10 + i * 5} ojos={i % 2 ? 'susto' : 'normal'} boca="o" />)}</Cocina></S>;
};
const P23: F = () => { // esos sensores podrían acostumbrarse.
  const f = useCurrentFrame(), k = f > 20;
  return <L tono="petroleo" d={70}><rect x={-300} y={1500} width={1700} height={900} fill="#e8607a" {...P} strokeWidth={15} />{[250, 540, 830].map((x, i) => <SensorP key={x} x={x} y={1300} s={0.78} ojos={k ? 'sueño' : 'enojo'} boca={k ? 'sonrisa' : 'grande'} alarma={k ? 0 : 0.7} lentes={k && i === 1} gorro={k && i !== 1} brazos={i === 1 ? 'jarras' : 'no'} />)}{k && <><Zzz x={290} y={1010} s={1.6} /><Zzz x={870} y={1010} s={1.6} /></>}<Capsa x={540} y={760} s={1.15} ojos="susto" boca={k ? 'triste' : 'grande'} /></L>;
};
const P24: F = () => { // Normalmente se pasa en un día.
  const f = useCurrentFrame();
  return <S d={54}><Parque camino={1600}><Reloj x={320} y={960} r={235} hora={lin(f, [0, 44], [0, 24])} ojos="feliz" /><Durazno x={760} y={1370} s={0.95} ojos={f > 30 ? 'feliz' : 'susto'} boca={f > 30 ? 'grande' : 'triste'} rojo={lin(f, [6, 40], [0.95, 0])} /><Cifra x={790} y={840} texto="24 h" s={0.8 * pop(f, 26)} /></Parque></S>;
};
const P25: F = () => { // Pero si dura varios días,
  const f = useCurrentFrame();
  return <S d={52} c={['#e86a2a', '#4a1408']}>{[0, 1, 2, 3].map((i) => <HojaCal key={i} x={290 + (i % 2) * 500} y={800 + Math.floor(i / 2) * 540} s={1.6 * pop(f, i * 7, 14, 260)} r={i % 2 ? 4 : -4} c={['#e8453a', '#ffb03a', '#3fae7a', '#8a5ae0'][i]}><Durazno x={0} y={20} s={0.24} ojos="susto" boca="triste" rojo={0.9} hoja={false} /></HojaCal>)}</S>;
};
const P26: F = () => { // hay sangre
  const f = useCurrentFrame();
  return <S d={24}><Bano vapor={false} lavaboY={1800}><Rollo x={470} y={1080} s={1.7} ojos="susto" boca="triste" tira={0.9} />{[[790, 1230, 1.1], [765, 1320, 0.7], [820, 1345, 0.55]].map(([x, y, s], i) => <circle key={i} cx={x} cy={y} r={34 * s * pop(f, 3 + i * 3)} fill="#e8203a" stroke="#8a0a1a" strokeWidth={6} />)}</Bano></S>;
};
const P27: F = () => { // o fiebre,
  const f = useCurrentFrame();
  return <S d={28} c={['#c8303a', '#3a0814']}><g transform="translate(420,1130) scale(1.6)"><CabezaPersona r={VR} boca="ondulada" cejas="preocupado" parpado={0.4} sudor={1} ojeras={1} /></g><TermoP x={860} y={1130} s={1} v={ip(f, [0, 14], [0.4, 0.95])} ojos="susto" boca="o" /></S>;
};
const P28: F = () => { // ve al médico.
  const f = useCurrentFrame();
  return <S d={36}><Consultorio piso={1580}><Pers r={R.ramiro} x={300} y={1080} s={0.98} pantalon="#3a4a5a" cabeza={{ boca: 'sonrisa', mira: [0.8, 0] }} {...pose('pulgar', f)} /><Pers r={VA} x={800} y={1100} s={0.95} pantalon="#3a5ab0" cabeza={{ boca: 'sonrisa', mira: [-0.8, 0] }} mov={rebote(f, 1, 0.5)} /></Consultorio></S>;
};
const P29: F = () => { // Así que ya sabes:
  const f = useCurrentFrame();
  return <S d={42} s0={1} s1={1.14} cy={1030}><NocheNevada suelo={1600} muneco={false}><Persona r={VA} x={540} y={1130} s={1.22} cabeza={{ boca: 'sonrisa', cejas: 'picaro', ojoGuino: f > 16 }} {...pose('señala', f)} mov={rebote(f, 1, 0.5)} /></NocheNevada></S>;
};
const P30: F = () => { // el pozole pica al llegar...
  const f = useCurrentFrame();
  return <S d={60} s0={1} s1={1.1}><Comedor mesaY={1420} hora={0.4}><Persona r={VR} x={540} y={1060} s={1.02} cabeza={{ boca: f > 20 ? 'abierta' : 'grande', cejas: f > 20 ? 'preocupado' : 'arriba', mira: [0, 0.8], sudor: f > 20 ? 1 : 0 }} brazoI={pose('jarras').brazoI} brazoD={pose('jarras').brazoD} mov={susto(f, 20)} /></Comedor><Pozole x={540} y={1440} s={1.45} />{f > 20 && <Llamas pts={[[170, 1150, 1.6], [910, 1150, 1.6]]} />}</S>;
};
const P31: F = () => { // y se despide al salir.
  const f = useCurrentFrame(), w = Math.sin(f / 3) * 24;
  return <S d={90} s0={1} s1={1.14} cy={1090}><Bano vapor={false} lavaboY={2500}><rect x={-300} y={1610} width={1700} height={800} fill="#2a4a6a" {...P} strokeWidth={14} /><PuertaB x={760} y={1060} s={0.98} c="#ff9a5a" abre={0.85} /><Capsa x={720} y={1080 - Math.abs(Math.sin(f / 5)) * 40} s={1.5} ojos="feliz" boca="grande" /><g fill="none" strokeLinecap="round"><path d={`M850,1050 Q930,1000 ${930 + w},900`} stroke={INK} strokeWidth={46} /><path d={`M850,1050 Q930,1000 ${930 + w},900`} stroke="#ff8a3a" strokeWidth={28} /></g><circle cx={930 + w} cy={888} r={36} fill="#ff8a3a" {...P} strokeWidth={9} /><Durazno x={290} y={1370} s={0.98} ojos="susto" boca="triste" rojo={0.95} mira={[0.8, -0.2]} /><Llamas pts={[[110, 1180, 0.9], [470, 1180, 0.9]]} /></Bano></S>;
};

const PLANOS: PlanoDef[] = [
  [0, P1], [44, P2, 'destello'], [75, P3, 'zoom'], [136, P4, 'zoom'], [172, P5, 'empuje'], [212, P6, 'barrido'], [291, P7, 'zoom'], [320, P8, 'zoom'], [346, P9, 'iris'], [405, P10, 'destello'],
  [442, P11, 'zoom'], [480, P12, 'empuje'], [519, P13, 'zoom'], [593, P14, 'barrido'], [643, P15, 'barrido'], [701, P16, 'fundido'], [765, P17, 'iris'], [822, P18, 'barrido'], [849, P19, 'destello'], [893, P20, 'fundido'],
  [956, P21, 'barrido'], [1004, P22, 'empuje'], [1054, P23, 'zoom'], [1126, P24, 'iris'], [1181, P25, 'destello'], [1232, P26, 'barrido'], [1251, P27, 'zoom'], [1277, P28, 'barrido'], [1313, P29, 'iris'], [1352, P30, 'zoom'], [1410, P31, 'destello'],
];
const CLAVES = ['chile', 'dos', 'sensores', 'entrada', 'salida', 'capsaicina', 'abraza', 'calor', 'incendio', 'tragas', 'absorbe', 'polizón', 'acelerar', 'puerta', 'mismos', 'falsa', 'seguido', 'acostumbrarse', 'día', 'varios', 'sangre', 'fiebre', 'médico', 'pozole', 'despide'];
export const Componente: React.FC = () => <Realce><Caricatura><Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} /></Caricatura></Realce>;
