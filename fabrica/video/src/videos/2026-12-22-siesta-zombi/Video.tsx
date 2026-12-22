/**
 * ¿Por qué a veces despiertas peor después de una siesta? (2026-12-22, segunda tanda).
 * Protagonista: El Godín. Con la Dra. Lupe, Don Beto (jefe) y el cerebro operador.
 * Ciencia: inercia del sueño al despertar desde N3; edificio con elevador = fases del sueño (ver fuentes.md).
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, rnd, mix, INK, SW, Video, PlanoDef, Zzz, Gota } from '../../lib/base';
import { Persona, CabezaPersona, REPARTO, Realce, Rasgos, pose, susto, rebote, salto } from '../../lib/Reparto';
import { Consultorio, NocheNevada, Playa, Sala, Sillon } from '../../lib/Invierno';
import { Bano, Parque, Aula } from '../../lib/Escenas2';
import { Oficina } from '../../lib/Lugares';
import { Recamara, Reloj, Ventana } from '../../lib/Escenarios';
import { Calle } from '../../lib/Vista';
import { CerebroReal } from '../../lib/Neuro';
import { Cerebro, Ojitos, Boquita } from '../../lib/Cuerpo';
import { Caricatura, Impacto, Callout } from '../../lib/Histologia';
import { Tache, Palomita } from '../../lib/Cancer';
import { LaminaDoc, camViaje } from '../../lib/Anatomia';
import { Tubo, Celular, Flechota, HojaCal, Mosquito, Pers } from '../../lib/Piezas';
import tiempos from './tiempos.json';

export const TOTAL = 2145;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const L = (t: number) => t;
const GODIN: Rasgos = REPARTO.oficinista;
const DESPEINADO: Rasgos = { ...GODIN, peinado: 'greñas' };
const ZOMBI: Rasgos = { ...DESPEINADO, piel: '#a8d08a', pielS: '#80aa66', cachete: '#8ab870' };
const Txt: React.FC<{ x: number; y: number; t: string; s?: number; c?: string }> = ({ x, y, t, s = 60, c = '#fff' }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={s} fill={c} stroke={INK} strokeWidth={s * 0.16} paintOrder="stroke" strokeLinejoin="round">{t}</text>
);

// =============== el edificio del sueño ===============
const H = 460, Y0 = 300;
const PISOS: [string, string, string, string][] = [['#ffd98a', '#f0a850', 'PB', 'Despierto'], ['#8ac8f0', '#5a98d0', '-1', 'Ligero'], ['#6a7ae0', '#4a52b0', '-2', 'Ligero'], ['#3a2a78', '#1e1448', '-3', 'Profundo']];
/** nivel 0 (planta baja) a 3 (sótano). Cabina con el Godín dentro */
const Edificio: React.FC<{ nivel: number; cab?: any; r?: Rasgos; alarma?: boolean; vacia?: boolean }> = ({ nivel, cab = { dormido: true, boca: 'plana' }, r = GODIN, alarma = false, vacia = false }) => {
  const f = useCurrentFrame();
  const cy = Y0 + nivel * H + 20;
  return (
    <g>
      <rect x={-900} y={-900} width={2880} height={1660} fill="#7ac8f0" /><rect x={-900} y={760} width={2880} height={2600} fill="#5a3a28" />
      {Array.from({ length: 30 }).map((_, i) => <ellipse key={i} cx={(rnd(i) < 0.5 ? -80 : 1160) + (rnd(i + 2) - 0.5) * 300} cy={840 + rnd(i + 5) * 1500} rx={30 + rnd(i) * 30} ry={20 + rnd(i + 1) * 16} fill="#7a5238" stroke={INK} strokeWidth={5} />)}
      {Array.from({ length: 22 }).map((_, i) => <g key={'p' + i}><ellipse cx={-60 + (i % 7) * 200 + rnd(i) * 60} cy={2230 + Math.floor(i / 7) * 130 + rnd(i + 3) * 40} rx={34 + rnd(i) * 34} ry={24 + rnd(i + 1) * 18} fill="#7a5238" stroke={INK} strokeWidth={5} /></g>)}
      <path d="M-900,760 L1980,760" stroke="#4cba4a" strokeWidth={40} /><circle cx={60} cy={60} r={90} fill="#ffd23f" {...P} />
      <path d="M40,300 L540,150 L1040,300 Z" fill="#c0553f" {...P} strokeWidth={9} />
      {PISOS.map(([a, b, n, t], i) => (
        <g key={i} transform={`translate(0,${Y0 + i * H})`}>
          <rect x={70} y={0} width={940} height={H} fill={a} {...P} strokeWidth={10} /><rect x={78} y={H - 90} width={924} height={86} fill={b} />
          {Array.from({ length: 6 }).map((_, k) => <rect key={k} x={86 + k * 92} y={10} width={40} height={H - 100} fill="#fff" opacity={0.08} />)}
          {/* placa del piso */}
          <rect x={100} y={40} width={150} height={110} rx={20} fill="#2a2a36" {...P} /><text x={175} y={118} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={68} fill="#ffd23f">{n}</text>
          <text x={270} y={112} fontFamily="Poppins, sans-serif" fontWeight={800} fontSize={48} fill="#fff" stroke={INK} strokeWidth={9} paintOrder="stroke">{t}</text>
          {i === 0 && <g><Ventana x={130} y={190} w={150} h={150} hora={0.3} /><rect x={330} y={280} width={210} height={24} fill="#a8774e" {...P} /><rect x={350} y={304} width={18} height={100} fill="#8a5e3a" {...P} strokeWidth={4} /><rect x={502} y={304} width={18} height={100} fill="#8a5e3a" {...P} strokeWidth={4} /><rect x={380} y={190} width={110} height={84} rx={10} fill="#2f6f9e" {...P} /></g>}
          {(i === 1 || i === 2) && [0, 1, 2].slice(0, i + 1).map((k) => <g key={k} transform={`translate(${220 + k * 130 + Math.sin(f / 14 + k) * 12},${270 + (k % 2) * 40})`}><path d="M-60,20 Q-80,-20 -34,-24 Q-20,-60 16,-40 Q60,-50 60,-10 Q84,20 50,26 Z" fill="#fff" {...P} strokeWidth={5} /><Ojitos y={-4} sep={16} r={10} tipo={i === 2 ? 'sueño' : 'normal'} piel="#fff" /></g>)}
          {i === 3 && <g><path d="M250,280 m-70,0 a78,78 0 1 0 86,-86 a62,62 0 1 1 -86,86" fill="#ffe8a0" {...P} transform="rotate(-20,250,280)" /><Zzz x={390} y={360} s={1.1} />{[0, 1, 2, 3, 4, 5].map((k) => <circle key={k} cx={130 + k * 80} cy={180 + (k % 3) * 50} r={6} fill="#fff" opacity={0.4 + 0.5 * Math.abs(Math.sin(f / 9 + k))} />)}</g>}
        </g>
      ))}
      {/* cubo del elevador */}
      <rect x={600} y={Y0} width={360} height={H * 4} fill="#1a1824" {...P} strokeWidth={9} />
      {[620, 940].map((x) => <line key={x} x1={x} x2={x} y1={Y0} y2={Y0 + H * 4} stroke="#6a6a80" strokeWidth={10} />)}
      {Array.from({ length: 16 }).map((_, i) => <line key={i} x1={615} x2={945} y1={Y0 + 60 + i * 115} y2={Y0 + 60 + i * 115} stroke="#3a3848" strokeWidth={8} />)}
      {[740, 820].map((x) => <line key={x} x1={x} x2={x} y1={Y0} y2={cy} stroke="#c8ccd8" strokeWidth={9} />)}
      <circle cx={780} cy={Y0 + 6} r={52} fill="#8a98ac" {...P} /><path d="M-40,0 L40,0 M0,-40 L0,40" transform={`translate(780,${Y0 + 6}) rotate(${nivel * 260})`} stroke={INK} strokeWidth={9} />
      <g transform={`translate(780,${cy})`}>
        <rect x={-156} y={0} width={312} height={420} rx={20} fill={alarma ? mix('#ffb0a0', '#ff4a4a', 0.5 + 0.5 * Math.sin(f / 2)) : '#ffe8b8'} {...P} strokeWidth={10} />
        <rect x={-136} y={20} width={272} height={24} rx={12} fill="#fff6c0" stroke={INK} strokeWidth={4} />
        {!vacia && <Persona r={r} x={0} y={270} s={0.5} alto={250} inclina={cab.dormido ? 8 + Math.sin(f / 14) * 4 : 0} cabeza={cab} brazoI={{ e: [-200, 130], m: [-150, 230] }} brazoD={{ e: [200, 130], m: [150, 230] }} />}
        <rect x={-156} y={360} width={312} height={60} fill="#c89a50" {...P} /><path d="M-60,360 L-60,420 M0,360 L0,420 M60,360 L60,420" stroke={INK} strokeWidth={5} />
      </g>
    </g>
  );
};

/** Neurona con cara; on 0-1 encendida */
const Neurona: React.FC<{ x: number; y: number; s: number; on: number; seed: number }> = ({ x, y, s, on, seed }) => {
  const c = mix('#4a4a8a', '#ffd23f', on);
  return (
    <g transform={`translate(${x},${y}) scale(${s}) rotate(${seed * 47})`}>
      <circle r={150} fill="#ffe27a" opacity={on * 0.35} filter="url(#sz-bl)" />
      {Array.from({ length: 7 }).map((_, i) => { const a = (i / 7) * Math.PI * 2, r = 130 + rnd(seed * 9 + i) * 60; return <Tubo key={i} d={`M${Math.cos(a) * 40},${Math.sin(a) * 40} Q${Math.cos(a + 0.3) * 90},${Math.sin(a + 0.3) * 90} ${Math.cos(a) * r},${Math.sin(a) * r}`} w={17} c={c} borde={9} />; })}
      <circle r={68} fill={c} {...P} strokeWidth={7} /><ellipse cx={-22} cy={-34} rx={20} ry={10} fill="#fff" opacity={0.7} />
      <g transform={`rotate(${-seed * 47})`}><Ojitos y={-4} sep={24} r={17} tipo={on > 0.5 ? 'normal' : 'cerrados'} piel={c} /><Boquita y={28} tipo={on > 0.5 ? 'o' : 'plana'} w={16} /></g>
    </g>
  );
};

/** Trazo de EEG: lento 0-1 */
const EEG: React.FC<{ x: number; y: number; w: number; lento: number; c?: string; sw?: number }> = ({ x, y, w, lento, c = '#9af0ff', sw = 14 }) => {
  const f = useCurrentFrame();
  const amp = 24 + lento * 130, fr = 16 - lento * 13;
  const d = 'M' + Array.from({ length: 150 }).map((_, i) => { const u = i / 149; return `${(x + u * w).toFixed(1)},${(y + Math.sin(u * fr * Math.PI * 2 - f / 5) * amp + Math.sin(u * 61 + f / 2) * 10 * (1 - lento)).toFixed(1)}`; }).join(' L');
  return <g fill="none" strokeLinejoin="round" strokeLinecap="round"><path d={d} stroke={INK} strokeWidth={sw + 14} /><path d={d} stroke={c} strokeWidth={sw} /></g>;
};

const Grafica: React.FC<{ d: string; t: number; children?: React.ReactNode; c?: string; largo?: number }> = ({ d, t, children, c = '#ffd23f', largo = 1500 }) => (
  <g>
    <rect x={90} y={560} width={900} height={960} rx={50} fill="#0e1636" fillOpacity={0.72} stroke={INK} strokeWidth={9} />
    {[0, 1, 2, 3].map((k) => <line key={k} x1={170} x2={930} y1={700 + k * 200} y2={700 + k * 200} stroke="#fff" opacity={0.16} strokeWidth={4} strokeDasharray="12 12" />)}
    <path d="M170,620 L170,1360 L950,1360" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" />
    <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={largo} strokeDashoffset={largo * (1 - t)}><path d={d} stroke={INK} strokeWidth={34} /><path d={d} stroke={c} strokeWidth={20} /></g>
    {children}
  </g>
);

const Dormido: React.FC<{ x: number; y: number; s: number; r?: Rasgos }> = ({ x, y, s, r = GODIN }) => {
  const f = useCurrentFrame();
  return <g><Persona r={r} x={x} y={y} s={s} inclina={16 + Math.sin(f / 16) * 4} cabeza={{ dormido: true, boca: Math.sin(f / 16) > 0 ? 'o' : 'plana' }} brazoI={{ e: [-220, 230], m: [-60, 270] }} brazoD={{ e: [220, 230], m: [60, 280] }} /><Zzz x={x + 170 * s} y={y - 330 * s} s={1.3 * s} /></g>;
};

// =============== planos ===============
const P1: React.FC = () => { // ¿Por qué a veces despiertas peor después de una siesta?
  const f = useCurrentFrame();
  if (f < 66) {
    const c = camViaje(f, [[0, 540, 990, 1.05], [36, 540, 960, 1.2], [66, 540, 830, 7]]);
    return <Stage bokeh={false}><Cam {...c}><Sala><Sillon y={1180} c="#3f6fae" /><Persona r={DESPEINADO} x={540} y={1180} s={1.1} mov={susto(f, 3)} inclina={Math.sin(f / 9) * 6} cabeza={{ boca: 'ondulada', cejas: 'cansado', parpado: 0.5, ojeras: 1, mira: [Math.sin(f / 6), 0] }} {...pose('encoge', f)} /></Sala></Cam><rect width={1080} height={1920} fill="#2a1a5a" opacity={lin(f, [56, 66], [0, 1])} /></Stage>;
  }
  const g = f - 66;
  return <LaminaDoc tono="noche"><Impacto x={540} y={1050} t={g / 16} r={560} c="#d0c0ff" /><g transform={`translate(540,1060) scale(${ip(g, [0, 16], [2.4, 1])})`}><CerebroReal x={0} y={0} s={1.15} izq="dormido" der="dormido" /></g></LaminaDoc>;
};
const P2: React.FC = () => { // Porque te despertaste en el sótano del sueño.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={ip(f, [0, 50], [540, 640])} cy={ip(f, [0, 34], [700, 1740])} s={ip(f, [0, 34, 80], [1, 1.35, 1.45])}><Edificio nivel={3} r={DESPEINADO} alarma={f > 26} cab={f > 26 ? { boca: 'o', cejas: 'preocupado', parpado: 0.4, ojeras: 1 } : { dormido: true }} /></Cam></Stage>;
};
const P3: React.FC = () => { // Ibas a cerrar los ojos
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={490} cy={1000} s={ip(f, [0, 38], [1.15, 1.45])}><Oficina><Persona r={GODIN} x={450} y={1180} s={1} inclina={ip(f, [16, 38], [0, 12])} cabeza={{ boca: 'bostezo', cejas: 'cansado', parpado: ip(f, [0, 24], [0.3, 0.9]), dormido: f > 26 }} /></Oficina></Cam></Stage>;
};
const P4: React.FC = () => { // cinco minutitos.
  const f = useCurrentFrame();
  const t = f < 24 ? '5:00' : f < 30 ? '47:12' : '1:58:03';
  return <LaminaDoc tono="petroleo"><Celular x={540} y={1060} s={1.5} texto={f < 30 ? t : '118:03'} r={Math.sin(f / 6) * 4} ojos={f < 24 ? 'feliz' : 'susto'} />{f > 23 && <Impacto x={540} y={960} t={(f - 23) / 14} r={600} c="#fff6a0" />}</LaminaDoc>;
};
const P5: React.FC = () => { // Abres uno…
  const f = useCurrentFrame();
  return <Stage fondo="noche"><g transform={`translate(${540 + Math.sin(f / 5) * 6},1060) scale(${ip(f, [0, 48], [2, 2.35])}) rotate(-6)`}><CabezaPersona r={DESPEINADO} dormido={f < 8} ojoGuino={f >= 8} parpadea={false} parpado={0.15} boca="ondulada" cejas="cansado" ojeras={1} mira={[Math.sin(f / 5), 0]} /></g></Stage>;
};
const P6: React.FC = () => { // y no sabes qué hora es,
  const f = useCurrentFrame();
  return <LaminaDoc tono="ambar"><Reloj x={540} y={960} r={270} hora={f / 5} ojos="sueño" />{[[170, 640, 100], [920, 660, 110], [180, 1390, 120], [900, 1420, 110]].map(([x, y, r], i) => <g key={i} transform={`rotate(${Math.sin(f / 5 + i) * 14},${x},${y})`}><Reloj x={x} y={y} r={r} hora={3 * i - f / (4 + i)} ojos={i % 2 ? 'normal' : 'sueño'} /></g>)}</LaminaDoc>;
};
const P7: React.FC = () => { // qué día es,
  const f = useCurrentFrame();
  return <Stage fondo="calor">{Array.from({ length: 11 }).map((_, i) => { const a = i * 0.9 + f / 20, r = 130 + i * 44; return <HojaCal key={i} x={580 + Math.cos(a) * r * 0.8} y={1040 + Math.sin(a) * r} s={0.95} r={Math.sin(f / 5 + i) * 24} c={['#e8453a', '#3f7fe0', '#4cba6a', '#8a5ae0'][i % 4]}><Txt x={0} y={34} t="?" s={120} c="#ffd23f" /></HojaCal>; })}</Stage>;
};
const P8: React.FC = () => { // ni cómo te llamas.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1010} s={ip(f, [0, 50], [1.05, 1.18])}><Bano lavaboY={1690}><Persona r={DESPEINADO} x={540} y={1130} s={1} cabeza={{ boca: 'ondulada', cejas: 'preocupado', parpado: 0.4, ojeras: 1, mira: [0, 1] }} brazoI={{ e: [-260, 230], m: [-150, 220], mano: 'puño' }} brazoD={{ e: [260, 230], m: [150, 220], mano: 'puño' }} />
    <g transform={`translate(540,1390) rotate(${Math.sin(f / 7) * 4}) scale(${pop(f, 2)})`}><rect x={-190} y={-130} width={380} height={260} rx={30} fill="#fff" {...P} strokeWidth={9} /><path d="M-190,-60 L-190,-100 Q-190,-130 -160,-130 L160,-130 Q190,-130 190,-100 L190,-60 Z" fill="#3f7fe0" {...P} /><Txt x={0} y={72} t="¿ ? ?" s={110} c="#ffd23f" /></g></Bano></Cam></Stage>;
};
const P9: React.FC = () => { // Dormir es como bajar en elevador.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={ip(f, [0, 66], [820, 860])} s={ip(f, [0, 66], [0.98, 0.82])}><Edificio nivel={ip(f, [22, 68], [0, 0.9])} cab={{ boca: 'bostezo', cejas: 'cansado', parpado: 0.6 }} /></Cam></Stage>;
};
const P10: React.FC = () => { // Primero pasas por el sueño ligero:
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={ip(f, [0, 60], [1060, 1240])} s={1.08}><Edificio nivel={ip(f, [0, 60], [1, 1.6], L)} /></Cam><g><rect x={90} y={1440} width={900} height={170} rx={30} fill="#0e1636" {...P} /><EEG x={130} y={1525} w={820} lento={0.05} /></g></Stage>;
};
const P11: React.FC = () => { // ahí, cualquier ruido te despierta.
  const f = useCurrentFrame();
  const d = f > 24;
  return <Stage bokeh={false}><Cam cx={540} cy={1000} s={ip(f, [0, 24, 30], [1.05, 1.15, 1.3])}><Parque>{!d ? <Dormido x={500} y={1160} s={0.95} /> : <Pers r={DESPEINADO} x={500} y={1160} s={0.95} mov={susto(f, 24)} cabeza={{ boca: 'abierta', cejas: 'arriba', parpadea: false }} brazoI={{ e: [-280, -20], m: [-300, -200], mano: 'abierta' }} brazoD={{ e: [280, -20], m: [300, -200], mano: 'abierta' }} />}<Mosquito x={ip(f, [0, 24], [1000, 760])} y={800 + Math.sin(f / 3) * 30} s={1.1} /></Parque></Cam>{d && <Impacto x={540} y={900} t={(f - 24) / 14} r={560} c="#fff6a0" />}</Stage>;
};
const P12: React.FC = () => { // Pero si te sigues,
  const f = useCurrentFrame();
  const n = ip(f, [0, 36], [1.5, 2.3], L);
  return <Stage bokeh={false}><Cam cx={680} cy={Y0 + n * H + 220} s={1.5}><Edificio nivel={n} /></Cam><Flechota x={190} y={1300} s={1.3} /></Stage>;
};
const P13: React.FC = () => { // más o menos a la media hora
  const f = useCurrentFrame();
  const k = lin(f, [4, 38], [0, 1]);
  const a = k * Math.PI;
  return <LaminaDoc tono="noche"><g transform="translate(540,960)"><circle r={330} fill="#c0553f" {...P} strokeWidth={9} /><circle r={296} fill="#fff6e6" {...P} /><path d={`M0,0 L0,-270 A270,270 0 0 1 ${Math.sin(a) * 270},${-Math.cos(a) * 270} Z`} fill="#8a7ae0" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 12 }).map((_, i) => <line key={i} y1={-286} y2={i % 3 ? -262 : -244} stroke={INK} strokeWidth={i % 3 ? 6 : 12} strokeLinecap="round" transform={`rotate(${i * 30})`} />)}<path d="M0,0 L0,-236" stroke={INK} strokeWidth={22} strokeLinecap="round" transform={`rotate(${k * 180})`} /><circle r={22} fill={INK} /><Ojitos x={-110} y={-50} sep={44} r={30} tipo="sueño" piel="#fff6e6" /><Boquita x={-110} y={24} tipo="bostezo" w={26} /></g><Txt x={540} y={1490} t={`≈ ${Math.round(k * 30)} min`} s={130} c="#ffd23f" /></LaminaDoc>;
};
const P14: React.FC = () => { // llegas al sótano:
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={ip(f, [0, 30], [620, 560])} cy={ip(f, [0, 16], [1560, 1760])} s={ip(f, [0, 34], [1.3, 1.1])}><Edificio nivel={ip(f, [0, 14], [2.4, 3])} /></Cam>{f > 12 && <Impacto x={780} y={1330} t={(f - 12) / 14} r={360} />}</Stage>;
};
const P15: React.FC = () => { // el sueño profundo.
  const f = useCurrentFrame();
  return <LaminaDoc tono="noche"><g transform={`translate(540,${1000 + Math.sin(f / 14) * 12})`}><CerebroReal x={0} y={0} s={ip(f, [0, 50], [1.35, 1.15])} izq="dormido" der="dormido" /></g><Zzz x={760} y={700} s={1.8} /><Callout x={400} y={1240} tx={430} ty={1540} t="Fase N3" s={1.6} o={lin(f, [8, 16], [0, 1])} /></LaminaDoc>;
};
const P16: React.FC = () => { // Tus neuronas se apagan y se encienden juntas,
  const f = useCurrentFrame();
  const on = Math.max(0, Math.min(1, 0.5 + 1.2 * Math.sin((f - 44) / 7)));
  const pts: [number, number, number][] = [[230, 620, 0.95], [620, 720, 1.15], [950, 580, 0.85], [320, 1010, 1.2], [800, 1080, 1.25], [170, 1370, 0.95], [540, 1400, 1.1], [930, 1450, 0.95]];
  return <LaminaDoc tono="noche"><defs><filter id="sz-bl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="24" /></filter></defs><g transform={`translate(540,1000) scale(${ip(f, [0, 82], [1.25, 1])}) translate(-540,-1000)`}>
    {[[0, 1], [0, 3], [1, 2], [1, 3], [1, 4], [3, 5], [3, 6], [4, 6], [4, 7], [2, 4]].map(([a, b], i) => <Tubo key={i} d={`M${pts[a][0]},${pts[a][1]} Q${(pts[a][0] + pts[b][0]) / 2 + 40},${(pts[a][1] + pts[b][1]) / 2 - 40} ${pts[b][0]},${pts[b][1]}`} w={14} c={mix('#3a3a7a', '#ffe88a', on)} />)}
    {pts.map(([x, y, s], i) => <Neurona key={i} x={x} y={y} s={s} on={on} seed={i} />)}</g></LaminaDoc>;
};
const P17: React.FC = () => { // en olas lentas y enormes.
  const f = useCurrentFrame();
  const ola = (x: number, k: number) => 1130 + k * 150 + Math.sin(x / 190 - f / (9 + k * 2) + k) * (120 - k * 16);
  const path = (k: number) => 'M' + Array.from({ length: 40 }).map((_, i) => `${-60 + i * 31},${ola(-60 + i * 31, k).toFixed(1)}`).join(' L') + ' L1200,2100 L-60,2100 Z';
  const yb = ola(540, 0), ang = Math.atan((ola(580, 0) - ola(500, 0)) / 80) * 57;
  return <Stage colores={['#5a4ac8', '#140a40']}><circle cx={850} cy={620} r={110} fill="#ffe8a0" {...P} /><circle cx={810} cy={590} r={18} fill="#e0c060" />
    <path d={path(0)} fill="#4a8af0" {...P} strokeWidth={9} />
    <g transform={`translate(540,${yb - 20}) rotate(${ang})`}><path d="M-300,-10 Q0,50 300,-10 Q260,60 0,66 Q-260,60 -300,-10 Z" fill="#ffd23f" {...P} /><g transform="translate(-20,-60) rotate(-14)"><Persona r={GODIN} x={0} y={-150} s={0.6} alto={280} inclina={14} cabeza={{ dormido: true, boca: 'o' }} /></g><Zzz x={90} y={-330} s={1.1} /></g>
    <path d={path(1)} fill="#3a6ad8" {...P} strokeWidth={9} /><path d={path(2)} fill="#2a4ab0" {...P} strokeWidth={9} />
    <EEG x={-60} y={1620} w={1200} lento={0.35} c="#ffd23f" sw={12} /></Stage>;
};
const P18: React.FC = () => { // Si la alarma suena ahí,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1740} s={ip(f, [0, 40], [1.1, 1.25])}><Edificio nivel={3} alarma cab={{ dormido: f < 24, boca: f < 24 ? 'plana' : 'o', parpado: 0.4, ojeras: 1 }} /></Cam><Celular x={260} y={1330} s={0.95 * pop(f, 2)} texto="4:30" suena ojos="susto" /></Stage>;
};
const P19: React.FC = () => { // el cuerpo se levanta…
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1000} s={1.08}><Recamara hora={0.6} camaY={1360}><Persona r={DESPEINADO} x={540} y={ip(f, [0, 12], [1420, 1130])} s={0.95} mov={susto(f, 8)} cabeza={{ boca: 'plana', cejas: 'cansado', parpado: 0.55, ojeras: 1, mira: [0, 0] }} brazoI={{ e: [-280, 10], m: [-430, -20], mano: 'abierta' }} brazoD={{ e: [280, 10], m: [430, -20], mano: 'abierta' }} />
    <path d="M100,1500 Q540,1400 980,1500 L1000,1800 L80,1800 Z" fill="#3f6fae" {...P} /><path d="M100,1500 Q540,1400 980,1500 L984,1560 Q540,1470 96,1560 Z" fill="#fff" {...P} />
    {f > 12 && <g transform="translate(540,640)"><path d="M-90,-20 q30,-60 90,-40 q80,-20 90,50 q-10,60 -90,50 q-90,10 -90,-60 Z" fill="none" stroke="#fff" strokeWidth={9} strokeDasharray="20 16" /><Txt x={0} y={34} t="?" s={90} c="#ff9ab8" /></g>}</Recamara></Cam></Stage>;
};
const P20: React.FC = () => { // pero el cerebro viene por las escaleras.
  const f = useCurrentFrame();
  const k = lin(f, [0, 80], [0.6, 3.4]);
  const n = Math.floor(k), u = k - n;
  const paso = (i: number): [number, number] => [130 + i * 200, 1500 - i * 170];
  const [x0, y0] = paso(n), [x1, y1] = paso(n + 1);
  const x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * u - Math.sin(u * Math.PI) * 70;
  return <Stage colores={['#5a4a9a', '#140a30']}>
    <rect x={0} y={420} width={1080} height={1500} fill="#4a3a80" opacity={0.6} />{Array.from({ length: 24 }).map((_, i) => <rect key={i} x={(i % 4) * 290 - (Math.floor(i / 4) % 2) * 140} y={440 + Math.floor(i / 4) * 170} width={270} height={150} rx={10} fill="#5a4a98" stroke="#2a1a50" strokeWidth={5} />)}
    {[0, 1, 2, 3, 4, 5].map((i) => { const [sx, sy] = paso(i); return <g key={i}><rect x={sx - 100} y={sy} width={1400} height={1000} fill={i % 2 ? '#c8a070' : '#b88a5a'} {...P} strokeWidth={8} /><rect x={sx - 100} y={sy} width={200} height={26} fill="#f0d0a0" stroke={INK} strokeWidth={5} /></g>; })}
    <g transform={`translate(${x},${y - 196}) scale(0.92) rotate(${Math.sin(f / 5) * 6})`}><Cerebro ojos="sueño" boca="bostezo" patas={1.4} /></g><Gota x={x + 150} y={y - 240 + (f % 20) * 4} s={1.2} /><Gota x={x - 150} y={y - 210 + ((f + 9) % 20) * 4} /></Stage>;
};
const P21: React.FC = () => { // Se llama inercia del sueño,
  const f = useCurrentFrame();
  const x = ip(f, [0, 64], [700, 600], L);
  return <Stage bokeh={false}><Cam cx={540} cy={1010} s={ip(f, [0, 62], [1.02, 1.14])}><Calle blur={0}><g transform={`translate(${x},1120) scale(0.95) rotate(${8 + Math.sin(f / 7) * 3})`}><Cerebro ojos="sueño" boca="triste" patas={1} /></g>
    <path d={`M${x - 60},1300 Q${(x + 240) / 2},1420 330,1300`} fill="none" stroke={INK} strokeWidth={26} strokeDasharray="34 16" /><path d={`M${x - 60},1300 Q${(x + 240) / 2},1420 330,1300`} fill="none" stroke="#c8ccd8" strokeWidth={13} strokeDasharray="34 16" />
    <circle cx={230} cy={1240} r={140} fill="#3a3a4c" {...P} strokeWidth={9} /><ellipse cx={180} cy={1180} rx={44} ry={22} fill="#fff" opacity={0.6} transform="rotate(-30,180,1180)" /><Ojitos x={230} y={1230} sep={44} r={28} tipo="cerrados" piel="#3a3a4c" /><path d="M176,1235 q22,20 44,0 M240,1235 q22,20 44,0" stroke="#fff" strokeWidth={7} fill="none" /><Zzz x={290} y={1080} s={1.3} /></Calle></Cam></Stage>;
};
const P22: React.FC = () => { // y suele durar entre quince minutos y una hora.
  const f = useCurrentFrame();
  const t = lin(f, [4, 72], [0, 1]);
  const px = 170 + t * 740, py = 1290 - 560 * (1 - Math.exp(-t * 3.2));
  const d = 'M' + Array.from({ length: 40 }).map((_, i) => { const u = i / 39; return `${170 + u * 740},${1290 - 560 * (1 - Math.exp(-u * 3.2))}`; }).join(' L');
  return <LaminaDoc tono="petroleo"><Grafica d={d} t={t} c="#a6ff3c" largo={1050}>
    {[[355, '15'], [910, '60']].map(([x, n]) => <g key={n as string}><line x1={x as number} x2={x as number} y1={640} y2={1376} stroke="#ffd23f" strokeWidth={6} strokeDasharray="16 12" /><Txt x={x as number} y={1450} t={n + ' min'} s={52} c="#ffd23f" /></g>)}
    <g transform={`translate(${px},${py}) scale(0.4)`}><Cerebro ojos={t < 0.25 ? 'sueño' : t < 0.7 ? 'normal' : 'feliz'} boca={t < 0.4 ? 'bostezo' : 'grande'} /></g></Grafica><Callout x={172} y={720} tx={240} ty={650} t="Qué tan alerta estás" s={1.2} /></LaminaDoc>;
};
const P23: React.FC = () => { // ¿El truco?
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1000} s={1.12}><Aula><Pers r={REPARTO.doctora} x={540} y={1140} s={1} mov={rebote(f, 1, 0.4)} cabeza={{ boca: 'sonrisa', cejas: 'picaro' }} brazoD={{ e: [270, 130], m: [250, -100], mano: 'señala' }} /></Aula></Cam></Stage>;
};
const P24: React.FC = () => { // Siesta de veinte minutos,
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={560} cy={1240} s={ip(f, [0, 48], [1.0, 1.14])}><Edificio nivel={ip(f, [0, 14, 30, 48], [1.6, 1.9, 1.9, 1.0])} r={GODIN} cab={f < 24 ? { dormido: true } : { boca: 'grande', cejas: 'arriba' }} /></Cam><Celular x={250} y={1290} s={1.0 * pop(f, 6)} texto="20:00" suena={f > 22 && f < 40} ojos="feliz" /><Palomita x={420} y={1530} s={1.2 * pop(f, 26)} /></Stage>;
};
const P25: React.FC = () => { // y antes de las tres de la tarde,
  const f = useCurrentFrame();
  return <LaminaDoc tono="ambar"><g transform={`translate(540,1010) scale(${ip(f, [0, 46], [1, 1.1])})`}><circle r={384} fill="#c0553f" {...P} strokeWidth={10} /><circle r={344} fill="#fff6e6" {...P} /><path d="M0,0 L0,-330 A330,330 0 0 1 330,0 Z" fill="#a6ff3c" stroke={INK} strokeWidth={6} /><path d="M0,0 L330,0 A330,330 0 0 1 0,330 Z" fill="#ff8a7a" opacity={lin(f, [18, 28], [0, 1])} stroke={INK} strokeWidth={6} />
    {[['12', 0, -260], ['3', 270, 24], ['6', 0, 300], ['9', -270, 24]].map(([n, x, y]) => <Txt key={n} x={x as number} y={y as number} t={n as string} s={74} c="#fff" />)}
    <path d="M0,0 L0,-170" stroke={INK} strokeWidth={26} strokeLinecap="round" transform={`rotate(${ip(f, [0, 24], [30, 88])})`} /><path d="M0,0 L0,-250" stroke={INK} strokeWidth={16} strokeLinecap="round" transform={`rotate(${ip(f, [0, 24], [0, 360])})`} /><circle r={24} fill={INK} />
    <Palomita x={150} y={-150} s={0.9 * pop(f, 6)} /><Tache x={150} y={160} s={0.9 * pop(f, 26)} /></g></LaminaDoc>;
};
const P26: React.FC = () => { // para no robarle sueño a la noche.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1000} s={ip(f, [0, 56], [1, 1.1])}><NocheNevada farol={false} muneco={false}>
    <path d="M720,560 Q690,470 770,460 Q800,370 900,390 Q1010,360 1030,460 Q1110,480 1080,560 Z" fill="#6a7ab0" {...P} strokeWidth={8} /><g transform="translate(760,800)"><circle r={190} fill="#fff0a0" opacity={0.2} /><path d="M-20,-170 a170,170 0 1 0 150,230 a140,140 0 1 1 -150,-230 Z" fill="#ffe8a0" {...P} strokeWidth={9} /><Ojitos x={-90} y={20} sep={34} r={24} tipo="susto" piel="#ffe8a0" /><Boquita x={-80} y={80} tipo="o" w={24} /></g>
    <g transform={`translate(${ip(f, [0, 56], [440, 260])},${1240 + Math.abs(Math.sin(f / 3)) * -24})`}><path transform="translate(80,0)" d="M110,-190 Q290,-230 290,-50 Q280,110 130,90 Q40,60 60,-80 Z" fill="#c8a070" {...P} strokeWidth={8} /><Txt x={270} y={0} t="Zzz" s={78} c="#6ec8ff" /><path d="M-130,-60 Q-130,-170 0,-170 Q130,-170 130,-60 L130,130 L-130,130 Z" fill="#8a7ae0" {...P} strokeWidth={8} /><rect x={-134} y={-90} width={268} height={76} fill="#1a1824" {...P} /><Ojitos y={-52} sep={48} r={30} tipo="normal" mira={[1, 0]} piel="#1a1824" /><Boquita y={30} tipo="grande" w={34} />{[-60, 60].map((x, i) => <Tubo key={x} d={`M${x},130 L${x + Math.sin(f / 2 + i * 3) * 34},220`} w={34} c="#8a7ae0" />)}</g></NocheNevada></Cam></Stage>;
};
const P27: React.FC = () => { // ¿Tienes tiempo de sobra?
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1010} s={ip(f, [0, 42], [1, 1.12])}><Playa><Persona r={{ ...GODIN, ropa: 'playera', color: '#ff8a3a', colorS: '#d86a1e', color2: '#ffd23f', manga: 'corta', lentes: true, lentesForma: 'sol', extras: [] }} x={540} y={1160} s={0.95} cabeza={{ boca: 'sonrisa', cejas: 'arriba' }} brazoI={{ e: [-300, -60], m: [-120, -240] }} brazoD={{ e: [300, -60], m: [120, -240] }} brazosDelante={false} /><Tubo d="M80,1500 Q540,1720 1000,1500" w={150} c="#4cba6a" /><Tubo d="M80,1500 Q540,1720 1000,1500" w={30} c="#ffd23f" /></Playa></Cam></Stage>;
};
const P28: React.FC = () => { // Noventa minutos: un ciclo completo, más o menos.
  const f = useCurrentFrame();
  const pts: [number, number][] = [[170, 700], [230, 850], [330, 1020], [440, 1240], [600, 1250], [720, 1040], [800, 880], [880, 720]];
  const d = `M170,700 C210,800 230,860 330,1020 S430,1250 520,1250 S680,1120 720,1040 S820,800 890,700`;
  const t = lin(f, [4, 70], [0, 1]), q = t * 7, n = Math.min(6, Math.floor(q)), u = q - n;
  const x = pts[n][0] + (pts[n + 1][0] - pts[n][0]) * u, y = pts[n][1] + (pts[n + 1][1] - pts[n][1]) * u;
  return <LaminaDoc tono="noche"><Grafica d={d} t={t} largo={1420}>
    {[['Ligero', 860], ['Profundo', 1170]].map(([n2, yy]) => <text key={n2} x={530} y={yy as number} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={700} fontSize={36} fill="#fff" opacity={0.85}>{n2}</text>)}
    <Txt x={190} y={1450} t="0" s={52} c="#ffd23f" /><Txt x={860} y={1450} t="90 min" s={56} c="#ffd23f" /><g transform={`translate(${x},${y}) scale(0.42)`}><CabezaPersona r={GODIN} dormido={t < 0.96} boca={t < 0.96 ? 'o' : 'grande'} /></g></Grafica>{t >= 1 && <Palomita x={860} y={600} s={1.1 * pop(f, 70)} />}</LaminaDoc>;
};
const P29: React.FC = () => { // ¿Ya despertaste hecho un zombi?
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1000} s={ip(f, [0, 60], [1, 1.3])}><NocheNevada><Pers r={ZOMBI} x={540 + Math.sin(f / 8) * 30} y={1130} s={1} inclina={Math.sin(f / 8) * 12} mov={rebote(f, 0.7, 0.8)} cabeza={{ boca: 'abierta', cejas: 'cansado', parpado: 0.5, ojeras: 1, mira: [Math.sin(f / 9), -0.6] }} brazoI={{ e: [-240, -10], m: [-250, -150 + Math.sin(f / 5) * 20], mano: 'abierta' }} brazoD={{ e: [240, 20], m: [260, -110 - Math.sin(f / 5) * 20], mano: 'abierta' }} /></NocheNevada></Cam></Stage>;
};
const P30: React.FC = () => { // Busca luz,
  const f = useCurrentFrame();
  const a = ip(f, [2, 16], [0, 1]);
  return <Stage colores={['#7a6a9a', '#2a1a40']} bokeh={false}><Cam cx={540} cy={1000} s={1.05}><rect x={-200} y={-200} width={1500} height={2300} fill={mix('#3a3050', '#f0c890', a)} /><rect x={110} y={440} width={860} height={860} rx={20} fill="#c87a3a" {...P} strokeWidth={10} /><rect x={150} y={480} width={780} height={780} fill={mix('#2a3a6a', '#8adcff', a)} {...P} />
    <g transform="translate(540,800)" opacity={a}>{Array.from({ length: 12 }).map((_, i) => <path key={i} d="M-22,-210 L0,-300 L22,-210 Z" fill="#ffb03a" {...P} transform={`rotate(${i * 30 + f})`} />)}<circle r={180} fill="#ffd23f" {...P} strokeWidth={8} /><Ojitos y={-20} sep={62} r={38} tipo="feliz" piel="#ffd23f" /><Boquita y={48} tipo="grande" w={44} /></g><path d="M540,480 L540,1260" stroke="#c87a3a" strokeWidth={20} opacity={0.4} />
    {[-1, 1].map((sg) => <g key={sg}><path d={`M${540 + sg * (10 + a * 330)},420 L${540 + sg * 520},420 L${540 + sg * 520},1340 L${540 + sg * (10 + a * 370)},1340 Z`} fill="#8a4a9a" {...P} strokeWidth={8} />{[0.3, 0.6].map((k) => <line key={k} x1={540 + sg * (10 + a * 330 + k * (510 - a * 330))} x2={540 + sg * (10 + a * 360 + k * (510 - a * 360))} y1={430} y2={1330} stroke="#5a2a6a" strokeWidth={9} />)}</g>)}
    <Pers r={a > 0.6 ? DESPEINADO : ZOMBI} x={540} y={1430} s={0.8} cabeza={{ boca: a > 0.6 ? 'sonrisa' : 'plana', cejas: 'arriba', parpado: 0.6 - a * 0.5 }} brazoI={{ e: [-300, -40], m: [-430, -190], mano: 'puño' }} brazoD={{ e: [300, -40], m: [430, -190], mano: 'puño' }} /></Cam></Stage>;
};
const P31: React.FC = () => { // échate agua en la cara
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1000} s={1.15}><Bano vapor={false} lavaboY={1500}><Persona r={DESPEINADO} x={540} y={1160} s={1.02} mov={susto(f, 5)} cabeza={{ boca: 'o', dormido: true, cejas: 'arriba' }} brazoI={{ e: [-250, 150], m: [-170, -110], mano: 'abierta' }} brazoD={{ e: [250, 150], m: [170, -110], mano: 'abierta' }} />{Array.from({ length: 16 }).map((_, i) => { const a = (i / 16) * Math.PI * 2, r = 130 + ((f * 13 + i * 31) % 300); return <Gota key={i} x={540 + Math.cos(a) * r} y={940 + Math.sin(a) * r * 0.8} s={1 + rnd(i) * 1.1} o={1 - (r - 130) / 330} />; })}</Bano></Cam></Stage>;
};
const P32: React.FC = () => { // y no manejes hasta despejarte.
  const f = useCurrentFrame();
  const w = Math.sin(f / 5) * 5;
  return <Stage bokeh={false}><Cam cx={540} cy={1050} s={ip(f, [0, 64], [1, 1.12])}><Calle blur={3}><g transform={`translate(540,1180) rotate(${w})`}>
    <ellipse cy={360} rx={440} ry={50} fill="#000" opacity={0.3} />{[-300, 300].map((x) => <rect key={x} x={x - 60} y={230} width={120} height={130} rx={24} fill="#2a2a34" {...P} />)}
    <path d="M-270,-40 L-210,-300 Q-200,-340 -150,-340 L150,-340 Q200,-340 210,-300 L270,-40 Z" fill="#c02a30" {...P} strokeWidth={9} /><path d="M-226,-50 L-178,-280 Q-172,-300 -146,-300 L146,-300 Q172,-300 178,-280 L226,-50 Z" fill="#bfe8ff" {...P} />
    <g transform="translate(0,-160) scale(0.62) rotate(12)"><CabezaPersona r={DESPEINADO} boca="bostezo" cejas="cansado" parpado={0.75} ojeras={1} /></g>
    <path d="M-370,20 Q-370,-60 -290,-60 L290,-60 Q370,-60 370,20 L370,230 Q370,280 320,280 L-320,280 Q-370,280 -370,230 Z" fill="#e8453a" {...P} strokeWidth={9} />{[-260, 260].map((x) => <g key={x}><circle cx={x} cy={70} r={62} fill="#fff6c0" {...P} strokeWidth={8} /><Ojitos x={x} y={70} sep={0} r={30} tipo="sueño" piel="#e8453a" /></g>)}<rect x={-140} y={60} width={280} height={90} rx={30} fill="#3a3a4c" {...P} /><rect x={-340} y={190} width={680} height={46} rx={20} fill="#c8ccd8" {...P} /></g></Calle></Cam><Tache x={830} y={690} s={1.7 * pop(f, 8)} /></Stage>;
};
const P33: React.FC = () => { // Y si necesitas siesta todos los días aunque duermas bien,
  const f = useCurrentFrame();
  return <Stage fondo="noche"><Cam cx={540} cy={960} s={ip(f, [0, 96], [1, 1.06])}><rect x={60} y={500} width={960} height={600} rx={40} fill="#c87a3a" {...P} strokeWidth={9} /><rect x={90} y={530} width={900} height={540} rx={26} fill="#f4e0b8" {...P} />
    {Array.from({ length: 7 }).map((_, i) => <HojaCal key={i} x={i < 4 ? 210 + i * 220 : 320 + (i - 4) * 220} y={i < 4 ? 670 : 930} s={0.74} c={['#e8453a', '#3f7fe0', '#4cba6a', '#8a5ae0'][i % 4]}><g transform={`scale(${pop(f, 4 + i * 6)})`}><Txt x={0} y={26} t="Zzz" s={78} c="#6ec8ff" /></g></HojaCal>)}
    <Dormido x={540} y={1440} s={0.72} r={{ ...GODIN, color: '#ffd8a0', colorS: '#e0b478' }} /><rect x={-200} y={1610} width={1500} height={50} fill="#a8774e" {...P} /><rect x={-200} y={1660} width={1500} height={500} fill="#8a5e3a" {...P} /></Cam></Stage>;
};
const P34: React.FC = () => { // coméntalo con tu médico.
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={540} cy={1000} s={1.06}><Consultorio><Pers r={REPARTO.doctora} x={770} y={1120} s={0.84} cabeza={{ boca: 'sonrisa', mira: [-1, 0] }} {...pose('piensa', f)} /><Pers r={GODIN} x={300} y={1140} s={0.84} cabeza={{ boca: 'plana', cejas: 'cansado', parpado: 0.35, mira: [1, 0] }} brazoD={{ e: [260, 170], m: [290, 20], mano: 'abierta' }} /></Consultorio></Cam></Stage>;
};
const Trabajo: React.FC<{ jefe: any; g: React.ReactNode; jx?: number }> = ({ jefe, g, jx = 850 }) => <Oficina>{g}<Persona r={{ ...REPARTO.beto, ropa: 'saco', color: '#4a5a8a', colorS: '#34426a', color2: '#ffd23f', accesorio: '#e8323c', manga: 'larga' }} x={jx} y={1050} s={0.78} cabeza={jefe} {...pose('jarras', 0)} /></Oficina>;
const P35: React.FC = () => { // Si te cachan en la oficina…
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={ip(f, [0, 54], [480, 580])} cy={1000} s={ip(f, [0, 54], [1.1, 1.18])}><Trabajo jx={ip(f, [6, 26], [1300, 850])} jefe={{ boca: 'plana', cejas: 'enojo', mira: [-1, 0.5] }} g={<Dormido x={390} y={1210} s={0.85} />} /></Cam></Stage>;
};
const P36: React.FC = () => { // no estabas dormido:
  const f = useCurrentFrame();
  return <Stage bokeh={false}><Cam cx={ip(f, [0, 40], [540, 440])} cy={1000} s={1.25}><Trabajo jefe={{ boca: 'o', cejas: 'picaro', mira: [-1, 0] }} g={<Persona r={DESPEINADO} x={390} y={1170} s={0.9} mov={susto(f, 3)} cabeza={{ boca: 'dientes', cejas: 'arriba', mira: [1, 0], sudor: 1, parpadea: false }} brazoI={{ e: [-280, 60], m: [-250, -110], mano: 'abierta' }} brazoD={{ e: [260, 60], m: [230, -110], mano: 'abierta' }} />} /></Cam></Stage>;
};
const P37: React.FC = () => { // estabas en mantenimiento.
  const f = useCurrentFrame();
  const giro = Math.sin(f / 4) * 24;
  return <Stage bokeh={false}><Cam cx={540} cy={1010} s={ip(f, [0, 110], [1, 1.12])}><Oficina silla={false}>
    <Persona r={GODIN} x={390} y={1170} s={0.92} mov={salto(f, 6, 60)} cabeza={{ boca: 'grande', cejas: 'picaro', ojoGuino: f > 50 && f < 80 }} {...pose('pulgar', f)} />
    <g transform="translate(390,812)"><path d="M-170,30 Q-170,-130 0,-140 Q170,-130 170,30 Z" fill="#ffd23f" {...P} strokeWidth={8} /><path d="M-26,-138 L-26,24 M26,-138 L26,24" stroke="#e0a820" strokeWidth={12} /><rect x={-206} y={16} width={412} height={34} rx={17} fill="#ffd23f" {...P} strokeWidth={7} /><circle cy={-50} r={34} fill="#fff" {...P} /></g>
    <g transform={`translate(830,900) scale(${0.72 * pop(f, 10)})`}><Cerebro ojos="feliz" boca="grande" patas={0.4} /><g transform="translate(0,-150)"><path d="M-120,20 Q-120,-90 0,-96 Q120,-90 120,20 Z" fill="#ff8a3a" {...P} strokeWidth={8} /><rect x={-150} y={10} width={300} height={28} rx={14} fill="#ff8a3a" {...P} /></g><g transform={`translate(-230,20) rotate(${giro})`}><path d="M-18,-20 L-18,150 Q0,176 18,150 L18,-20 Q60,-50 46,-110 L16,-80 L-16,-80 L-46,-110 Q-60,-50 -18,-20 Z" fill="#c8ccd8" {...P} strokeWidth={8} /></g></g>
    </Oficina>
    {[120, 960].map((x) => <g key={x} transform={`translate(${x},1640)`}><path d="M-26,-190 L26,-190 L74,0 L-74,0 Z" fill="#ff7a2a" {...P} strokeWidth={8} /><path d="M-42,-120 L42,-120 L54,-70 L-54,-70 Z" fill="#fff" stroke={INK} strokeWidth={5} /><rect x={-100} y={-6} width={200} height={30} rx={10} fill="#ff7a2a" {...P} /></g>)}</Cam></Stage>;
};

const PLANOS: PlanoDef[] = [
  [0, P1], [101, P2, 'zoom'], [188, P3, 'fundido'], [226, P4, 'barrido'], [269, P5, 'zoom'], [302, P6, 'iris'], [346, P7, 'barrido'], [374, P8, 'barrido'], [428, P9, 'fundido'], [497, P10, 'empuje'],
  [562, P11, 'barrido'], [634, P12, 'empuje'], [669, P13, 'iris'], [716, P14, 'empuje'], [756, P15, 'zoom'], [809, P16, 'zoom'], [892, P17, 'barrido'], [963, P18, 'destello'], [1005, P19, 'barrido'], [1047, P20, 'empuje'],
  [1121, P21, 'barrido'], [1183, P22, 'zoom'], [1268, P23, 'destello'], [1297, P24, 'barrido'], [1346, P25, 'iris'], [1395, P26, 'fundido'], [1455, P27, 'barrido'], [1498, P28, 'zoom'], [1597, P29, 'destello'], [1659, P30, 'barrido'],
  [1689, P31, 'empuje'], [1724, P32, 'barrido'], [1789, P33, 'fundido'], [1885, P34, 'barrido'], [1933, P35, 'iris'], [1988, P36, 'zoom'], [2029, P37, 'destello'],
];
const CLAVES = ['peor', 'siesta?', 'sótano', 'minutitos.', 'hora', 'llamas.', 'elevador.', 'ligero:', 'ruido', 'media', 'profundo.', 'juntas,', 'enormes.', 'alarma', 'escaleras.', 'inercia', 'quince', 'truco?', 'veinte', 'tres', 'Noventa', 'zombi?', 'luz,', 'manejes', 'médico.', 'cachan', 'mantenimiento.'];

export const Componente: React.FC = () => (
  <Realce><Caricatura><Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} /></Caricatura></Realce>
);
