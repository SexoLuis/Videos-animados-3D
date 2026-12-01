/**
 * Lugares y utilería genérica movidos a la biblioteca (2026-12-01) para reutilizarlos entre videos.
 * Oficina, SalaJuntas, Laboratorio, Cocina, Gimnasio, Microscopio, Tijeras, TuboSangre, Calendario (sin texto), Cebolla.
 * Coordenadas del mundo 1080×1920; usar dentro de <Cam>. Todo con contorno INK y colores planos.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { INK, SW, mix } from './base';
import { Ventana, Planta, Piso, Reloj } from './Escenarios';

const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };

/** Oficina: pared, ventana, reloj, planta, silla; children = personaje; luego escritorio con monitor, taza y papeles */
export const Oficina: React.FC<{ mesaY?: number; children?: React.ReactNode; vapor?: boolean; silla?: boolean }> = ({ mesaY = 1380, children, vapor = true, silla = true }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-400} y={-300} width={1880} height={2600} fill="#34425e" />
      {Array.from({ length: 16 }).map((_, i) => <rect key={i} x={-400 + i * 120} y={-300} width={60} height={mesaY + 300} fill="#3a4a68" />)}
      <Piso y={mesaY + 60} color="#3c3440" />
      <Ventana x={70} y={640} w={250} h={280} hora={0.2} cortina="#5a6a8a" />
      <Reloj x={1000} y={860} r={60} hora={9 + f / 400} ojos="sueño" />
      <Planta x={980} y={mesaY - 20} s={0.9} />
      {silla && <rect x={350} y={mesaY - 470} width={380} height={420} rx={60} fill="#2a2a36" {...P} />}
      {silla && <rect x={380} y={mesaY - 440} width={320} height={300} rx={46} fill="#3a3a4c" />}
      {children}
      <rect x={-100} y={mesaY} width={1280} height={40} fill="#a8774e" {...P} />
      <rect x={-100} y={mesaY + 40} width={1280} height={300} fill="#8a5e3a" {...P} />
      <rect x={60} y={mesaY + 80} width={260} height={110} rx={10} fill="#7a5232" {...P} strokeWidth={4} />
      <circle cx={190} cy={mesaY + 135} r={12} fill="#d8b070" {...P} strokeWidth={3} />
      <g transform={`translate(830,${mesaY})`}>
        <rect x={-20} y={-70} width={40} height={70} fill="#4a4a5a" {...P} />
        <rect x={-180} y={-330} width={360} height={260} rx={20} fill="#2a2a36" {...P} />
        <rect x={-160} y={-312} width={320} height={222} rx={8} fill="#2f6f9e" />
        {[0, 1, 2, 3].map((k) => <rect key={k} x={-130} y={-290 + k * 48} width={120 + ((k * 70 + Math.floor(f / 20) * 30) % 140)} height={22} rx={8} fill="#9fd4ff" opacity={0.7} />)}
      </g>
      <g transform={`translate(150,${mesaY})`}>
        <path d="M-50,-110 L50,-110 L42,0 L-42,0 Z" fill="#f4f1ea" {...P} />
        <path d="M50,-86 q46,6 36,40 q-8,24 -42,22" fill="none" stroke={INK} strokeWidth={14} />
        <path d="M50,-86 q46,6 36,40 q-8,24 -42,22" fill="none" stroke="#f4f1ea" strokeWidth={6} />
        <rect x={-44} y={-104} width={88} height={14} fill="#6b3a1e" />
        {vapor && [0, 1].map((k) => <path key={k} d={`M${-16 + k * 30},-130 q-16,-30 0,-60 q16,-30 0,-60`} fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round"
          opacity={0.35 + 0.25 * Math.sin(f / 8 + k)} transform={`translate(${Math.sin(f / 10 + k) * 6},${-(f % 30) * 0.6})`} />)}
      </g>
      <g transform={`translate(420,${mesaY - 8}) rotate(-4)`}>
        <rect x={0} y={-16} width={200} height={16} fill="#fff" {...P} strokeWidth={4} />
        <rect x={10} y={-30} width={200} height={16} fill="#f4f1ea" {...P} strokeWidth={4} />
      </g>
    </g>
  );
};

/** Sala de juntas: rotafolio con gráfica (sin texto), sillas, children = personas, mesa larga con tazas delante. */
export const SalaJuntas: React.FC<{ children?: React.ReactNode; baja?: number }> = ({ children, baja = 0 }) => (
  <g>
    <rect x={-400} y={-300} width={1880} height={2600} fill="#3a3448" />
    <Piso y={1500} color="#2c2834" />
    <g transform="translate(830,700)">
      <line x1={-120} y1={360} x2={-60} y2={-20} stroke={INK} strokeWidth={12} />
      <line x1={120} y1={360} x2={60} y2={-20} stroke={INK} strokeWidth={12} />
      <rect x={-170} y={-190} width={340} height={300} rx={10} fill="#fff" {...P} />
      {[0, 1, 2, 3].map((k) => <rect key={k} x={-130 + k * 70} y={80 - (160 - k * 30 * baja)} width={46} height={160 - k * 30 * baja} fill={['#6ec8ff', '#7ed957', '#ffd23f', '#ff6a5a'][k]} {...P} strokeWidth={4} />)}
      <path d={`M-140,-140 L-60,-110 L20,${-120 + baja * 60} L130,${-100 + baja * 120}`} fill="none" stroke="#e0404a" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
    </g>
    {[120, 430].map((x) => <rect key={x} x={x - 80} y={1000} width={160} height={260} rx={30} fill="#2a2a36" {...P} />)}
    {children}
    <path d="M-120,1420 L1200,1420 L1240,1560 L-160,1560 Z" fill="#7a5232" {...P} />
    <rect x={-160} y={1560} width={1400} height={40} fill="#5a3a22" {...P} />
    {[150, 640].map((x) => (
      <g key={x} transform={`translate(${x},1450)`}>
        <path d="M-34,-70 L34,-70 L28,0 L-28,0 Z" fill="#f4f1ea" {...P} strokeWidth={5} />
        <rect x={-30} y={-64} width={60} height={10} fill="#6b3a1e" />
      </g>
    ))}
  </g>
);

/** Laboratorio: estantes con matraces burbujeantes, mesa al frente (piso en y=1420). children van antes de la mesa. */
export const Laboratorio: React.FC<{ children?: React.ReactNode; mesa?: boolean }> = ({ children, mesa = true }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-400} y={-300} width={1880} height={2600} fill="#1f4a52" />
      {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={-400 + i * 200} y={-300} width={100} height={1720} fill="#22525a" />)}
      <rect x={-400} y={1420} width={1880} height={900} fill="#16343a" {...P} />
      {[620, 900].map((y) => <rect key={y} x={-60} y={y} width={360} height={22} fill="#8a6a4a" {...P} strokeWidth={4} />)}
      {[[0, 620, '#7ed957'], [90, 620, '#ff8ac0'], [200, 620, '#6ec8ff'], [30, 900, '#ffd23f'], [160, 900, '#ff6a5a']].map(([x, y, c], i) => (
        <g key={i} transform={`translate(${x as number},${y as number})`}>
          <path d="M-14,-90 L14,-90 L14,-56 L40,-6 Q44,0 36,0 L-36,0 Q-44,0 -40,-6 L-14,-56 Z" fill="#dff4ff" {...P} strokeWidth={4} />
          <path d="M-30,-20 L30,-20 L38,-6 Q40,0 34,0 L-34,0 Q-40,0 -38,-6 Z" fill={c as string} />
          <circle cx={6} cy={-30 - ((f * 1.5 + i * 13) % 40)} r={5} fill="#fff" opacity={0.6} />
        </g>
      ))}
      {[780, 900].map((y, k) => <rect key={y} x={760} y={y} width={300} height={22} fill="#8a6a4a" {...P} strokeWidth={4} />)}
      {[[800, 780, '#b07aff'], [900, 780, '#7ed957'], [1000, 780, '#ffd23f'], [850, 900, '#6ec8ff'], [970, 900, '#ff8ac0']].map(([x, y, c], i) => (
        <g key={'d' + i} transform={`translate(${x as number},${y as number})`}>
          <rect x={-26} y={-80} width={52} height={80} rx={10} fill="#dff4ff" {...P} strokeWidth={4} />
          <rect x={-20} y={-40} width={40} height={36} rx={6} fill={c as string} />
        </g>
      ))}
      {children}
      {mesa && <rect x={-200} y={1400} width={1480} height={40} fill="#c8ccd8" {...P} />}
      {mesa && <rect x={-200} y={1440} width={1480} height={500} fill="#8a9aa8" {...P} />}
    </g>
  );
};

/** Cocina con azulejos, repisa con frascos y barra al frente (barraY). */
export const Cocina: React.FC<{ x0?: number; barraY?: number; children?: React.ReactNode }> = ({ x0 = 0, barraY = 1380, children }) => (
  <g>
    <rect x={x0 - 400} y={-300} width={1880} height={2600} fill="#2e4c5a" />
    {Array.from({ length: 16 }).map((_, r) => Array.from({ length: 16 }).map((_, c) => (
      <rect key={r + '-' + c} x={x0 - 400 + c * 120 + 6} y={300 + r * 120 + 6} width={108} height={108} rx={10} fill="#386070" opacity={(r + c) % 2 ? 0.9 : 0.6} />
    )))}
    <rect x={x0 + 120} y={720} width={300} height={34} rx={8} fill="#8a5a3a" {...P} />
    {['#ff8a5a', '#ffd23f', '#7ed957'].map((c, i) => <g key={c}><rect x={x0 + 150 + i * 90} y={630} width={64} height={90} rx={14} fill={c} {...P} strokeWidth={5} /><rect x={x0 + 146 + i * 90} y={616} width={72} height={24} rx={6} fill="#c8ccd8" {...P} strokeWidth={4} /></g>)}
    {children}
    <rect x={x0 - 400} y={barraY} width={1880} height={80} fill="#c8a070" {...P} />
    <rect x={x0 - 400} y={barraY + 80} width={1880} height={1000} fill="#8a5a3a" {...P} />
    {[0, 1, 2, 3].map((k) => <rect key={k} x={x0 - 300 + k * 420} y={barraY + 130} width={360} height={300} rx={14} fill="#7a4e32" {...P} strokeWidth={5} />)}
  </g>
);

/** Mancuerna */
export const Mancuerna: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string }> = ({ x, y, s = 1, r = 0, c = '#3a3a4a' }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <rect x={-70} y={-10} width={140} height={20} rx={8} fill="#c8ccd8" {...P} strokeWidth={5} />
    {[-1, 1].map((k) => <rect key={k} x={k * 60 - 22} y={-40} width={44} height={80} rx={12} fill={c} {...P} strokeWidth={5} />)}
  </g>
);

/** Gimnasio: pared con espejo, rack de mancuernas, tapete y bicicleta fija al fondo. children = personas. */
export const Gimnasio: React.FC<{ children?: React.ReactNode; piso?: number }> = ({ children, piso = 1480 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-400} y={-300} width={1880} height={2600} fill="#3a2e4a" />
      <rect x={-400} y={1000} width={1880} height={40} fill="#ff5aa0" opacity={0.5} />
      {/* espejo */}
      <rect x={-60} y={560} width={560} height={620} rx={16} fill="#8ab0c8" {...P} />
      <path d="M40,600 L200,600 L-20,1000 Z" fill="#fff" opacity={0.18} />
      <path d="M300,620 L380,620 L180,1120 L100,1120 Z" fill="#fff" opacity={0.12} />
      {/* ventilador de techo / lámpara */}
      <g transform="translate(800,560)">
        <line x1={0} y1={-300} x2={0} y2={0} stroke={INK} strokeWidth={8} />
        <circle r={80} fill="#ffe08a" opacity={0.15} />
        <path d="M-60,0 L60,0 L40,-40 L-40,-40 Z" fill="#ffd23f" {...P} strokeWidth={5} />
      </g>
      {/* rack de mancuernas */}
      <rect x={620} y={1180} width={420} height={24} fill="#5a5a6a" {...P} strokeWidth={5} />
      <rect x={640} y={1204} width={20} height={piso - 1204} fill="#5a5a6a" {...P} strokeWidth={4} />
      <rect x={1000} y={1204} width={20} height={piso - 1204} fill="#5a5a6a" {...P} strokeWidth={4} />
      {[700, 800, 900, 990].map((x, i) => <Mancuerna key={x} x={x} y={1150} s={0.55} c={['#e8453a', '#3f7fe0', '#ffd23f', '#4ccf6a'][i]} />)}
      <rect x={-400} y={piso} width={1880} height={900} fill="#2a2030" {...P} />
      {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={-400 + i * 200} y={piso} width={100} height={900} fill="#322638" />)}
      <rect x={160} y={piso + 30} width={520} height={50} rx={12} fill="#4ccf6a" {...P} />
      <circle cx={980} cy={420} r={6} fill="#fff" opacity={0.3 + 0.3 * Math.sin(f / 7)} />
      {children}
    </g>
  );
};

/** Microscopio de laboratorio */
export const Microscopio: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-150} y={260} width={300} height={60} rx={20} fill="#3a4a6a" {...P} />
    <path d="M60,260 L60,-40 Q60,-90 10,-90" fill="none" stroke={INK} strokeWidth={70 + SW * 2} strokeLinecap="round" />
    <path d="M60,260 L60,-40 Q60,-90 10,-90" fill="none" stroke="#5a6a8a" strokeWidth={70} strokeLinecap="round" />
    <rect x={-120} y={120} width={200} height={30} rx={8} fill="#c8ccd8" {...P} />
    <rect x={-36} y={110} width={70} height={12} rx={4} fill="#9ad8ff" stroke={INK} strokeWidth={4} />
    <g transform="rotate(-25,-40,-60)">
      <rect x={-80} y={-200} width={80} height={240} rx={20} fill="#e8ecf4" {...P} />
      <rect x={-70} y={-250} width={60} height={60} rx={10} fill="#3a4a6a" {...P} />
      <rect x={-60} y={40} width={40} height={50} rx={8} fill="#3a4a6a" {...P} />
    </g>
    <circle cx={60} cy={60} r={30} fill="#c8ccd8" {...P} />
  </g>
);

/** Tijeras (la "enzima" que corta). abre 0-1 */
export const Tijeras: React.FC<{ x: number; y: number; s?: number; r?: number; abre?: number; c?: string; cara?: boolean }> = ({ x, y, s = 1, r = 0, abre = 0.5, c = '#ff5aa0', cara = false }) => {
  const a = 6 + abre * 22;
  const hoja = (sg: number) => (
    <g transform={`rotate(${sg * a})`}>
      <path d={`M0,0 L190,${-sg * 10} Q200,0 190,${sg * 6} L0,${sg * 18} Z`} fill="#dfe6ee" {...P} />
      <path d={`M0,${sg * 6} L-40,${sg * 30}`} stroke={INK} strokeWidth={22} strokeLinecap="round" />
      <ellipse cx={-80} cy={sg * 50} rx={46} ry={34} fill={c} {...P} />
      <ellipse cx={-80} cy={sg * 50} rx={22} ry={14} fill="#2a1a2a" />
    </g>
  );
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
      {hoja(1)}{hoja(-1)}
      <circle r={14} fill="#c8ccd8" {...P} strokeWidth={4} />
      {cara && <g transform="translate(110,-60)"><circle cx={-14} cy={0} r={9} fill={INK} /><circle cx={14} cy={0} r={9} fill={INK} /></g>}
    </g>
  );
};

/** Tubo de ensayo con sangre */
export const TuboSangre: React.FC<{ x: number; y: number; s?: number; nivel?: number; tapa?: string }> = ({ x, y, s = 1, nivel = 0.7, tapa = '#7a5ad0' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-26} y={-150} width={52} height={190} rx={26} fill="#eef6ff" {...P} />
    <rect x={-20} y={34 - 180 * nivel} width={40} height={180 * nivel} rx={18} fill="#d0303a" />
    <ellipse cx={-6} cy={-80} rx={6} ry={30} fill="#fff" opacity={0.5} />
    <rect x={-32} y={-178} width={64} height={40} rx={10} fill={tapa} {...P} strokeWidth={5} />
  </g>
);

/** Calendario de pared sin texto: cuadritos; caen hojas si caen 0-1. cara = ojitos pícaros */
export const CalendarioPared: React.FC<{ x: number; y: number; s?: number; cara?: boolean; mira?: number; hojas?: number }> = ({ x, y, s = 1, cara = false, mira = 0, hojas = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-200} y={-220} width={400} height={440} rx={18} fill="#f4f1ea" {...P} />
      <rect x={-200} y={-220} width={400} height={110} rx={18} fill="#e8453a" {...P} />
      {[-110, 110].map((rx) => <rect key={rx} x={rx - 10} y={-246} width={20} height={56} rx={10} fill="#c8ccd8" {...P} strokeWidth={4} />)}
      {Array.from({ length: 20 }).map((_, i) => <rect key={i} x={-170 + (i % 5) * 70} y={-80 + Math.floor(i / 5) * 70} width={56} height={56} rx={8} fill={i < 13 ? '#e8ddd0' : '#fff'} stroke="#d0c4b4" strokeWidth={3} />)}
      {Array.from({ length: 13 }).map((_, i) => <path key={'x' + i} d={`M${-160 + (i % 5) * 70},${-70 + Math.floor(i / 5) * 70} l36,36 M${-124 + (i % 5) * 70},${-70 + Math.floor(i / 5) * 70} l-36,36`} stroke="#c0404a" strokeWidth={5} strokeLinecap="round" />)}
      {cara && (
        <g transform="translate(0,-165)">
          {[-50, 50].map((ex) => <g key={ex}><ellipse cx={ex} cy={0} rx={30} ry={26} fill="#fff" stroke={INK} strokeWidth={5} /><circle cx={ex + mira * 12} cy={4} r={12} fill={INK} />
            <line x1={ex - 30} x2={ex + 30} y1={-30 + (ex < 0 ? 8 : -4)} y2={-30 + (ex < 0 ? -4 : 8)} stroke={INK} strokeWidth={7} strokeLinecap="round" /></g>)}
        </g>
      )}
      {hojas > 0 && [0, 1, 2].map((k) => {
        const p = ((f / 25 + k / 3) % 1);
        return <rect key={k} x={-80 + k * 50 + p * 120} y={240 + p * 260} width={110} height={120} rx={8} fill="#f4f1ea" {...P} strokeWidth={4} opacity={(1 - p) * hojas}
          transform={`rotate(${p * 80 - 20},${-30 + k * 50 + p * 120},${300 + p * 260})`} />;
      })}
    </g>
  );
};

/** Cebolla con ojitos llorosos */
export const Cebolla: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = '#c88ad0' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M0,-130 C20,-90 110,-60 110,20 C110,90 60,110 0,110 C-60,110 -110,90 -110,20 C-110,-60 -20,-90 0,-130 Z" fill={c} {...P} />
    {[-50, 0, 50].map((dx) => <path key={dx} d={`M${dx * 0.3},-110 Q${dx * 1.6},0 ${dx * 0.6},106`} fill="none" stroke={mix(c, '#000', 0.25)} strokeWidth={4} />)}
    <path d="M-10,-130 L-20,-170 M10,-130 L20,-170" stroke="#4a8a2a" strokeWidth={10} strokeLinecap="round" />
    {[-1, 1].map((k) => <g key={k}><path d={`M${k * 34 - 16},10 q16,-14 32,0`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <path d={`M${k * 34},20 q-8,20 0,30 q8,-10 0,-30`} fill="#6ec8ff" stroke={INK} strokeWidth={3} /></g>)}
    <path d="M-16,56 q16,-10 32,0" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
  </g>
);
