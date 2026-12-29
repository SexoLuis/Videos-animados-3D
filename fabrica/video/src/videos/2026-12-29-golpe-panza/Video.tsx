/**
 * ¿Por qué un golpe en los testículos te duele hasta la panza? (2026-12-29). Protagonista: Diego (con los «gemelos», el balón, el cerebro cartero, el hielo y la Dra. Lupe).
 * Ciencia: los testículos se forman en el abdomen, junto a los riñones, y conservan su inervación (T10): dolor referido. Todo con metáforas, nada explícito. Ver fuentes.md.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, INK, SW, Video, PlanoDef, Gota } from '../../lib/base';
import { REPARTO, Realce, Rasgos, Persona, CabezaPersona, pose, susto, rebote } from '../../lib/Reparto';
import { Consultorio, Sala, NocheNevada } from '../../lib/Invierno';
import { Cocina, Oficina } from '../../lib/Lugares';
import { Parque, RayoDolor, Bano } from '../../lib/Escenas2';
import { Recamara, Reloj } from '../../lib/Escenarios';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { LaminaDoc, camViaje } from '../../lib/Anatomia';
import { Pers, Flechota } from '../../lib/Piezas';
import { Cerebro, Estomago } from '../../lib/Cuerpo';
import { Gemelo } from '../../lib/Gemelos';
import { Hospital } from '../../lib/Mujeres';
import { Megafono, DefsV } from '../../lib/Vientre';
import { DefsR, Crono, Ambulancia } from '../../lib/Reflujo';
import { BurbujaSueno } from '../../lib/Utileria';
import { DefsBz, BalonP, TorsoMapa, posG, CableG, MedulaT, TelefonoP, HieloP, Barquito, Carrete, Enchufe, Contacto, CubetaB, DolorMetro, SobreDir, BebePanza } from '../../lib/Balonazo';
import tiempos from './tiempos.json';

export const TOTAL = 1477;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const R = REPARTO;
const DI: Rasgos = { ...R.diego, ropa: 'playera', color: '#ff5a3a', colorS: '#d0381e', manga: 'corta', extras: [] };
const DV: Rasgos = { ...DI, piel: '#c4d08a', pielS: '#9aa864', cachete: '#8aa860' };
const DP: Rasgos = { ...DI, gorra: undefined, gorraLogo: undefined, color: '#6ec8ff', colorS: '#4aa4e0' };
const D: React.FC = () => <><DefsBz /><DefsV /><DefsR /></>;
type F = () => React.ReactElement;
const S: React.FC<{ s0?: number; s1?: number; d?: number; cx?: number; cy?: number; c?: [string, string]; children: React.ReactNode }> = ({ s0 = 1, s1 = 1.08, d = 50, cx = 540, cy = 1070, c, children }) => { const f = useCurrentFrame(); return <Stage bokeh={false} colores={c}><D /><Cam cx={cx} cy={cy} s={ip(f, [0, d], [s0, s1])}>{children}</Cam></Stage>; };
const L: React.FC<{ tono?: 'petroleo' | 'vino' | 'noche' | 'ambar'; s0?: number; s1?: number; d?: number; cy?: number; children: React.ReactNode; fuera?: React.ReactNode }> = ({ tono, s0 = 1, s1 = 1.07, d = 50, cy = 1080, children, fuera }) => { const f = useCurrentFrame(); return <LaminaDoc tono={tono}><D /><Cam cx={540} cy={cy} s={ip(f, [0, d], [s0, s1])}>{children}</Cam>{fuera}</LaminaDoc>; };
const Rayos: React.FC<{ x: number; y: number; n?: number; q?: number; s?: number }> = ({ x, y, n = 6, q = 250, s = 1.1 }) => <g>{Array.from({ length: n }).map((_, i) => { const a = (i / n) * 6.283 - 1.57; return <RayoDolor key={i} x={x + Math.cos(a) * q} y={y + Math.sin(a) * q} s={s} r={(a * 180) / Math.PI + 90} />; })}</g>;
const PANZA = { brazoI: { e: [-250, 210] as [number, number], m: [-40, 300] as [number, number], mano: 'abierta' as const, rot: 70 }, brazoD: { e: [250, 210] as [number, number], m: [40, 330] as [number, number], mano: 'abierta' as const, rot: -70 } };

const P1: F = () => { // ¿Por qué un golpe en los testículos
  const f = useCurrentFrame(), k = lin(f, [0, 18], [0, 1]), z = f > 18, [dx, dy] = shake(f, z && f < 34 ? 20 : 0);
  if (!z) return <Stage bokeh={false}><D /><Cam cx={540} cy={1070} s={ip(f, [0, 18], [1, 1.16])}><Parque camino={1600}><Pers r={DI} x={540} y={980} s={0.92} pantalon="#2f4a9a" cabeza={{ boca: 'o', cejas: 'arriba', mira: [0.4, 1], parpadea: false }} {...pose('encoge', f)} mov={susto(f, 6)} /></Parque><BalonP x={1180 - k * 600} y={620 + k * 800} s={1.5 - k * 0.6} r={f * 26} fuego cara={k < 0.9} /></Cam></Stage>;
  return <L tono="vino" d={60}><g transform={`translate(${dx},${dy})`}><Gemelo x={320} y={1160} s={2.1 + 0.1 * Math.sin(f / 2)} ojos="susto" boca="o" tiembla={3} r={-14} /><Gemelo x={780} y={1180} s={2.1} ojos="susto" boca="o" tiembla={3} r={14} seed={2} /><BalonP x={540} y={ip(f, [18, 28], [960, 860])} s={1.25} r={f * 9} /></g><Impacto x={540} y={1060} t={(f - 18) / 16} r={560} c="#fff27a" /></L>;
};
const P2: F = () => { // te duele hasta la panza?
  const f = useCurrentFrame(), [dx] = shake(f, 7);
  return <S d={56} s0={1.02} s1={1.12} cy={1060} c={['#ff7a3a', '#5a1208']}><Parque camino={1650}><Persona r={DI} x={540 + dx} y={1130} s={1.06} inclina={-4} cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [0, 0.9], sudor: 1, parpadea: false }} {...PANZA} /><circle cx={540} cy={1440} r={150 + Math.sin(f / 2) * 22} fill="#ff3a2a" opacity={0.42} /><Rayos x={540} y={1430} q={260} n={7} s={0.95} /></Parque></S>;
};
const P3: F = () => { // Porque nacieron ahí arriba,
  const f = useCurrentFrame();
  return <LaminaDoc tono="noche"><D /><Cam {...camViaje(f, [[0, 540, 1100, 0.86], [26, 540, 990, 1.22], [60, 540, 980, 1.3]])}><TorsoMapa baja={0} nervios={lin(f, [6, 12], [0, 1])} crece={pop(f, 5)} ojos="feliz" boca="grande" />{[-1, 1].map((g) => <Flechota key={g} x={540 + g * 300} y={1190} r={180} s={0.9 * pop(f, 14)} />)}</Cam></LaminaDoc>;
};
const P4: F = () => { // y nunca cambiaron de cableado.
  const f = useCurrentFrame();
  return <S d={66}><Sala piso={1660}><g transform="translate(0,60)"><Contacto x={540} y={690} s={1.2} prende={0.5 + 0.5 * Math.sin(f / 4)} /><CableG d="M500,780 Q240,900 330,1060 T300,1240" w={34} pulso /><CableG d="M580,780 Q840,900 750,1060 T780,1240" w={34} pulso /><Enchufe x={540} y={790} s={1.05} /><Gemelo x={300} y={1380} s={1.8} ojos="normal" boca="plana" mira={[0.6, -1]} /><Gemelo x={780} y={1380} s={1.8} ojos="feliz" boca="sonrisa" seed={2} /></g></Sala></S>;
};
const P5: F = () => <S d={40} s0={0.92} s1={1.04} c={['#8a3a7a', '#1a0a26']}><BebePanza s={1.02} /></S>; // Antes de que nacieras,
const P6: F = () => { // se formaron en tu abdomen,
  const f = useCurrentFrame();
  return <LaminaDoc tono="petroleo"><D /><Cam cx={540} cy={1010} s={ip(f, [0, 50], [1.35, 1.12])}><TorsoMapa baja={0} nervios={0} crece={pop(f, 10)} ojos="sueño" boca="bostezo" acc="gorro" ojosR="normal" />{[-1, 1].map((g) => <Impacto key={g} x={540 + g * 140} y={985} t={(f - 11) / 15} r={170} c="#fff27a" />)}</Cam></LaminaDoc>;
};
const P7: F = () => { // cerca de los riñones.
  const f = useCurrentFrame();
  return <L tono="ambar" s0={1.55} s1={1.62} cy={900} fuera={<><Callout x={215} y={810} tx={290} ty={590} t="Riñón" s={1.8} o={lin(f, [8, 14], [0, 1])} /></>}><TorsoMapa baja={0} nervios={1} ojos="feliz" boca="grande" ojosR="feliz" /></L>;
};
const P8: F = () => { // Luego bajaron,
  const f = useCurrentFrame(), b = ip(f, [3, 30], [0, 1]);
  return <LaminaDoc tono="noche"><D /><Cam cx={540} cy={1010 + b * 210} s={1.12}><TorsoMapa baja={b} ojos="susto" boca="grande" /><g opacity={0.8}>{[-1, 1].map((g) => { const [x, y] = posG(g, b); return [-40, 0, 40].map((q) => <path key={g + '' + q} d={`M${x + q},${y - 120} l0,-${70 + Math.abs(q)}`} stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={f < 26 ? 0.8 : 0} />); })}</g></Cam></LaminaDoc>;
};
const P9: F = () => { // estirando sus nervios
  const f = useCurrentFrame(), k = lin(f, [0, 44], [0, 1]), y = 1180 + k * 180;
  return <L tono="vino" d={44}><path d="M-100,440 L1180,440 L1180,620 Q540,700 -100,620 Z" fill="#f4ecd8" {...P} strokeWidth={15} />{[320, 760].map((x, i) => <g key={x}><CableG d={`M${x},620 Q${x + (i ? 1 : -1) * 130 * (1 - k)},${820 + k * 40} ${x},${y - 150}`} w={44 - k * 14} pulso /><Gemelo x={x} y={y} s={1.75} ojos="enojo" boca="plana" acc="banda" seed={i} />{f % 10 < 5 && <Gota x={x + 170} y={y - 90} s={2} />}<Flechota x={x} y={y + 230} s={0.8} /></g>)}</L>;
};
const P10: F = () => { // como una extensión.
  const f = useCurrentFrame(), k = lin(f, [0, 34], [0, 1]);
  return <S d={48}><Cocina barraY={1560}><Carrete x={330} y={1260} s={1.12} /><CableG d={`M480,1080 Q${640 + k * 60},${820 - k * 60} ${700 + k * 90},1000 T${820},${1180}`} w={30} c="#ff8a2a" /><Enchufe x={820} y={1240} s={1.35} r={176 + Math.sin(f / 4) * 8} /><Contacto x={840} y={760} s={1} prende={0.6} /></Cocina></S>;
};
const P11: F = () => { // Por eso, cuando llega el balonazo,
  const f = useCurrentFrame(), k = ip(f, [0, 56], [0.35, 1.9]);
  return <Stage bokeh={false} colores={['#3a8ad8', '#0a1a4e']}><D /><Cam cx={540} cy={1060} s={1}><g transform={`rotate(${f * 0.8},540,1080)`} opacity={0.4}>{Array.from({ length: 14 }).map((_, i) => <path key={i} d="M540,1080 L480,-500 L600,-500 Z" fill="#fff" transform={`rotate(${i * 25.7},540,1080)`} />)}</g><path d="M-100,1500 L1180,1500 L1180,2300 L-100,2300 Z" fill="#3fae4a" {...P} strokeWidth={15} /><path d="M150,1500 L150,820 L930,820 L930,1500" stroke={INK} strokeWidth={50} fill="none" strokeLinejoin="round" /><path d="M150,1500 L150,820 L930,820 L930,1500" stroke="#fff" strokeWidth={30} fill="none" strokeLinejoin="round" />{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${220 + i * 80},836 L${220 + i * 80},1494 M164,${880 + i * 72} L916,${880 + i * 72}`} stroke="#fff" strokeWidth={5} opacity={0.5} />)}<BalonP x={540 + Math.sin(f / 5) * 26} y={1120} s={k} r={Math.sin(f / 6) * 14} fuego boca="grande" /></Cam></Stage>;
};
const P12: F = () => { // la alarma entra
  const f = useCurrentFrame(), on = Math.floor(f / 4) % 2, [dx] = shake(f, 9);
  return <L tono="vino" d={34}><CableG d="M540,1180 Q300,900 540,760 T540,420" w={54} pulso c={on ? '#ff7a4a' : '#ffd45a'} /><Gemelo x={540 + dx} y={1330} s={2.7} ojos="susto" boca="grande" tiembla={2} />{[190, 890].map((x, i) => <g key={x} transform={`translate(${x},900)`}><path d="M0,-30 L-240,-420 L240,-420 Z" fill={on ? '#ff3a2a' : '#ffb03a'} opacity={0.35} transform={`rotate(${f * 9 + i * 180})`} /><path d="M-84,40 Q-84,-100 0,-104 Q84,-100 84,40 Z" fill={on ? '#ff3a2a' : '#a01a1a'} {...P} strokeWidth={13} /><rect x={-110} y={36} width={220} height={54} rx={18} fill="#3a4060" {...P} strokeWidth={12} /></g>)}</L>;
};
const P13: F = () => { // por la línea del abdomen.
  const f = useCurrentFrame();
  return <L tono="noche" s0={1} s1={1.05} d={52} fuera={<Callout x={690} y={880} tx={735} ty={620} t="T10" s={2} o={lin(f, [12, 18], [0, 1])} />}><MedulaT k={1} /><g transform="translate(230,1500) scale(0.95)"><Estomago ojos="susto" boca="o" /></g><Gemelo x={850} y={1500} s={1.35} ojos="susto" boca="grande" tiembla={2} /></L>;
};
const P14: F = () => { // Tu cerebro lee la dirección vieja
  const f = useCurrentFrame();
  return <S d={56} s0={1} s1={1.16} cy={1080}><Oficina mesaY={1540} silla={false}><g transform={`translate(540,${980 + Math.sin(f / 6) * 8}) scale(1.55)`}><Cerebro ojos="normal" boca="plana" mira={[0, 1]} patas={0} /><g fill="none" stroke={INK} strokeWidth={13}><circle cx={-56} cy={10} r={46} /><circle cx={56} cy={10} r={46} /></g></g></Oficina><SobreDir x={540} y={1460} s={1.15 * pop(f, 3)} r={-4 + Math.sin(f / 7) * 3} /></S>;
};
const P15: F = () => { // y grita:
  const f = useCurrentFrame(), [dx, dy] = shake(f, 10);
  return <S d={24} s0={1.05} s1={1.3} c={['#ff5a4a', '#4a0818']}><g transform={`translate(${380 + dx},${1160 + dy}) scale(1.75)`}><Cerebro ojos="enojo" boca="grande" /></g><Megafono x={720} y={1230} s={2} r={-12} /></S>;
};
const P16: F = () => { // ¡emergencia en la panza!
  const f = useCurrentFrame(), on = Math.floor(f / 5) % 2;
  return <S d={56} s0={0.98} s1={1.1} cy={1040}><rect x={-300} y={-300} width={1700} height={2700} fill={on ? '#7a1020' : '#3a0a18'} /><rect x={110} y={470} width={860} height={1130} rx={60} fill="#22283e" {...P} strokeWidth={18} /><clipPath id="pant16"><rect x={156} y={516} width={768} height={1038} rx={34} /></clipPath><g clipPath="url(#pant16)"><rect x={150} y={500} width={800} height={1080} fill="#0a3a5a" /><g transform="translate(540,1030) scale(0.92) translate(-540,-1000)"><TorsoMapa gemelos={false} panza={1} ojosR="susto" /></g></g><rect x={156} y={516} width={768} height={1038} rx={34} fill="none" stroke={on ? '#ff5a3a' : '#ffd23f'} strokeWidth={20} /><Flechota x={860} y={1000} r={90} s={1.25} /><Flechota x={220} y={1000} r={-90} s={1.25} /></S>;
};
const P17: F = () => { // De paso se alborota el estómago:
  const f = useCurrentFrame();
  return <S d={60}><Barquito><g transform={`translate(20,-170) scale(1.3) rotate(${Math.sin(f / 4) * 8})`}><Estomago ojos="susto" boca="grande" amasa={1.4} /></g></Barquito></S>;
};
const P18: F = () => { // náuseas,
  const f = useCurrentFrame();
  return <S d={26} s0={1.05} s1={1.2} cy={1080}><Bano vapor={false} lavaboY={1760}><g transform={`translate(540,1080) scale(2) rotate(${Math.sin(f / 4) * 5})`}><CabezaPersona r={DV} boca="ondulada" cejas="preocupado" mira={[Math.sin(f / 3) * 0.7, Math.cos(f / 3) * 0.7]} sudor={1} mejillasLlenas={0.8} /></g></Bano></S>;
};
const P19: F = () => { // sudor frío,
  const f = useCurrentFrame(), v = Math.sin(f * 2.4) * 7;
  return <S d={32}><NocheNevada suelo={1560} muneco={false}><Pers r={DI} x={540 + v} y={1080} s={1.05} pantalon="#2f4a9a" cabeza={{ boca: 'dientes', cejas: 'preocupado', sudor: 1, parpadea: false }} {...pose('cruzados', f)} />{[[-190, -300], [200, -270], [-230, -130], [240, -110], [-150, 60], [170, 90]].map(([x, y], i) => <Gota key={i} x={540 + x} y={1080 + y + ((f * 6 + i * 20) % 80)} s={2.6} />)}</NocheNevada></S>;
};
const Tirado: React.FC<{ y: number; s?: number; ojos?: [number, number]; boca?: 'plana' | 'dientes' | 'ondulada' }> = ({ y, s = 0.74, ojos = [0, -0.8], boca = 'ondulada' }) => <g transform={`translate(${540 - 230 * s},${y}) rotate(-90)`}><Pers r={DI} x={0} y={0} s={s} pantalon="#2f4a9a" cabeza={{ boca, cejas: 'preocupado', mira: ojos, sudor: 1 }} {...PANZA} /></g>;
const P20: F = () => { // y tú en el piso,
  const f = useCurrentFrame(), c = ip(f, [0, 8], [-300, 0]);
  return <S d={46} s0={1.02} s1={1.12} cy={1160}><Parque camino={1300}><ellipse cx={540} cy={1560} rx={470} ry={44} fill="#000" opacity={0.3} /><g transform={`translate(0,${c})`}><Tirado y={1390} /></g><Impacto x={540} y={1500} t={(f - 7) / 15} r={420} c="#ffe8b0" /><BalonP x={850 + f * 1.2} y={1010} s={0.6} r={f * 6} ojos="feliz" boca="sonrisa" /></Parque></S>;
};
const P21: F = () => { // reflexionando sobre tu vida.
  const f = useCurrentFrame();
  return <Stage bokeh={false} colores={['#3a2a8a', '#080618']}><D /><Cam cx={540} cy={1070} s={ip(f, [0, 70], [1.02, 1.1])}>{Array.from({ length: 34 }).map((_, i) => <circle key={i} cx={(i * 197) % 1100} cy={420 + ((i * 331) % 1200)} r={4 + (i % 4) * 2} fill="#fff" opacity={0.4 + 0.6 * Math.abs(Math.sin(f / 12 + i))} />)}<path d="M-100,1560 Q540,1490 1180,1560 L1180,2300 L-100,2300 Z" fill="#2a7a4a" {...P} strokeWidth={15} /><g transform="translate(400,1400) rotate(-82) scale(1.3)"><CabezaPersona r={DI} boca="plana" cejas="cansado" mira={[0.9, 0.3]} parpado={0.3} /></g><BurbujaSueno x={700} y={830} s={1.75 * pop(f, 3)} desdeX={500} desdeY={1130}><g><Gemelo x={-54} y={6} s={0.62} ojos="sueño" boca="triste" acc="curita" /><Gemelo x={66} y={6} s={0.62} ojos="sueño" boca="triste" seed={2} /></g></BurbujaSueno></Cam></Stage>;
};
const P22: F = () => { // Casi siempre se pasa en menos de una hora:
  const f = useCurrentFrame(), k = lin(f, [4, 50], [0, 0.85]);
  return <S d={68} c={['#3ab88a', '#06302a']}><Consultorio piso={1580}><Crono x={540} y={960} s={1.9} n={Math.round(k * 60)} p={k} /><Gemelo x={300} y={1490} s={1.3} ojos={f > 36 ? 'feliz' : 'normal'} boca={f > 36 ? 'sonrisa' : 'plana'} acc="curita" /><Gemelo x={780} y={1490} s={1.3} ojos={f > 36 ? 'feliz' : 'normal'} boca={f > 36 ? 'sonrisa' : 'plana'} acc="curita" seed={2} /></Consultorio></S>;
};
const P23: F = () => { // acuéstate
  const f = useCurrentFrame();
  return <S d={24} s0={1.04} s1={1.1}><Recamara hora={4} camaY={1300}><path d="M260,960 Q540,860 820,960 Q880,1080 820,1200 Q540,1270 260,1200 Q200,1080 260,960 Z" fill="#fff" {...P} strokeWidth={14} /><g transform={`translate(540,${1080 + Math.sin(f / 7) * 5}) scale(1.12)`}><CabezaPersona r={DP} boca="sonrisa" cejas="cansado" parpado={0.35} /></g></Recamara><path d="M-100,1270 Q540,1160 1180,1270 L1180,2300 L-100,2300 Z" fill="#ff9a4a" {...P} strokeWidth={15} /><path d="M-100,1316 Q540,1206 1180,1316" stroke="#fff" strokeWidth={34} fill="none" opacity={0.75} /></S>;
};
const P24: F = () => { // y ponte hielo envuelto en una toalla.
  const f = useCurrentFrame();
  return <S d={70}><Cocina barraY={1520}><HieloP x={540} y={1180 + Math.sin(f / 6) * 8} s={1.3} toalla={ip(f, [22, 38], [0, 1])} /><Impacto x={540} y={1250} t={(f - 36) / 15} r={420} c="#fff" /></Cocina></S>;
};
const P25: F = () => { // Pero si el dolor es muy fuerte,
  const f = useCurrentFrame();
  return <L tono="vino" d={56}><DolorMetro x={540} y={960} s={1.2} v={ip(f, [4, 30], [0.1, 0.97])} /><Persona r={DI} x={540} y={1510} s={1.02} cabeza={{ boca: 'dientes', cejas: 'preocupado', mira: [0, -0.9], sudor: 1, parpadea: false }} /></L>;
};
const P26: F = () => { // dura más de una hora,
  const f = useCurrentFrame();
  return <S d={40} c={['#e86a2a', '#4a1408']}><Sala piso={1600}><Reloj x={540} y={960} r={330} hora={1 + f / 22} /><Gemelo x={260} y={1500} s={1.35} ojos="susto" boca="triste" tiembla={2} /><Gemelo x={820} y={1500} s={1.35} ojos="susto" boca="triste" tiembla={2} seed={2} /></Sala></S>;
};
const P27: F = () => { // o hay hinchazón
  const f = useCurrentFrame(), k = ip(f, [4, 24], [1.5, 2.9]);
  return <L tono="vino" d={28}><Gemelo x={230} y={1330} s={1.4} ojos="susto" boca="o" mira={[1, 0]} /><circle cx={660} cy={1100} r={120 * k} fill="#ff3a2a" opacity={0.3} /><Gemelo x={660} y={1100} s={k} c="#ff6a6a" ojos="susto" boca="triste" tiembla={2} seed={2} /></L>;
};
const P28: F = () => <S d={30}><Bano vapor={false} lavaboY={1760}><Persona r={DV} x={540} y={1060} s={1.12} inclina={6} cabeza={{ boca: 'ondulada', cejas: 'preocupado', mira: [0, 1], sudor: 1, mejillasLlenas: 1 }} /></Bano><CubetaB x={540} y={1470} s={1.3} /></S>; // o vómito,
const P29: F = () => { // corre a urgencias.
  const f = useCurrentFrame();
  return <S d={42} c={['#4a7ae0', '#0a1440']}><rect x={-300} y={1500} width={1700} height={900} fill="#4a5068" {...P} strokeWidth={15} />{[0, 1, 2, 3].map((i) => <rect key={i} x={((i * 380 - f * 34) % 1520 + 1520) % 1520 - 220} y={1640} width={200} height={26} rx={10} fill="#fff" />)}<Hospital x={640} y={1500} s={0.95} /><Ambulancia x={ip(f, [0, 26], [-300, 480])} y={1430} s={0.98} /></S>;
};
const P30: F = () => { // Así que no exageras:
  const f = useCurrentFrame();
  return <S d={42}><Consultorio piso={1580}><Pers r={DI} x={300} y={1100} s={0.98} pantalon="#2f4a9a" cabeza={{ boca: 'culpable', cejas: 'arriba', mira: [0.9, 0] }} {...PANZA} /><Pers r={R.doctora} x={790} y={1080} s={0.98} pantalon="#3a4a5a" cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-0.8, 0] }} mov={rebote(f, 1, 0.5)} {...pose('ok', f)} /></Consultorio></S>;
};
const P31: F = () => { // es una llamada de larga distancia.
  const f = useCurrentFrame();
  return <Stage bokeh={false} colores={['#7a3ac0', '#140828']}><D /><Cam cx={540} cy={ip(f, [0, 34, 118], [1330, 1070, 1070])} s={ip(f, [0, 34, 118], [1.5, 1, 1.06])}><path d="M-300,1180 L1380,1060 L1380,2400 L-300,2400 Z" fill="#e8503a" {...P} strokeWidth={16} /><path d="M-300,1240 L1380,1120" stroke="#fff" strokeWidth={10} opacity={0.5} /><CableG d={`M430,1500 Q940,1560 900,${1300 + Math.sin(f / 8) * 20} T620,1130 T720,960`} w={26} pulso c="#ffd45a" /><g transform={`translate(330,880) scale(1.05) rotate(${Math.sin(f / 7) * 4})`}><Estomago ojos="susto" boca="o" /></g><TelefonoP x={740} y={890} s={0.96} c="#3fb8f0" ojos="susto" /><Gemelo x={250} y={1450} s={1.5} ojos="feliz" boca="grande" /><Gemelo x={840} y={1510} s={1.15} ojos="normal" boca="sonrisa" seed={2} mira={[-1, -0.2]} /><TelefonoP x={540} y={1490} s={0.86} ojos="feliz" suena={false} /></Cam></Stage>;
};

const PLANOS: PlanoDef[] = [
  [0, P1], [46, P2, 'destello'], [103, P3, 'zoom'], [150, P4, 'barrido'], [216, P5, 'fundido'], [252, P6, 'zoom'], [300, P7, 'zoom'], [343, P8, 'empuje'], [376, P9, 'empuje'], [415, P10, 'barrido'],
  [463, P11, 'destello'], [523, P12, 'zoom'], [555, P13, 'zoom'], [605, P14, 'barrido'], [660, P15, 'destello'], [682, P16, 'zoom'], [737, P17, 'iris'], [797, P18, 'barrido'], [820, P19, 'empuje'], [851, P20, 'destello'],
  [898, P21, 'fundido'], [967, P22, 'iris'], [1036, P23, 'barrido'], [1056, P24, 'empuje'], [1125, P25, 'destello'], [1182, P26, 'barrido'], [1221, P27, 'zoom'], [1248, P28, 'barrido'], [1277, P29, 'barrido'], [1318, P30, 'iris'], [1359, P31, 'destello'],
];
const CLAVES = ['golpe', 'panza', 'arriba', 'cableado', 'abdomen', 'riñones', 'bajaron', 'extensión', 'balonazo', 'alarma', 'vieja', 'emergencia', 'estómago', 'náuseas', 'piso', 'vida', 'hora', 'hielo', 'fuerte', 'hinchazón', 'urgencias', 'exageras', 'distancia'];
export const Componente: React.FC = () => <Realce><Caricatura><Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} /></Caricatura></Realce>;
