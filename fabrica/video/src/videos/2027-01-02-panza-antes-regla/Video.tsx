/**
 * ¿Por qué se te infla la panza antes de la regla? (2027-01-02, 2.ª tanda). Protagonista: Ximena (con su panza, la progesterona, el estrógeno, las células, la sal, el globo, el pantalón de resorte y la Dra. Lupe).
 * Ciencia: las hormonas del ciclo favorecen retener agua y pueden cambiar el ritmo del intestino. Ver fuentes.md.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, INK, SW, Video, PlanoDef } from '../../lib/base';
import { REPARTO, Realce, Persona, pose, rebote, salto } from '../../lib/Reparto';
import { Consultorio, Sala, Sillon } from '../../lib/Invierno';
import { Cocina } from '../../lib/Lugares';
import { Parque, Bano } from '../../lib/Escenas2';
import { Recamara } from '../../lib/Escenarios';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { LaminaDoc } from '../../lib/Anatomia';
import { Pers, HojaCal, Flechota } from '../../lib/Piezas';
import { Hormona, Corazones } from '../../lib/Utileria';
import { AlcanciaA, DefsCo } from '../../lib/Concentrado';
import { Aguita, DefsBr } from '../../lib/Brindis';
import { OvarioR, DefsOv } from '../../lib/Ovulo';
import { IntP, BotellaA, CaracolV, ManzanaP, DefsVi } from '../../lib/Viaje';
import { ColonTunel, BurbujaG, DefsF } from '../../lib/Flota';
import { Pantalon, DefsFo } from '../../lib/Folicu';
import { Desierto, DefsRo } from '../../lib/Roce';
import { Cielo } from '../../lib/Oido';
import { Bascula, DefsC } from '../../lib/Cafe';
import { PedalG, DefsAc } from '../../lib/Acelera';
import { PiernasC, DefsFr } from '../../lib/Forro';
import { Tienda } from '../../lib/Toronja';
import { DefsPz, PanzaM, TejidoH, GloboP, SalP, BotonB, PantsR, CurvaP } from '../../lib/Panza';
import tiempos from './tiempos.json';

export const TOTAL = 1274;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const R = REPARTO, XI = REPARTO.ximena;
const PJ = { ...XI, ropa: 'playera' as const, color: '#ffb0c8', colorS: '#e088a4', manga: 'corta' as const, extras: [] as typeof XI.extras };
const DP = { ...XI, ropa: 'tirantes' as const, color: '#3ac0b0', colorS: '#28988a', manga: 'ninguna' as const, extras: ['smartwatch'] as typeof XI.extras };
const MOR = '#a86af0', ROS = '#ff7ab0';
type F = () => React.ReactElement;
const D: React.FC = () => <><DefsCo /><DefsBr /><DefsOv /><DefsVi /><DefsF /><DefsFo /><DefsRo /><DefsC /><DefsAc /><DefsFr /><DefsPz /></>;
const S: React.FC<{ s0?: number; s1?: number; d?: number; cx?: number; cy?: number; c?: [string, string]; children: React.ReactNode; fuera?: React.ReactNode }> = ({ s0 = 1, s1 = 1.08, d = 50, cx = 540, cy = 1070, c, children, fuera }) => { const f = useCurrentFrame(); return <Stage bokeh={false} colores={c}><D /><Cam cx={cx} cy={cy} s={ip(f, [0, d], [s0, s1])}>{children}</Cam>{fuera}</Stage>; };
const L: React.FC<{ tono?: 'petroleo' | 'vino' | 'noche' | 'ambar'; s0?: number; s1?: number; d?: number; children: React.ReactNode; fuera?: React.ReactNode }> = ({ tono, s0 = 1, s1 = 1.07, d = 50, children, fuera }) => { const f = useCurrentFrame(); return <LaminaDoc tono={tono}><D /><Cam cx={540} cy={1080} s={ip(f, [0, d], [s0, s1])}>{children}</Cam>{fuera}</LaminaDoc>; };
const Rayos: React.FC<{ c?: string; o?: number; n?: number }> = ({ c = '#fff', o = 0.25, n = 12 }) => { const f = useCurrentFrame(); return <g opacity={o} transform={`rotate(${f * 0.8},540,1080)`}>{Array.from({ length: n }).map((_, i) => <path key={i} d="M540,1080 L450,-900 L630,-900 Z" fill={c} transform={`rotate(${(i * 360) / n},540,1080)`} />)}</g>; };
const Num: React.FC<{ x?: number; y?: number; t: string; k?: number; c?: string; r?: number }> = ({ x = 0, y = 0, t, k = 110, c = '#ffd23f', r = 0 }) => <text transform={`translate(${x},${y}) rotate(${r})`} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={k} fill={c} stroke={INK} strokeWidth={16} paintOrder="stroke" strokeLinejoin="round">{t}</text>;

const P1: F = () => { // ¿Por qué se te infla la panza
  const f = useCurrentFrame(), k = ip(f, [6, 30], [0, 1]);
  return <Stage bokeh={false}><D /><Cam cx={540} cy={ip(f, [14, 42], [1030, 1370])} s={ip(f, [14, 42], [1.02, 2.1])}><Recamara hora={0} camaY={2400}><Pers r={XI} x={540} y={1060} s={1.2} panza={k * 1.9} cabeza={{ boca: k > 0.4 ? 'o' : 'plana', cejas: 'preocupado', mira: [0, 0.9], parpadea: false }} brazoI={{ e: [-300, 130], m: [-330, 20], mano: 'abierta' }} brazoD={{ e: [300, 130], m: [330, 20], mano: 'abierta' }} /></Recamara></Cam></Stage>;
};
const P2: F = () => { // antes de la regla?
  const f = useCurrentFrame();
  return <S d={44} s0={1.12} s1={1}><PanzaM k={ip(f, [0, 12], [0.4, 1])} ojos="susto" boca="o" mira={[0.6, -0.7]} /><g transform={`translate(850,690) scale(${pop(f, 6)})`}><HojaCal x={0} y={0} s={1.15} r={6}><path transform="translate(0,26)" d="M0,-60 C26,-18 50,8 50,36 A50,50 0 0 1 -50,36 C-50,8 -26,-18 0,-60 Z" fill="#e8303a" {...P} strokeWidth={9} /></HojaCal></g>{f < 18 && <Impacto x={540} y={1060} t={f / 16} r={620} c="#ffd23f" />}</S>;
};
const P3: F = () => { // Porque tu cuerpo
  const f = useCurrentFrame();
  return <S d={36} s0={1} s1={1.14}><PanzaM k={0.8} agua={ip(f, [2, 30], [0.1, 0.85])} ojos="normal" boca="o" mira={[0, 0.9]} /></S>;
};
const P4: F = () => { // está guardando agua.
  const f = useCurrentFrame();
  return <S d={46} s0={1} s1={1.08} c={['#2fa8c8', '#06283a']}><Rayos /><AlcanciaA x={540} y={1240} s={1.35} llena={ip(f, [0, 40], [0.2, 0.9])} ojos="feliz" />{[0, 1, 2, 3].map((i) => { const q = ((f + i * 11) % 44) / 44; return <Aguita key={i} x={540 + Math.sin(i * 2) * 30 * (1 - q)} y={570 + q * q * 400} s={1.3} ojos="feliz" boca="grande" />; })}</S>;
};
const P5: F = () => { // Después de ovular,
  const f = useCurrentFrame();
  return <L tono="vino" d={34} s0={1.15} s1={1} fuera={<Callout x={380} y={1210} tx={330} ty={1560} t="Ovario" s={1.5} o={lin(f, [5, 11], [0, 1])} />}><OvarioR x={500} y={1080} s={1.12} suelta={ip(f, [4, 26], [0, 1])} ojos="feliz" /></L>;
};
const P6: F = () => { // sube la progesterona.
  const f = useCurrentFrame(), t = ip(f, [0, 34], [0.5, 1]);
  return <S d={44} s0={1} s1={1.05} c={['#7a4ae0', '#160a3a']}><g transform="translate(54,190) scale(0.9)"><CurvaP t={t}><Hormona x={0} y={-100} s={1.05} c={MOR} acc="corona" ojos="feliz" boca="grande" brazos={[-60, 60]} /></CurvaP></g></S>;
};
const P7: F = () => { // Ella y el estrógeno
  const f = useCurrentFrame();
  return <L tono="noche" d={34} s0={1} s1={1.08} fuera={<><Callout x={300} y={1240} tx={250 + 60} ty={1470} t="Progesterona" s={1.25} o={lin(f, [3, 8], [0, 1])} /><Callout x={780} y={1240} tx={790} ty={1590} t="Estrógeno" s={1.2} o={lin(f, [12, 17], [0, 1])} /></>}><Hormona x={300} y={1060} s={2.2} c={MOR} acc="corona" ojos="feliz" boca="sonrisa" baila={1} /><Hormona x={790} y={1060} s={2.2 * pop(f, 6)} c={ROS} acc="lentes" ojos="feliz" boca="sonrisa" baila={1} seed={2} /></L>;
};
const P8: F = () => { // hacen que retengas agua
  const f = useCurrentFrame(), k = ip(f, [2, 30], [0, 1]);
  return <S d={41} s0={1.12} s1={1}fuera={<><Callout x={600} y={1010} tx={660} ty={570} t="Célula" s={1.6} o={lin(f, [8, 14], [0, 1])} /><Callout x={370} y={1210} tx={400} ty={1570} t="Agua retenida" s={1.5} o={lin(f, [16, 22], [0, 1])} /></>}><TejidoH k={k} />{k > 0.3 && [[270, 940], [690, 1240], [360, 1500], [860, 860]].map(([x, y], i) => <Aguita key={i} x={x} y={y + Math.sin(f / 5 + i) * 12} s={1.1 * pop(f, 12 + i * 4)} />)}</S>;
};
const P9: F = () => { // y sal,
  const f = useCurrentFrame();
  return <S d={18}><Cocina barraY={1500}><SalP x={540} y={1180} s={1.35 * pop(f, 0, 14)} brazos="arriba" lluvia /></Cocina></S>;
};
const P10: F = () => { // como si viniera una sequía.
  const f = useCurrentFrame();
  return <S d={52} s0={1} s1={1.08}><Desierto piso={1560}><Pers r={{ ...XI, ropa: 'sudadera', color: '#e8c070', colorS: '#c89a4a', gorra: '#c87a3a' } as typeof XI} x={540} y={1100} s={1.08} cabeza={{ boca: 'dientes', cejas: 'preocupado', sudor: 1, mira: [Math.sin(f / 5), 0], parpadea: false }} brazoI={{ e: [-250, 200], m: [-60, 250], mano: 'puño' }} brazoD={{ e: [250, 200], m: [60, 250], mano: 'puño' }} /><BotellaA x={440} y={1370} s={0.62} ojos="susto" boca="o" /><BotellaA x={640} y={1370} s={0.62} ojos="susto" boca="o" /><BotellaA x={170} y={1500} s={0.6} /><BotellaA x={910} y={1500} s={0.6} /></Desierto></S>;
};
const P11: F = () => { // Además, pueden frenar tu intestino:
  const f = useCurrentFrame(), k = ip(f, [18, 32], [0, 1]), [dx] = shake(f, f > 30 && f < 50 ? 7 : 0);
  return <S d={70} s0={1} s1={1.08} c={['#e8a03a', '#3a1606']}><Rayos /><g transform={`translate(${dx},0)`}><IntP x={330} y={980} s={1} ojos={k > 0.5 ? 'susto' : 'feliz'} boca={k > 0.5 ? 'o' : 'grande'} camina={1 - k} brazos="arriba" mira={[1, 0]} /><PedalG x={790} y={1260} s={0.72} pisa={k} ojos={k > 0.5 ? 'susto' : 'normal'} boca={k > 0.5 ? 'o' : 'plana'} /><Hormona x={790} y={900 + k * 105} s={1.25} c={MOR} acc="corona" ojos="feliz" boca="sonrisa" /></g>{f > 30 && <Impacto x={790} y={1160} t={(f - 30) / 14} r={360} c="#fff27a" />}</S>;
};
const P12: F = () => { // la comida avanza despacito,
  const f = useCurrentFrame();
  return <S d={60} s0={1} s1={1.06} fuera={<Callout x={250} y={1500} tx={300} ty={1610} t="Intestino" s={1.4} o={lin(f, [6, 12], [0, 1])} />}><ColonTunel><CaracolV x={lin(f, [0, 62], [430, 590])} y={1130} s={1.15}><ManzanaP x={-60} y={-120} s={0.62} ojos="sueño" boca="plana" /></CaracolV></ColonTunel></S>;
};
const P13: F = () => { // se junta el gas,
  const f = useCurrentFrame();
  return <S d={38} s0={1} s1={1.1}><ColonTunel>{[[540, 1060, 2.1], [250, 930, 1.3], [840, 940, 1.5], [300, 1260, 1.5], [800, 1260, 1.3], [90, 1080, 1.2], [1000, 1120, 1.2]].map(([x, y, s], i) => <BurbujaG key={i} x={x + Math.sin(f / 4 + i) * 14} y={y + Math.cos(f / 5 + i) * 14} s={s * pop(f, i * 4)} seed={i} ojos={i % 2 ? 'feliz' : 'normal'} />)}</ColonTunel></S>;
};
const P14: F = () => { // y tu panza se vuelve un globo.
  const f = useCurrentFrame(), v = Math.sin(f / 8) * 22;
  return <S d={66} s0={1} s1={1.06}><Cielo vel={5} sube={2}><g transform={`translate(0,${ip(f, [0, 60], [90, -20]) + v}) rotate(${v * 0.14},540,1100)`}><Pers r={PJ} x={540} y={1180} s={0.98} panza={2.2} cabeza={{ boca: 'abierta', cejas: 'preocupado', mira: [0, 0.8], parpadea: false }} brazoI={{ e: [-300, 40], m: [-400, -60 + v], mano: 'abierta' }} brazoD={{ e: [300, 40], m: [400, -60 - v], mano: 'abierta' }} /><GloboP x={540} y={1395} s={0.86} k={ip(f, [4, 26], [0.5, 1])} hilo={false} /></g></Cielo></S>;
};
const P15: F = () => { // Por eso, el pantalón que ayer cerraba,
  const f = useCurrentFrame();
  return <S d={66} s0={1} s1={1.06}><Tienda piso={1560}><g transform={`translate(0,${-Math.abs(Math.sin(f / 5)) * 26})`}><Pantalon x={540} y={800} s={1.25} ojos="feliz" boca="grande" /></g><g transform={`translate(880,720) scale(${pop(f, 14)})`}><circle r={100} fill="#3ac05a" {...P} strokeWidth={16} /><path d="M-46,2 L-12,38 L50,-34" stroke="#fff" strokeWidth={28} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g></Tienda></S>;
};
const P16: F = () => { // hoy pide auxilio.
  const f = useCurrentFrame(), b = f > 12 ? f - 12 : 0;
  return <S d={44} s0={1} s1={1.12}><PanzaM k={1} abre={b ? 1 : 0} ojos={b ? 'susto' : 'cerrados'} boca={b ? 'o' : 'plana'} />{b > 0 && <><BotonB x={540 + b * 15} y={1440 - b * 34 + b * b * 0.5} s={0.8 + b * 0.035} r={b * 16} /><Impacto x={540} y={1460} t={b / 14} r={460} c="#fff27a" /></>}</S>;
};
const P17: F = () => { // Pero no engordaste de un día para otro:
  const f = useCurrentFrame();
  return <S d={62} s0={1} s1={1.07}><Bano lavaboY={2500}><Bascula x={540} y={1640} s={0.95} baja={0.5} /><Pers r={PJ} x={540} y={1030} s={1.02} panza={1.1} pantalon="#7a5ac8" cabeza={{ boca: f > 30 ? 'sonrisa' : 'plana', cejas: f > 30 ? 'arriba' : 'preocupado', mira: [0, f > 30 ? 0 : 0.9] }} {...pose(f > 30 ? 'ok' : 'encoge', f)} /></Bano></S>;
};
const P18: F = () => { // suele quitarse en los
  const f = useCurrentFrame();
  return <S d={34} s0={1.02} s1={1.08}><PanzaM k={ip(f, [0, 30], [1, 0.35])} agua={ip(f, [0, 30], [0.9, 0.12])} ojos="feliz" boca="sonrisa" /><Flechota x={930} y={1120} s={0.9} r={90} c="#3ac05a" /></S>;
};
const P19: F = () => { // primeros días de la regla.
  const f = useCurrentFrame();
  return <S d={46} s0={1} s1={1.06} c={['#e0507a', '#3a0618']}><Rayos />{[0, 1, 2, 3].map((i) => <HojaCal key={i} x={310 + (i % 2) * 460} y={820 + Math.floor(i / 2) * 480} s={1.55 * pop(f, i * 5)} r={i % 2 ? 4 : -4} c="#e8303a"><g transform="translate(0,22)"><GloboP x={0} y={-4} s={0.2 - i * 0.032} hilo={false} ojos="feliz" boca="sonrisa" /></g></HojaCal>)}</S>;
};
const P20: F = () => { // Menos sal
  const f = useCurrentFrame();
  return <S d={20}><Cocina barraY={1500}><SalP x={540} y={1180} s={1.2} ojos="susto" boca="triste" brazos="no" /></Cocina><g transform={`translate(540,1160) scale(${pop(f, 3, 12, 220)})`} fill="none"><circle r={390} stroke={INK} strokeWidth={80} /><path d="M-276,-276 L276,276" stroke={INK} strokeWidth={80} /><circle r={390} stroke="#ff3a3a" strokeWidth={54} /><path d="M-276,-276 L276,276" stroke="#ff3a3a" strokeWidth={54} /></g></S>;
};
const P21: F = () => { // y caminar un poco puede ayudar.
  const f = useCurrentFrame(), b = Math.abs(Math.sin(f / 5)) * 20;
  return <S d={58} s0={1} s1={1.07}><Parque camino={1600}><g transform={`translate(${lin(f, [0, 60], [-70, 70])},${-b})`}><PiernasC x={540} y={1500} s={1.05} vel={0.8} c="#3a4ab8" /><Persona r={DP} x={540} y={1120} s={1.05} panza={0.5} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [0.5, 0] }} brazoI={{ e: [-230, 160], m: [-150, 60 + b * 3], mano: 'puño' }} brazoD={{ e: [230, 160], m: [150, 120 - b * 3], mano: 'puño' }} /></g></Parque></S>;
};
const P22: F = () => { // Eso sí:
  const f = useCurrentFrame();
  return <S d={22} s0={1} s1={1.1}><Consultorio piso={1580}><Persona r={R.doctora} x={540} y={1190} s={1.4} cabeza={{ boca: 'plana', cejas: 'arriba', mira: [0, 0], parpadea: false }} brazoI={{ e: [-230, 220], m: [-190, 380], mano: 'puño' }} brazoD={{ e: [250, 110], m: [215, -130 + Math.sin(f / 3) * 12], mano: 'señala' }} /></Consultorio></S>;
};
const P23: F = () => { // si estás inflada casi todos los días,
  const f = useCurrentFrame();
  return <S d={64} s0={1} s1={1.05} c={['#3f7fe0', '#0a1440']}><Rayos /><rect x={70} y={520} width={940} height={1080} rx={50} fill="#fffaf0" {...P} strokeWidth={17} /><path d="M70,690 L70,570 Q70,520 120,520 L960,520 Q1010,520 1010,570 L1010,690 Z" fill="#e8453a" {...P} strokeWidth={17} />{[250, 830].map((x) => <rect key={x} x={x - 22} y={460} width={44} height={120} rx={22} fill="#dfe8f4" {...P} strokeWidth={11} />)}{Array.from({ length: 21 }).map((_, i) => { const x = 150 + (i % 7) * 130, y = 840 + Math.floor(i / 7) * 280; return <g key={i}><rect x={x - 56} y={y - 112} width={112} height={236} rx={18} fill={i % 2 ? '#ffe8f0' : '#eaf2ff'} {...P} strokeWidth={8} />{i !== 11 && <GloboP x={x} y={y - 4} s={0.17 * pop(f, i * 2)} hilo={false} ojos="susto" boca="o" />}</g>; })}</S>;
};
const P24: F = () => { // por tres semanas,
  const f = useCurrentFrame();
  return <S d={38} s0={1} s1={1.1} c={['#f07a2a', '#3a1204']}><Rayos /><Num x={540} y={1290} t="3" k={760 * pop(f, 0, 11)} c="#ffd23f" /><text x={540} y={1500} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={130} fill="#fff" stroke={INK} strokeWidth={26} paintOrder="stroke" strokeLinejoin="round" opacity={lin(f, [6, 12], [0, 1])}>semanas</text></S>;
};
const P25: F = () => { // ve al médico.
  const f = useCurrentFrame();
  return <S d={34}><Consultorio piso={1580}><Pers r={R.doctora} x={775} y={1090} s={0.98} pantalon="#3a4a5a" cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [-0.9, 0] }} {...pose('ok', f)} /><Pers r={XI} x={290} y={1090} s={0.98} panza={1.1} cabeza={{ boca: 'sonrisa', mira: [0.9, 0] }} brazoI={{ e: [-250, 200], m: [-60, 300], mano: 'abierta' }} brazoD={{ e: [250, 200], m: [60, 300], mano: 'abierta' }} /></Consultorio></S>;
};
const P26: F = () => { // Y mientras tanto...
  const f = useCurrentFrame();
  return <S d={46} s0={1} s1={1.1}><Sala piso={1560}><Sillon x={540} y={1130} w={980} c="#3f7a8a" /><Persona r={PJ} x={540} y={1190} s={1.25} panza={1.5} cabeza={{ boca: 'plana', cejas: 'picaro', mira: [Math.sin(f / 7) * 0.9, -0.6] }} {...pose('piensa', f)} /></Sala></S>;
};
const P27: F = () => { // ponte el pantalón de resorte.
  const f = useCurrentFrame(), y = ip(f, [0, 14], [200, 720]);
  return <S d={50} s0={1} s1={1.08} c={['#ffb02a', '#5a1a06']}><Rayos c="#fff6b0" o={0.4} /><PantsR x={540} y={y} s={1.25} capa brilla={1} estira={f > 14 ? Math.sin(f / 2.4) * Math.max(0, 1 - (f - 14) / 30) : 0} />{f > 12 && <Impacto x={540} y={1560} t={(f - 12) / 14} r={520} c="#fff" />}</S>;
};
const P28: F = () => { // Para eso nació.
  const f = useCurrentFrame(), m = salto(f, 8, 90);
  return <S d={80} s0={1} s1={1.07}><Recamara hora={0} camaY={2400}><Pers r={PJ} x={370} y={1080} s={1.06} panza={1.5} pantalon="#a86ae8" cabeza={{ boca: 'grande', cejas: 'arriba', mira: [0, 0] }} mov={m} {...pose('celebra', f)} /><PantsR x={820} y={1120} s={0.72} capa ojos="feliz" /><Corazones x={620} y={760} n={7} /></Recamara></S>;
};

const PLANOS: PlanoDef[] = [
  [0, P1], [44, P2, 'zoom'], [84, P3, 'zoom'], [117, P4, 'iris'], [152, P5, 'zoom'], [185, P6, 'empuje'], [229, P7, 'barrido'], [263, P8, 'zoom'], [303, P9, 'destello'], [319, P10, 'barrido'],
  [372, P11, 'iris'], [445, P12, 'zoom'], [506, P13, 'fundido'], [543, P14, 'empuje'], [609, P15, 'barrido'], [675, P16, 'destello'], [719, P17, 'iris'], [781, P18, 'zoom'], [813, P19, 'barrido'], [859, P20, 'destello'],
  [878, P21, 'barrido'], [937, P22, 'iris'], [959, P23, 'empuje'], [1022, P24, 'zoom'], [1060, P25, 'barrido'], [1093, P26, 'fundido'], [1138, P27, 'destello'], [1187, P28, 'iris'],
];
const CLAVES = ['infla', 'regla', 'agua', 'ovular', 'progesterona', 'estrógeno', 'sal', 'sequía', 'frenar', 'despacito', 'gas', 'globo', 'cerraba', 'auxilio', 'engordaste', 'quitarse', 'caminar', 'inflada', 'tres', 'médico', 'resorte', 'nació'];
export const Componente: React.FC = () => <Realce><Caricatura><Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} /></Caricatura></Realce>;
