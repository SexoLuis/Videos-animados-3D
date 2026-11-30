/**
 * ¿Los discos de tu columna ya están tensos aunque no hagas nada? (2026-11-30)
 * 16 planos sincronizados con narracion.mp3 (44,6 s) + 1,8 s de remate.
 * Protagonista: El Godín. Secundaria: Dra. Lupe.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, INK, SW, Gota, Video, PlanoDef, mix } from '../../lib/base';
import { Ojitos, Boquita, Ojos } from '../../lib/Cuerpo';
import { Persona, REPARTO, Rasgos } from '../../lib/Reparto';
import { Ventana, Planta, Piso, Reloj } from '../../lib/Escenarios';
import tiempos from './tiempos.json';

export const TOTAL = 1391;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const GODIN = REPARTO.oficinista;
const LUPE = REPARTO.doctora;
const JEFE: Rasgos = {
  nombre: 'Jefe', piel: '#d89a6a', pielS: '#bc7e50', cachete: '#e8786e', peinado: 'calvo', pelo: '#6a5a50', peloBrillo: '#8a7a70',
  bigote: '#3a2a1e', ropa: 'camisa', color: '#5a6a8a', colorS: '#46546e', color2: '#ffd23f', manga: 'larga',
};
type BocaC = 'sonrisa' | 'o' | 'bostezo' | 'plana' | 'triste' | 'grande';

// ---------- escenarios ----------
/** Oficina: pared, ventana, cuadro, planta; children = personaje; luego escritorio con monitor, taza y papeles */
const Oficina: React.FC<{ mesaY?: number; children?: React.ReactNode; vapor?: boolean }> = ({ mesaY = 1380, children, vapor = true }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-400} y={-300} width={1880} height={2600} fill="#34425e" />
      {Array.from({ length: 16 }).map((_, i) => <rect key={i} x={-400 + i * 120} y={-300} width={60} height={mesaY + 300} fill="#3a4a68" />)}
      <Piso y={mesaY + 60} color="#3c3440" />
      <Ventana x={70} y={640} w={250} h={280} hora={0.2} cortina="#5a6a8a" />
      {/* reloj de pared */}
      <Reloj x={1000} y={860} r={60} hora={9 + f / 400} ojos="sueño" />
      <Planta x={980} y={mesaY - 20} s={0.9} />
      {/* silla con ruedas (respaldo) */}
      <rect x={350} y={mesaY - 470} width={380} height={420} rx={60} fill="#2a2a36" {...P} />
      <rect x={380} y={mesaY - 440} width={320} height={300} rx={46} fill="#3a3a4c" />
      {children}
      {/* escritorio */}
      <rect x={-100} y={mesaY} width={1280} height={40} fill="#a8774e" {...P} />
      <rect x={-100} y={mesaY + 40} width={1280} height={300} fill="#8a5e3a" {...P} />
      <rect x={60} y={mesaY + 80} width={260} height={110} rx={10} fill="#7a5232" {...P} strokeWidth={4} />
      <circle cx={190} cy={mesaY + 135} r={12} fill="#d8b070" {...P} strokeWidth={3} />
      {/* monitor sin texto */}
      <g transform={`translate(830,${mesaY})`}>
        <rect x={-20} y={-70} width={40} height={70} fill="#4a4a5a" {...P} />
        <rect x={-180} y={-330} width={360} height={260} rx={20} fill="#2a2a36" {...P} />
        <rect x={-160} y={-312} width={320} height={222} rx={8} fill="#2f6f9e" />
        {[0, 1, 2, 3].map((k) => <rect key={k} x={-130} y={-290 + k * 48} width={120 + ((k * 70 + Math.floor(f / 20) * 30) % 140)} height={22} rx={8} fill="#9fd4ff" opacity={0.7} />)}
      </g>
      {/* taza de café con vapor */}
      <g transform={`translate(150,${mesaY})`}>
        <path d="M-50,-110 L50,-110 L42,0 L-42,0 Z" fill="#f4f1ea" {...P} />
        <path d="M50,-86 q46,6 36,40 q-8,24 -42,22" fill="none" stroke={INK} strokeWidth={14} />
        <path d="M50,-86 q46,6 36,40 q-8,24 -42,22" fill="none" stroke="#f4f1ea" strokeWidth={6} />
        <rect x={-44} y={-104} width={88} height={14} fill="#6b3a1e" />
        {vapor && [0, 1].map((k) => <path key={k} d={`M${-16 + k * 30},-130 q-16,-30 0,-60 q16,-30 0,-60`} fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round"
          opacity={0.35 + 0.25 * Math.sin(f / 8 + k)} transform={`translate(${Math.sin(f / 10 + k) * 6},${-(f % 30) * 0.6})`} />)}
      </g>
      {/* papeles */}
      <g transform={`translate(420,${mesaY - 8}) rotate(-4)`}>
        <rect x={0} y={-16} width={200} height={16} fill="#fff" {...P} strokeWidth={4} />
        <rect x={10} y={-30} width={200} height={16} fill="#f4f1ea" {...P} strokeWidth={4} />
      </g>
    </g>
  );
};

/** Laboratorio de la Dra. Lupe: estantes con matraces y negatoscopio */
const Lab: React.FC<{ children?: React.ReactNode; rx?: number }> = ({ children, rx = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-400} y={-300} width={1880} height={2600} fill="#1f4a52" />
      <rect x={-400} y={1420} width={1880} height={900} fill="#16343a" {...P} />
      {[620, 900].map((y) => <rect key={y} x={-60} y={y} width={360} height={22} fill="#8a6a4a" {...P} strokeWidth={4} />)}
      {[[0, 620, '#7ed957'], [90, 620, '#ff8ac0'], [200, 620, '#6ec8ff'], [30, 900, '#ffd23f'], [160, 900, '#ff6a5a']].map(([x, y, c], i) => (
        <g key={i} transform={`translate(${x as number},${y as number})`}>
          <path d="M-14,-90 L14,-90 L14,-56 L40,-6 Q44,0 36,0 L-36,0 Q-44,0 -40,-6 L-14,-56 Z" fill="#dff4ff" {...P} strokeWidth={4} />
          <path d="M-30,-20 L30,-20 L38,-6 Q40,0 34,0 L-34,0 Q-40,0 -38,-6 Z" fill={c as string} />
          <circle cx={6} cy={-30 - ((f * 1.5 + i * 13) % 40)} r={5} fill="#fff" opacity={0.6} />
        </g>
      ))}
      {/* negatoscopio con columna */}
      <g transform="translate(830,820)">
        <rect x={-170} y={-230} width={340} height={430} rx={16} fill="#c8d4e0" {...P} />
        <rect x={-148} y={-208} width={296} height={386} rx={8} fill="#123a5a" />
        <rect x={-148} y={-208} width={296} height={386} rx={8} fill="#6ec8ff" opacity={0.12 + rx * 0.2} />
        {Array.from({ length: 6 }).map((_, k) => (
          <g key={k}>
            <rect x={-46} y={-190 + k * 62} width={92} height={42} rx={14} fill="#d8f0ff" opacity={0.85} />
            <rect x={-38} y={-146 + k * 62} width={76} height={16} rx={8} fill="#ffb3a0" opacity={0.8} />
          </g>
        ))}
      </g>
      {children}
    </g>
  );
};

/** Sala de juntas de los lunes */
const SalaJuntas: React.FC<{ children?: React.ReactNode; baja: number }> = ({ children, baja }) => (
  <g>
    <rect x={-400} y={-300} width={1880} height={2600} fill="#3a3448" />
    <Piso y={1500} color="#2c2834" />
    {/* rotafolio con gráfica (sin texto) */}
    <g transform="translate(830,700)">
      <line x1={-120} y1={360} x2={-60} y2={-20} stroke={INK} strokeWidth={12} />
      <line x1={120} y1={360} x2={60} y2={-20} stroke={INK} strokeWidth={12} />
      <rect x={-170} y={-190} width={340} height={300} rx={10} fill="#fff" {...P} />
      {[0, 1, 2, 3].map((k) => <rect key={k} x={-130 + k * 70} y={80 - (160 - k * 30 * baja)} width={46} height={160 - k * 30 * baja} fill={['#6ec8ff', '#7ed957', '#ffd23f', '#ff6a5a'][k]} {...P} strokeWidth={4} />)}
      <path d={`M-140,-140 L-60,-110 L20,${-120 + baja * 60} L130,${-100 + baja * 120}`} fill="none" stroke="#e0404a" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
    </g>
    {/* sillas vacías al fondo */}
    {[120, 430].map((x) => (
      <g key={x}>
        <rect x={x - 80} y={1000} width={160} height={260} rx={30} fill="#2a2a36" {...P} />
      </g>
    ))}
    {children}
    {/* mesa larga */}
    <path d="M-120,1420 L1200,1420 L1240,1560 L-160,1560 Z" fill="#7a5232" {...P} />
    <rect x={-160} y={1560} width={1400} height={40} fill="#5a3a22" {...P} />
    {/* tazas en la mesa */}
    {[150, 640].map((x) => (
      <g key={x} transform={`translate(${x},1450)`}>
        <path d="M-34,-70 L34,-70 L28,0 L-28,0 Z" fill="#f4f1ea" {...P} strokeWidth={5} />
        <rect x={-30} y={-64} width={60} height={10} fill="#6b3a1e" />
      </g>
    ))}
  </g>
);

// ---------- personajes nuevos ----------
/** Vértebra (vista de frente) con ojitos */
const Vertebra: React.FC<{ ojos?: Ojos; s?: number; color?: string; mira?: [number, number] }> = ({ ojos = 'normal', s = 1, color = '#f2e6cc', mira = [0, 0] }) => (
  <g transform={`scale(${s})`}>
    <path d="M-190,-10 L-110,-26 L-110,10 L-190,20 Z" fill={mix(color, '#000000', 0.08)} {...P} />
    <path d="M190,-10 L110,-26 L110,10 L190,20 Z" fill={mix(color, '#000000', 0.08)} {...P} />
    <rect x={-120} y={-60} width={240} height={120} rx={44} fill={color} {...P} />
    <rect x={-100} y={-48} width={70} height={20} rx={10} fill="#fff" opacity={0.45} />
    <Ojitos y={0} sep={42} r={22} tipo={ojos} mira={mira} piel={color} />
  </g>
);

/** Disco visto de lado (entre vértebras), aplasta 0-1 */
const DiscoLado: React.FC<{ w?: number; h?: number; aplasta?: number; ojos?: Ojos; boca?: BocaC; calor?: number }> = ({ w = 230, h = 70, aplasta = 0, ojos = 'normal', boca = 'sonrisa', calor = 0 }) => {
  const hh = h * (1 - aplasta * 0.25), ww = w * (1 + aplasta * 0.08);
  const c = mix('#ffb3a0', '#ff5a4a', calor);
  return (
    <g>
      {calor > 0.05 && <ellipse rx={ww * 0.75} ry={hh * 1.4} fill="#ff4a3a" opacity={calor * 0.35} filter="url(#blurD)" />}
      <rect x={-ww / 2} y={-hh / 2} width={ww} height={hh} rx={hh / 2} fill={c} {...P} />
      {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={-ww / 2 + 30 + i * (ww - 60) / 8} y1={-hh / 2 + 8} x2={-ww / 2 + 20 + i * (ww - 60) / 8 + (i % 2 ? 16 : -6)} y2={hh / 2 - 8} stroke={mix(c, '#000000', 0.25)} strokeWidth={4} />)}
      {ojos && <Ojitos y={-2} sep={34} r={hh * 0.26} tipo={ojos} piel={c} />}
      <Boquita y={hh * 0.3} tipo={boca} w={12} />
    </g>
  );
};

/** Disco visto desde arriba: centro gelatinoso + anillos de fibras de colágeno */
const Disco: React.FC<{ anillos?: number; ojos?: Ojos; boca?: BocaC; calor?: number; grieta?: number; tiembla?: number; mira?: [number, number]; tenso?: number }> = ({ anillos = 1, ojos = 'normal', boca = 'sonrisa', calor = 0, grieta = 0, tiembla = 1, mira = [0, 0], tenso = 0 }) => {
  const f = useCurrentFrame();
  const N = 6;
  const nucleo = Array.from({ length: 24 }).map((_, i) => {
    const a = (i / 24) * Math.PI * 2;
    const r = 130 + Math.sin(a * 3 + f / 4) * 8 * tiembla + Math.sin(a * 5 - f / 3) * 5 * tiembla;
    return `${i ? 'L' : 'M'}${Math.cos(a) * r},${Math.sin(a) * r}`;
  }).join(' ') + ' Z';
  return (
    <g>
      {Array.from({ length: N }).map((_, j) => {
        const k = N - 1 - j; // de fuera hacia dentro
        const vis = Math.max(0, Math.min(1, anillos * N - k));
        if (vis <= 0) return null;
        const r = 160 + k * 34;
        const vib = tenso * Math.sin(f * 2.2 + k) * 1.5;
        return (
          <g key={k} opacity={vis} transform={`scale(${0.9 + 0.1 * vis})`}>
            <circle r={r + vib} fill={k % 2 ? '#f0dcc4' : '#e6ccb0'} {...P} strokeWidth={4} />
            {Array.from({ length: 40 }).map((_, i) => {
              const a = (i / 40) * Math.PI * 2;
              const d = k % 2 ? 0.12 : -0.12;
              return <line key={i} x1={Math.cos(a) * (r - 30)} y1={Math.sin(a) * (r - 30)} x2={Math.cos(a + d) * (r - 5)} y2={Math.sin(a + d) * (r - 5)} stroke="#b88c6a" strokeWidth={4} strokeLinecap="round" />;
            })}
          </g>
        );
      })}
      {calor > 0.02 && (
        <g>
          <circle r={160} fill="none" stroke="#ff4a3a" strokeWidth={40} opacity={calor * 0.45} filter="url(#blurD)" />
          <circle r={160} fill="none" stroke="#ff5a4a" strokeWidth={14} opacity={calor} />
        </g>
      )}
      <path d={nucleo} fill="#ffd98a" {...P} />
      <ellipse cx={-30} cy={-50} rx={60} ry={30} fill="#fff4c8" opacity={0.7} />
      <ellipse cx={20} cy={50} rx={70} ry={40} fill="#ffb3a0" opacity={0.5} />
      <Ojitos y={-14} sep={44} r={28} tipo={ojos} mira={mira} piel="#ffd98a" />
      <Boquita y={52} tipo={boca} w={22} />
      {grieta > 0 && (
        <g>
          <path d={`M150,-60 l24,18 l-14,16 l26,20 l-12,18`} fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round"
            strokeDasharray={200} strokeDashoffset={200 * (1 - grieta)} />
          {grieta > 0.5 && <Chispa x={186} y={-10} s={lin(grieta, [0.5, 1], [0.3, 1])} />}
        </g>
      )}
    </g>
  );
};

/** Chispa de daño */
const Chispa: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s * (0.9 + 0.2 * Math.sin(f))}) rotate(${f * 6})`}>
      <circle r={50} fill="#ffd23f" opacity={0.3} filter="url(#blurD)" />
      <path d="M0,-44 L10,-10 L44,0 L10,10 L0,44 L-10,10 L-44,0 L-10,-10 Z" fill="#ffe26a" {...P} strokeWidth={4} />
    </g>
  );
};

/** Resorte en zigzag de (0,0) a (len,0), apretado según comp */
const Resorte: React.FC<{ len: number; amp?: number; vueltas?: number; color?: string; vib?: number }> = ({ len, amp = 40, vueltas = 9, color = '#ff8a7a', vib = 0 }) => {
  const f = useCurrentFrame();
  const pts = Array.from({ length: vueltas * 2 + 1 }).map((_, i) => `${i ? 'L' : 'M'}${(i / (vueltas * 2)) * len},${i === 0 || i === vueltas * 2 ? 0 : (i % 2 ? -amp : amp) + Math.sin(f * 2 + i) * vib}`).join(' ');
  return (
    <g>
      <path d={pts} fill="none" stroke={INK} strokeWidth={22} strokeLinejoin="round" strokeLinecap="round" />
      <path d={pts} fill="none" stroke={color} strokeWidth={12} strokeLinejoin="round" strokeLinecap="round" />
    </g>
  );
};

/** Fibra de colágeno curva con ojitos (primer plano) */
const FibraCurva: React.FC<{ y: number; curva: number; calor?: number; ojos?: Ojos; boca?: BocaC; sudor?: number; tiembla?: number; ancho?: number }> = ({ y, curva, calor = 0, ojos = 'normal', boca = 'plana', sudor = 0, tiembla = 0, ancho = 46 }) => {
  const f = useCurrentFrame();
  const [sx, sy] = shake(f, tiembla, y);
  const c = mix('#f0c8a8', '#ff4a3a', calor);
  const d = `M-80,${y} Q540,${y - curva} 1160,${y}`;
  const my = 0.25 * y + 0.5 * (y - curva) + 0.25 * y;
  return (
    <g transform={`translate(${sx},${sy})`}>
      {calor > 0.05 && <path d={d} fill="none" stroke="#ff3a2a" strokeWidth={ancho + 60} opacity={calor * 0.3} filter="url(#blurD)" />}
      <path d={d} fill="none" stroke={INK} strokeWidth={ancho + SW * 2} strokeLinecap="round" />
      <path d={d} fill="none" stroke={c} strokeWidth={ancho} strokeLinecap="round" />
      <path d={d} fill="none" stroke="#fff" strokeOpacity={0.35} strokeWidth={8} strokeLinecap="round" transform="translate(0,-12)" />
      {ojos && <g transform={`translate(540,${my - 4})`}><Ojitos sep={40} r={26} tipo={ojos} piel={c} /><Boquita y={34} tipo={boca} w={16} /></g>}
      {sudor > 0 && [0, 1].map((k) => <Gota key={k} x={480 + k * 120} y={my - 40 + ((f * 2 + k * 25) % 50)} s={0.8} o={sudor} />)}
    </g>
  );
};

/** Haz de rayos X luminoso */
const HazX: React.FC<{ x1: number; y1: number; x2: number; y2: number; o?: number }> = ({ x1, y1, x2, y2, o = 1 }) => {
  const f = useCurrentFrame();
  const w = 50 + Math.sin(f / 3) * 6;
  return (
    <g opacity={o}>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#8fe0ff" strokeWidth={w * 2.4} opacity={0.25} filter="url(#blurD)" strokeLinecap="round" />
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#bff0ff" strokeWidth={w * 0.7} opacity={0.75} strokeLinecap="round" />
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#fff" strokeWidth={10} strokeLinecap="round" />
    </g>
  );
};

/** Columna en rayos X (pila de vértebras y discos), centrada en x=0, de y0 hacia abajo */
const ColumnaRX: React.FC<{ n?: number; esp?: number; tension?: number; ojos?: Ojos; s?: number; sudor?: number }> = ({ n = 6, esp = 150, tension = 0, ojos = 'normal', s = 1, sudor = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`scale(${s})`}>
      {Array.from({ length: n }).map((_, i) => (
        <g key={i} transform={`translate(${Math.sin(i * 0.6) * 18},${i * esp})`}>
          <g transform={`translate(0,${esp / 2})`}>
            <DiscoLado w={210 * 0.95} h={50} aplasta={tension * (0.6 + 0.4 * Math.sin(f / 3 + i))} ojos={ojos} boca={tension > 0.5 ? 'plana' : 'sonrisa'} calor={tension * 0.4} />
          </g>
          <g transform={`scale(0.8)`}><Vertebra color="#d8f0ff" ojos={ojos} /></g>
          {sudor > 0 && i % 2 === 0 && <Gota x={130} y={-30 + ((f * 2 + i * 17) % 40)} s={0.9} o={sudor} />}
        </g>
      ))}
    </g>
  );
};

/** Silueta en rayos X de una persona sentada (hombros en 0,0) */
const SiluetaRX: React.FC<{ o?: number }> = ({ o = 1 }) => (
  <g opacity={o}>
    <circle cx={0} cy={-210} r={150} fill="#1f3f72" stroke="#6ec8ff" strokeWidth={6} opacity={0.8} />
    <path d="M-180,40 Q-170,-20 -100,-20 L100,-20 Q170,-20 180,40 L200,700 L-200,700 Z" fill="#1f3f72" stroke="#6ec8ff" strokeWidth={6} opacity={0.8} />
  </g>
);

/** Frasco de pastillas tachado */
const FrascoTachado: React.FC<{ x: number; y: number; tacha: number }> = ({ x, y, tacha }) => (
  <g transform={`translate(${x},${y})`}>
    <rect x={-70} y={-110} width={140} height={190} rx={20} fill="#ff9a3a" {...P} />
    <rect x={-80} y={-150} width={160} height={50} rx={12} fill="#f4f1ea" {...P} />
    <rect x={-50} y={-60} width={100} height={80} rx={8} fill="#fff" {...P} strokeWidth={4} />
    <path d="M-20,-20 h40 M0,-40 v40" stroke="#e0404a" strokeWidth={10} strokeLinecap="round" />
    <path d={`M-130,-190 L${-130 + 260 * Math.min(1, tacha * 2)},${-190 + 340 * Math.min(1, tacha * 2)}`} stroke={INK} strokeWidth={46} strokeLinecap="round" opacity={tacha > 0 ? 1 : 0} />
    <path d={`M-130,-190 L${-130 + 260 * Math.min(1, tacha * 2)},${-190 + 340 * Math.min(1, tacha * 2)}`} stroke="#ff3a3a" strokeWidth={30} strokeLinecap="round" opacity={tacha > 0 ? 1 : 0} />
    {tacha > 0.5 && <path d={`M130,-190 L${130 - 260 * (tacha - 0.5) * 2},${-190 + 340 * (tacha - 0.5) * 2}`} stroke={INK} strokeWidth={46} strokeLinecap="round" />}
    {tacha > 0.5 && <path d={`M130,-190 L${130 - 260 * (tacha - 0.5) * 2},${-190 + 340 * (tacha - 0.5) * 2}`} stroke="#ff3a3a" strokeWidth={30} strokeLinecap="round" />}
  </g>
);

const Defs: React.FC = () => (
  <defs><filter id="blurD" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={22} /></filter></defs>
);

// Godín sentado: hombros en (540,1130)
const sentado = { x: 540, y: 1130 };

// =============== planos ===============
const P1: React.FC = () => { // ¿Sabías que los discos de tu columna...
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 75], [960, 1020])} s={ip(f, [0, 75], [1.7, 1.45])}>
        <Oficina>
          <Persona r={GODIN} {...sentado} cabeza={{ boca: 'plana', cejas: 'cansado', parpado: 0.45, mira: [0.6, 0.2] }}
            brazoI={{ e: [-230, 210], m: [-120, 250] }} brazoD={{ e: [230, 210], m: [120, 250] }} />
        </Oficina>
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // ...ya están tensos aunque estés sentado sin hacer nada?
  const f = useCurrentFrame();
  const rx = lin(f, [0, 14], [0, 1]);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Defs />
      <Cam cx={540} cy={ip(f, [0, 82], [1150, 1250])} s={ip(f, [0, 82], [1.0, 1.15])}>
        <Oficina vapor>
          <g opacity={1 - rx * 0.8}>
            <Persona r={GODIN} {...sentado} cabeza={{ boca: 'plana', cejas: 'cansado', parpado: 0.5 }}
              brazoI={{ e: [-230, 210], m: [-120, 250] }} brazoD={{ e: [230, 210], m: [120, 250] }} />
          </g>
          <g transform={`translate(${sentado.x},${sentado.y})`} opacity={rx}><SiluetaRX /></g>
          <g transform={`translate(540,${sentado.y - 30})`} opacity={rx}>
            <ColumnaRX n={5} esp={112} s={0.85} tension={lin(f, [20, 50], [0, 1])} ojos={f > 40 ? 'susto' : 'normal'} sudor={lin(f, [40, 55], [0, 1])} />
          </g>
        </Oficina>
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // Un estudio publicado este mes en
  const f = useCurrentFrame();
  const sube = pop(f, 6);
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={ip(f, [0, 66], [500, 560])} cy={1100} s={ip(f, [0, 66], [1.05, 1.15])}>
        <Lab>
          <Persona r={LUPE} x={420} y={1180} cabeza={{ boca: 'sonrisa', cejas: 'arriba', mira: [1, -0.2] }}
            brazoI={{ e: [-230, 220], m: [-200, 400] }}
            brazoD={{ e: [220, 120 - sube * 60], m: [300, -40 - sube * 80], mano: 'abierta' }} />
          {/* revista científica sin texto */}
          <g transform={`translate(${720},${1000 - sube * 120}) rotate(${8 - sube * 8})`} opacity={sube}>
            <rect x={-130} y={-180} width={260} height={340} rx={10} fill="#f4f1ea" {...P} />
            <rect x={-130} y={-180} width={260} height={60} fill="#e0404a" {...P} />
            <circle cx={0} cy={30} r={90} fill="#e6ccb0" {...P} />
            <circle cx={0} cy={30} r={45} fill="#ffd98a" {...P} />
            {[0, 1].map((k) => <circle key={k} cx={-16 + k * 32} cy={24} r={7} fill={INK} />)}
          </g>
        </Lab>
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // Nature usó rayos X para ver por dentro un disco humano completo.
  const f = useCurrentFrame();
  const enc = lin(f, [10, 22], [0, 1]);
  return (
    <Stage colores={['#1a2a5a', '#05070f']} bokeh={false}>
      <Defs />
      <Cam cx={540} cy={ip(f, [0, 127], [1000, 1150])} s={ip(f, [0, 127], [0.95, 1.2])}>
        {/* anillo del sincrotrón al fondo */}
        <circle cx={540} cy={1000} r={460} fill="none" stroke="#2a3a6a" strokeWidth={90} />
        <circle cx={540} cy={1000} r={460} fill="none" stroke="#6ec8ff" strokeWidth={10} opacity={0.6} />
        {Array.from({ length: 8 }).map((_, i) => {
          const a = f / 10 + (i * Math.PI) / 4;
          return <circle key={i} cx={540 + Math.cos(a) * 460} cy={1000 + Math.sin(a) * 460} r={14} fill="#bff0ff" />;
        })}
        {/* cañón */}
        <rect x={-120} y={1040} width={260} height={120} rx={20} fill="#5a5f7a" {...P} />
        <circle cx={140} cy={1100} r={34} fill="#bff0ff" {...P} />
        <HazX x1={150} y1={1100} x2={600} y2={1100} o={enc} />
        {/* disco en su soporte */}
        <rect x={570} y={1180} width={60} height={240} fill="#8a8fa8" {...P} />
        <ellipse cx={600} cy={1430} rx={140} ry={30} fill="#5a5f7a" {...P} />
        <g transform={`translate(${600 + shake(f, enc * 3)[0]},1100) scale(0.55)`}>
          <Disco ojos={enc > 0.5 ? 'susto' : 'normal'} boca={enc > 0.5 ? 'o' : 'sonrisa'} />
        </g>
        {enc > 0.3 && <HazX x1={760} y1={1100} x2={1300} y2={1100} o={enc * 0.6} />}
        {/* pantalla detectora */}
        <rect x={900} y={880} width={60} height={440} rx={12} fill="#2a2a36" {...P} />
        <Persona r={LUPE} x={300} y={1560} s={0.8} cabeza={{ boca: 'o', cejas: 'arriba', mira: [1, -0.4] }}
          brazoI={{ e: [-200, 160], m: [-60, 120] }} brazoD={{ e: [200, 160], m: [60, 120] }} />
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // Cada disco tiene un centro gelatinoso,
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela">
      <Cam cx={540} cy={1060} s={ip(f, [0, 68], [1.6, 1.3])}>
        <g transform={`translate(540,1060) scale(${1 + Math.sin(f / 3) * 0.02},${1 - Math.sin(f / 3) * 0.02})`}>
          <Disco anillos={0} tiembla={2.5} ojos="feliz" boca="sonrisa" />
        </g>
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // rodeado de anillos de fibras de colágeno.
  const f = useCurrentFrame();
  return (
    <Stage fondo="ciruela">
      <Cam cx={540} cy={1060} s={ip(f, [0, 81], [1.25, 1.05])}>
        <g transform="translate(540,1060)"><Disco anillos={lin(f, [0, 55], [0, 1])} ojos="normal" mira={[Math.sin(f / 10), 0]} /></g>
      </Cam>
    </Stage>
  );
};

/** Fondo de anillos de colágeno (franjas curvas) */
const FondoAnillos: React.FC = () => (
  <g opacity={0.35}>
    {Array.from({ length: 12 }).map((_, k) => <path key={k} d={`M-200,${380 + k * 140} Q540,${300 + k * 140} 1280,${380 + k * 140}`} fill="none" stroke={k % 2 ? '#e6ccb0' : '#b88c6a'} strokeWidth={70} />)}
  </g>
);

const P7: React.FC = () => { // Y descubrieron que esas fibras están estiradas... como resortes ya apretados.
  const f = useCurrentFrame();
  const estira = ip(f, [10, 60], [0, 1]);
  const resorte = lin(f, [136, 150], [0, 1]);
  return (
    <Stage fondo="grisMorado">
      <FondoAnillos />
      <Cam cx={540} cy={1080} s={ip(f, [0, 200], [1.15, 1.25])}>
        {[0, 1, 2].map((k) => {
          const y = 840 + k * 240;
          const curva = (1 - estira) * 120 * (k % 2 ? -1 : 1);
          return (
            <g key={k}>
              <g opacity={1 - resorte}>
                <FibraCurva y={y} curva={curva + Math.sin(f / 2 + k) * 4 * estira} ojos={estira > 0.6 ? 'susto' : 'normal'} boca={estira > 0.6 ? 'o' : 'sonrisa'} tiembla={estira * 2} ancho={64} />
              </g>
              {resorte > 0 && <g transform={`translate(80,${y})`} opacity={resorte}><Resorte len={920} amp={50} vueltas={14} vib={4} /></g>}
            </g>
          );
        })}
        {/* manitas que jalan de los extremos */}
        {[-1, 1].map((sg) => (
          <g key={sg} transform={`translate(${540 + sg * (430 + estira * 40)},1080)`}>
            <rect x={sg > 0 ? 0 : -140} y={-280} width={140} height={560} rx={40} fill="#c8a878" {...P} />
            {[0, 1, 2].map((k) => <circle key={k} cx={sg * 20} cy={-220 + k * 220} r={20} fill="#a8885a" {...P} strokeWidth={4} />)}
          </g>
        ))}
      </Cam>
    </Stage>
  );
};

const P8: React.FC = () => { // Eso le da firmeza al disco para aguantar tu peso.
  const f = useCurrentFrame();
  const cae = ip(f, [0, 16], [-60, 0], (x) => x * x);
  const golpe = f > 16 ? Math.exp(-(f - 16) / 6) * Math.sin((f - 16) * 1.5) : 0;
  const feliz = f > 28;
  return (
    <Stage fondo="noche">
      <Cam cx={540} cy={ip(f, [0, 92], [1120, 1080])} s={ip(f, [0, 92], [1.05, 1.15])}>
        <Piso y={1700} color="#2c2834" />
        <g transform="translate(540,1620)"><Vertebra s={1.9} ojos={feliz ? 'feliz' : 'normal'} /></g>
        <g transform={`translate(540,1460) scale(${1 + golpe * 0.06},${1 - golpe * 0.1})`}>
          <DiscoLado w={440} h={130} ojos={feliz ? 'feliz' : 'susto'} boca={feliz ? 'grande' : 'o'} />
        </g>
        <g transform={`translate(0,${cae})`}>
          <rect x={400} y={900} width={280} height={330} rx={44} fill="#2a2a36" {...P} />
          <Persona r={GODIN} x={540} y={1000} s={0.72} cabeza={{ boca: feliz ? 'sonrisa' : 'o', cejas: 'arriba', mira: [0, 0.6] }}
            brazoI={{ e: [-200, 200], m: [-280, 40], mano: 'abierta' }} brazoD={{ e: [200, 200], m: [280, 40], mano: 'abierta' }} />
          {/* asiento y pata de la silla, delante */}
          <rect x={380} y={1240} width={320} height={50} rx={18} fill="#3a3a4c" {...P} />
          <rect x={526} y={1290} width={28} height={80} fill="#4a4a5a" {...P} strokeWidth={4} />
          <rect x={430} y={1360} width={220} height={24} rx={10} fill="#4a4a5a" {...P} strokeWidth={4} />
        </g>
      </Cam>
    </Stage>
  );
};

const P9: React.FC = () => { // Pero tiene un costo: las fibras más curvas,
  const f = useCurrentFrame();
  const z = ip(f, [30, 92], [0, 1]);
  return (
    <Stage fondo="calor">
      <Defs />
      <Cam cx={540 + z * 130} cy={1060 - z * 160} s={1 + z * 1.2}>
        <g transform="translate(540,1060)">
          <Disco ojos="susto" boca="triste" calor={lin(f, [20, 60], [0, 1])} tenso={1} />
        </g>
      </Cam>
    </Stage>
  );
};

const P10: React.FC = () => { // en la frontera entre el centro y los anillos,
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor" bokeh={false}>
      <Defs />
      <Cam cx={540} cy={1080} s={ip(f, [0, 70], [1.05, 1.0])}>
        {/* lado izquierdo: gel del centro; derecho: anillos */}
        <path d={`M-200,500 L${380 + Math.sin(f / 4) * 10},500 Q${300 + Math.sin(f / 5) * 14},1080 ${380 + Math.sin(f / 4) * 10},1700 L-200,1700 Z`} fill="#ffd98a" {...P} />
        <ellipse cx={120} cy={800} rx={80} ry={40} fill="#fff4c8" opacity={0.7} />
        {Array.from({ length: 6 }).map((_, k) => (
          <path key={k} d={`M${470 + k * 110},500 Q${390 + k * 110},1080 ${470 + k * 110},1700`} fill="none" stroke={k % 2 ? '#e6ccb0' : '#f0dcc4'} strokeWidth={100} />
        ))}
        {Array.from({ length: 6 }).map((_, k) => (
          <path key={'l' + k} d={`M${420 + k * 110},500 Q${340 + k * 110},1080 ${420 + k * 110},1700`} fill="none" stroke={INK} strokeWidth={4} />
        ))}
        {/* frontera brillante */}
        <path d="M420,500 Q340,1080 420,1700" fill="none" stroke="#ff4a3a" strokeWidth={60} opacity={0.35 + 0.15 * Math.sin(f / 4)} filter="url(#blurD)" />
        <path d="M420,500 Q340,1080 420,1700" fill="none" stroke="#ff5a4a" strokeWidth={28} opacity={lin(f, [0, 20], [0.3, 1])} />
        {/* ojitos del gel y de los anillos mirándose */}
        <g transform="translate(170,1080)"><Ojitos sep={52} r={36} tipo="normal" mira={[1, 0]} piel="#ffd98a" /><Boquita y={64} tipo="o" w={26} /></g>
        <g transform="translate(700,1080)"><Ojitos sep={52} r={36} tipo="susto" mira={[-1, 0]} piel="#f0dcc4" /><Boquita y={64} tipo="o" w={26} /><Gota x={110} y={-60 + ((f * 2) % 40)} /></g>
      </Cam>
    </Stage>
  );
};

const P11: React.FC = () => { // son las que más se esfuerzan,
  const f = useCurrentFrame();
  return (
    <Stage fondo="calor">
      <Defs />
      <FondoAnillos />
      <Cam cx={540} cy={1080} s={ip(f, [0, 51], [1.1, 1.25])}>
        <FibraCurva y={880} curva={-30} ojos="sueño" boca="sonrisa" ancho={50} />
        <FibraCurva y={1300} curva={260} calor={lin(f, [0, 20], [0.4, 1])} ojos="enojo" boca="grande" sudor={1} tiembla={5} ancho={80} />
        <FibraCurva y={1560} curva={-20} ojos="normal" boca="plana" ancho={50} />
      </Cam>
    </Stage>
  );
};

const P12: React.FC = () => { // y ahí podría empezar el daño.
  const f = useCurrentFrame();
  const gr = lin(f, [12, 34], [0, 1]);
  const [sx, sy] = shake(f, f > 30 && f < 44 ? 10 : 0);
  return (
    <Stage fondo="calor">
      <Defs />
      <Cam cx={760 + sx} cy={950 + sy} s={ip(f, [0, 65], [1.5, 1.8])}>
        <g transform="translate(540,1060)">
          <Disco ojos="susto" boca="o" calor={1} grieta={gr} tenso={1} mira={[1, -0.3]} />
        </g>
      </Cam>
    </Stage>
  );
};

const P13: React.FC = () => { // Todavía no es un tratamiento,
  const f = useCurrentFrame();
  const niega = Math.sin(f / 3) * 30;
  return (
    <Stage fondo="verdoso" bokeh={false}>
      <Cam cx={540} cy={1100} s={ip(f, [0, 51], [1.1, 1.2])}>
        <Lab>
          <Persona r={LUPE} x={380} y={1180} cabeza={{ boca: 'plana', cejas: 'picaro', mira: [0, 0] }}
            brazoI={{ e: [-230, 220], m: [-200, 400] }}
            brazoD={{ e: [210, 100], m: [230 + niega, -60], mano: 'señala', rot: niega * 0.6 }} />
          <FrascoTachado x={780} y={1260} tacha={lin(f, [8, 28], [0, 1])} />
        </Lab>
      </Cam>
    </Stage>
  );
};

const P14: React.FC = () => { // pero ayuda a entender por qué la espalda se desgasta.
  const f = useCurrentFrame();
  const enc = ip(f, [10, 100], [0, 1]);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={540} cy={ip(f, [0, 117], [1050, 1100])} s={1.15}>
        <Oficina>
          <Persona r={GODIN} x={540} y={1130 + enc * 70} cabezaDy={enc * 60} cabezaDx={enc * 40} inclina={enc * 14}
            cabeza={{ boca: enc > 0.6 ? 'ondulada' : 'plana', cejas: enc > 0.5 ? 'preocupado' : 'cansado', parpado: 0.3 + enc * 0.3, mira: [0.6, 0.5], sudor: enc }}
            brazoI={{ e: [-230, 210], m: [-120, 250] }} brazoD={{ e: [230, 210], m: [120, 250] }} />
        </Oficina>
        {/* hojas de calendario que vuelan (paso del tiempo) */}
        {[0, 1, 2].map((k) => {
          const p = lin(f, [k * 30, k * 30 + 40], [0, 1]);
          return p > 0 && p < 1 ? <rect key={k} x={200 + p * 700} y={700 - p * 150 + k * 40} width={90} height={100} rx={8} fill="#fff" {...P} strokeWidth={4}
            transform={`rotate(${p * 200},${245 + p * 700},${750 - p * 150 + k * 40})`} /> : null;
        })}
      </Cam>
    </Stage>
  );
};

const P15: React.FC = () => { // Tu columna nunca descansa...
  const f = useCurrentFrame();
  return (
    <Stage colores={['#1a3a6a', '#060a18']}>
      <Defs />
      <Cam cx={540} cy={ip(f, [0, 50], [1250, 1150])} s={ip(f, [0, 50], [1.05, 0.95])}>
        <g transform="translate(540,720)">
          <ColumnaRX n={6} esp={170} tension={0.8} ojos="sueño" sudor={1} />
        </g>
      </Cam>
    </Stage>
  );
};

const P16: React.FC = () => { // ni en la junta de los lunes.
  const f = useCurrentFrame();
  const mira = f > 55;
  const rx = lin(f, [20, 34], [0, 1]) * (0.6 + 0.2 * Math.sin(f / 4));
  return (
    <Stage fondo="grisMorado" bokeh={false}>
      <Defs />
      <Cam cx={ip(f, [0, 50], [600, 520])} cy={1100} s={ip(f, [0, 60, 103], [1.0, 1.05, 1.25])}>
        <SalaJuntas baja={lin(f, [0, 50], [0, 1])}>
          <Persona r={JEFE} x={830} y={1250} s={0.8} cabeza={{ boca: 'grande', cejas: 'enojo', mira: [1, -0.5] }}
            brazoI={{ e: [-200, 200], m: [-120, 260] }}
            brazoD={{ e: [100 + Math.sin(f / 4) * 10, -120], m: [60 + Math.sin(f / 4) * 20, -330], mano: 'señala', rot: -10 }} />
          <rect x={160} y={1000} width={300} height={320} rx={40} fill="#2a2a36" {...P} />
          <Persona r={GODIN} x={310} y={1230} s={0.85} cabezaDy={20} inclina={mira ? 0 : -6}
            cabeza={{ boca: mira ? 'ondulada' : 'plana', cejas: 'cansado', parpado: mira ? 0.35 : 0.55, mira: mira ? [0, 0] : [1, -0.3] }}
            brazoI={{ e: [-200, 210], m: [-100, 220] }} brazoD={{ e: [200, 210], m: [100, 220] }} />
          <g transform="translate(310,1220)" opacity={rx}>
            <ColumnaRX n={3} esp={95} s={0.7} tension={1} ojos="sueño" />
          </g>
        </SalaJuntas>
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [72, P2, 'zoom'], [157, P3, 'barrido'], [223, P4, 'iris'], [350, P5, 'zoom'], [418, P6, 'iris'], [499, P7, 'zoom'], [700, P8, 'empuje'],
  [792, P9, 'destello'], [884, P10, 'zoom'], [954, P11, 'barrido'], [1005, P12, 'destello'], [1070, P13, 'barrido'], [1121, P14, 'fundido'],
  [1238, P15, 'zoom'], [1288, P16, 'destello'],
];
const CLAVES = ['columna', 'tensos', 'Nature', 'rayos', 'gelatinoso', 'colágeno', 'estiradas', 'resortes', 'firmeza', 'costo', 'curvas', 'frontera',
  'esfuerzan', 'daño', 'tratamiento', 'desgasta', 'descansa', 'lunes'];

export const Componente: React.FC = () => <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />;
