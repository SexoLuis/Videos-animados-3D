import React from 'react';
import {
  AbsoluteFill, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Easing,
} from 'remotion';

// Títere vectorial del personaje (gafas redondas, playera raglán roja/blanca, cargo gris).
// Todo dibujado en código para poder animar cada pieza por separado.

const C = {
  linea: '#141414',
  piel: '#f7d3a8',
  pielSombra: '#e3b386',
  pelo: '#1b1d1c',
  rojo: '#e3121d',
  rojoSombra: '#b30d16',
  blanco: '#ffffff',
  blancoSombra: '#e9e4ea',
  pantalon: '#414141',
  pantalonLuz: '#4d4d4d',
  pantalonSombra: '#2f2f2f',
  boca: '#7d1d22',
  lengua: '#e0646c',
};
const LW = 6; // grosor del contorno

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const rad = (d: number) => (d * Math.PI) / 180;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

// ---------- brazo (2 segmentos con manga) ----------
type BrazoProps = { x: number; y: number; a1: number; a2: number; abierta: number; lado: 1 | -1 };
const L1 = 205;
const L2 = 215;
const Brazo: React.FC<BrazoProps> = ({ x, y, a1, a2, abierta, lado }) => {
  const extremidad = (len: number, grosor: number) => (
    <>
      <line x1={0} y1={0} x2={len} y2={0} stroke={C.linea} strokeWidth={grosor + LW * 2} strokeLinecap="round" />
      <line x1={0} y1={0} x2={len} y2={0} stroke={C.piel} strokeWidth={grosor} strokeLinecap="round" />
    </>
  );
  return (
    <g transform={`translate(${x},${y}) rotate(${a1})`}>
      {extremidad(L1, 50)}
      {/* antebrazo + mano */}
      <g transform={`translate(${L1},0) rotate(${a2 - a1})`}>
        {extremidad(L2, 46)}
        <line x1={20} y1={-8 * lado} x2={L2 - 40} y2={-8 * lado} stroke={C.pielSombra} strokeWidth={10} strokeLinecap="round" opacity={0.7} />
        <g transform={`translate(${L2 + 8},0)`}>
          {abierta > 0.5 ? (
            <g>
              {[-26, -9, 8, 24].map((dy, i) => (
                <g key={i}>
                  <line x1={10} y1={dy} x2={52 - Math.abs(dy - 2) * 0.35} y2={dy * 1.25} stroke={C.linea} strokeWidth={15 + LW * 2} strokeLinecap="round" />
                </g>
              ))}
              <line x1={0} y1={-30 * lado} x2={-8} y2={-58 * lado} stroke={C.linea} strokeWidth={15 + LW * 2} strokeLinecap="round" />
              <ellipse cx={8} cy={0} rx={30} ry={36} fill={C.piel} stroke={C.linea} strokeWidth={LW} />
              {[-26, -9, 8, 24].map((dy, i) => (
                <line key={i} x1={10} y1={dy} x2={52 - Math.abs(dy - 2) * 0.35} y2={dy * 1.25} stroke={C.piel} strokeWidth={15} strokeLinecap="round" />
              ))}
              <line x1={0} y1={-30 * lado} x2={-8} y2={-58 * lado} stroke={C.piel} strokeWidth={15} strokeLinecap="round" />
            </g>
          ) : (
            <g>
              <rect x={-26} y={-32} width={56} height={64} rx={22} fill={C.piel} stroke={C.linea} strokeWidth={LW} />
              {[-14, 2, 18].map((dy, i) => (
                <path key={i} d={`M${14},${dy - 8} q12,8 0,16`} fill="none" stroke={C.linea} strokeWidth={4} strokeLinecap="round" />
              ))}
            </g>
          )}
        </g>
      </g>
      {/* manga raglán (sigue al hombro) */}
      <path d="M-34,-50 Q40,-60 118,-50 L124,50 Q50,60 -34,52 Q-62,0 -34,-50 Z" fill={C.rojo} stroke={C.linea} strokeWidth={LW} strokeLinejoin="round" />
      <path d={`M4,${30 * lado} Q60,${38 * lado} 116,${34 * lado}`} fill="none" stroke={C.rojoSombra} strokeWidth={18} strokeLinecap="round" opacity={0.85} />
      <path d="M118,-50 L124,50" stroke={C.linea} strokeWidth={LW + 2} strokeLinecap="round" />
    </g>
  );
};

// ---------- cabeza ----------
const Cabeza: React.FC<{ ojo: number; boca: number; mirada: number; ceja: number }> = ({ ojo, boca, mirada, ceja }) => {
  const ojoAbierto = ojo > 0.25;
  const bocaAlto = 6 + boca * 26;
  return (
    <g>
      {/* orejas */}
      <ellipse cx={322} cy={268} rx={22} ry={30} fill={C.piel} stroke={C.linea} strokeWidth={LW} />
      <ellipse cx={530} cy={268} rx={22} ry={30} fill={C.piel} stroke={C.linea} strokeWidth={LW} />
      <path d="M318,258 q8,8 2,20" fill="none" stroke={C.pielSombra} strokeWidth={5} strokeLinecap="round" />
      {/* cara */}
      <path d="M332,190 Q326,282 372,328 Q420,370 470,340 Q526,300 522,190 Z" fill={C.piel} stroke={C.linea} strokeWidth={LW} strokeLinejoin="round" />
      {/* pelo */}
      <path
        d="M318,250 Q296,170 318,120 L292,118 Q318,84 350,74 L338,52 Q392,44 430,58 L452,30 Q480,52 488,70 L520,58 Q536,88 532,112 L558,118 Q544,150 538,176 Q548,210 532,262 Q520,214 506,176 Q470,190 430,176 L420,196 Q398,184 392,166 Q372,188 352,186 L360,170 Q338,190 336,216 Z"
        fill={C.pelo} stroke={C.linea} strokeWidth={LW} strokeLinejoin="round"
      />
      <path d="M380,96 Q420,80 466,96" fill="none" stroke="#3a3d3b" strokeWidth={6} strokeLinecap="round" />
      {/* cejas */}
      <path d={`M370,${192 - ceja} Q392,${184 - ceja} 410,${190 - ceja}`} fill="none" stroke={C.linea} strokeWidth={7} strokeLinecap="round" />
      <path d={`M450,${190 - ceja} Q470,${182 - ceja} 490,${190 - ceja}`} fill="none" stroke={C.linea} strokeWidth={7} strokeLinecap="round" />
      {/* gafas */}
      {[{ cx: 394, cy: 244, r: 46 }, { cx: 478, cy: 244, r: 44 }].map((g, i) => (
        <g key={i}>
          <circle cx={g.cx} cy={g.cy} r={g.r} fill={C.blanco} stroke={C.linea} strokeWidth={LW} />
          {ojoAbierto ? (
            <ellipse cx={g.cx + 6 + mirada * 14} cy={g.cy} rx={9} ry={11 * ojo} fill={C.linea} />
          ) : (
            <path d={`M${g.cx - 16},${g.cy + 2} Q${g.cx},${g.cy + 12} ${g.cx + 16},${g.cy + 2}`} fill="none" stroke={C.linea} strokeWidth={5} strokeLinecap="round" />
          )}
        </g>
      ))}
      <path d="M438,240 Q436,232 437,240" stroke={C.linea} strokeWidth={5} />
      <path d="M358,236 L332,226 M512,236 L526,228" stroke={C.linea} strokeWidth={5} strokeLinecap="round" />
      {/* boca */}
      <path
        d={`M410,${300} Q432,${306} 456,${296} Q450,${300 + bocaAlto} 432,${302 + bocaAlto} Q414,${300 + bocaAlto} 410,${300} Z`}
        fill={C.boca} stroke={C.linea} strokeWidth={5} strokeLinejoin="round"
      />
      <ellipse cx={433} cy={300 + bocaAlto * 0.8} rx={10} ry={Math.max(1, bocaAlto * 0.22)} fill={C.lengua} />
    </g>
  );
};

// ---------- cuerpo ----------
const Pantalon: React.FC = () => (
  <g strokeLinejoin="round">
    <path
      d="M316,846 L592,846 Q620,1100 660,1530 Q610,1570 476,1556 Q470,1300 452,1010 Q430,1300 470,1560 Q340,1582 226,1550 Q270,1200 316,846 Z"
      fill={C.pantalon} stroke={C.linea} strokeWidth={LW}
    />
    <path d="M330,900 Q300,1200 262,1500" fill="none" stroke={C.pantalonLuz} strokeWidth={34} strokeLinecap="round" />
    <path d="M520,1000 Q560,1250 600,1500" fill="none" stroke={C.pantalonSombra} strokeWidth={26} strokeLinecap="round" opacity={0.7} />
    <path d="M452,862 L452,1010" stroke={C.linea} strokeWidth={4} />
    <path d="M300,1480 Q350,1500 400,1490 M520,1490 Q580,1500 630,1486" fill="none" stroke={C.linea} strokeWidth={4} />
    {/* bolsillos cargo */}
    <rect x={262} y={1040} width={72} height={130} rx={8} fill={C.pantalon} stroke={C.linea} strokeWidth={LW} />
    <rect x={260} y={1034} width={76} height={36} rx={8} fill={C.pantalonSombra} stroke={C.linea} strokeWidth={LW} />
    <rect x={596} y={1046} width={44} height={120} rx={8} fill={C.pantalon} stroke={C.linea} strokeWidth={LW} />
    <rect x={594} y={1040} width={48} height={32} rx={8} fill={C.pantalonSombra} stroke={C.linea} strokeWidth={LW} />
    {/* tenis */}
    <path d="M232,1548 Q226,1600 250,1606 L420,1606 Q450,1600 440,1572 Q340,1570 232,1548 Z" fill={C.blanco} stroke={C.linea} strokeWidth={LW} />
    <path d="M488,1560 Q478,1604 500,1608 L668,1606 Q690,1590 660,1530 Q580,1566 488,1560 Z" fill={C.blanco} stroke={C.linea} strokeWidth={LW} />
    <path d="M236,1592 L436,1594 M492,1596 L672,1594" stroke={C.linea} strokeWidth={10} strokeLinecap="round" />
  </g>
);

const Torso: React.FC = () => (
  <g strokeLinejoin="round">
    {/* cuello */}
    <path d="M396,320 L398,404 L464,404 L462,320 Z" fill={C.piel} stroke={C.linea} strokeWidth={LW} />
    <path d="M398,332 Q430,362 462,332 L462,360 Q430,380 398,360 Z" fill={C.pielSombra} />
    {/* playera */}
    <path
      d="M250,416 Q320,396 372,388 Q430,412 492,388 Q560,398 626,420 L592,862 Q452,890 318,862 Z"
      fill={C.rojo} stroke={C.linea} strokeWidth={LW}
    />
    <path
      d="M376,404 Q350,440 340,486 L352,872 Q452,886 556,868 L560,486 Q546,438 490,404 Q432,430 376,404 Z"
      fill={C.blanco} stroke={C.linea} strokeWidth={LW}
    />
    <path d="M548,520 L552,860 Q558,864 560,862 L560,500 Z" fill={C.blancoSombra} />
        {/* cuello redondo */}
    <path d="M370,390 Q430,430 494,390" fill="none" stroke={C.linea} strokeWidth={22} strokeLinecap="round" />
    <path d="M370,390 Q430,430 494,390" fill="none" stroke={C.rojo} strokeWidth={12} strokeLinecap="round" />
  </g>
);

// ---------- poses ----------
// manos en la cadera
const CADERA_IZQ = { a1: 109, a2: 36 };
const CADERA_DER = { a1: 68, a2: 141 };
// saludo (brazo levantado)
const SALUDO = { a1: 222, a2: 268 };

export const Personaje: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();

  // entrada
  const entrada = spring({ frame: f, fps, config: { damping: 10, stiffness: 120 } });

  // respiración
  const resp = Math.sin(f / 14);

  // saludo: sube (22-40), saluda (40-108), baja (108-126)
  const subir = interpolate(f, [22, 40], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.4)) });
  const bajar = interpolate(f, [108, 126], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const tSaludo = subir * (1 - bajar);
  const ondear = Math.sin((f - 40) / 3.2) * 20 * interpolate(f, [36, 46, 100, 110], [0, 1, 1, 0], clamp);
  const izq = {
    a1: lerp(CADERA_IZQ.a1, SALUDO.a1, tSaludo),
    a2: lerp(CADERA_IZQ.a2, SALUDO.a2, tSaludo) + ondear,
  };

  // salto de emoción (anticipación -> salto -> aterrizaje)
  const agacha = interpolate(f, [150, 162, 166], [0, 1, 0], clamp) + interpolate(f, [184, 188, 198], [0, 0.8, 0], clamp);
  const salto = interpolate(f, [164, 175, 186], [0, 1, 0], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const enAire = interpolate(f, [164, 170, 180, 186], [0, 1, 1, 0], clamp);
  const der = {
    a1: CADERA_DER.a1 - 95 * enAire,
    a2: CADERA_DER.a2 - 230 * enAire,
  };
  const izqF = {
    a1: izq.a1 + 110 * enAire,
    a2: izq.a2 + 230 * enAire,
  };

  // cabeza
  const inclinacion = Math.sin(f / 22) * 2.5 + tSaludo * -6 + interpolate(f, [130, 145, 205, 220], [0, 5, 5, 0], clamp);
  const parpadeos = [70, 140, 214];
  const ojo = parpadeos.reduce((o, p) => Math.min(o, interpolate(Math.abs(f - p), [0, 3], [0, 1], clamp)), 1);
  const habla = (f >= 28 && f < 112) || (f >= 128 && f < 150) || (f >= 200 && f < 232);
  const boca = habla ? 0.25 + 0.75 * Math.abs(Math.sin(f * 0.55) * Math.sin(f * 0.21 + 1)) : 0.35 + 0.3 * enAire;
  const mirada = interpolate(f, [126, 134, 146, 154, 200, 208], [0, -0.9, -0.9, 0.6, 0.6, 0], clamp);
  const ceja = 2 + tSaludo * 6 + enAire * 10;

  // cuerpo: estiramiento/aplastamiento
  const sy = 1 + resp * 0.006 - agacha * 0.06 + enAire * 0.04;
  const sx = 1 - resp * 0.003 + agacha * 0.04 - enAire * 0.02;
  const y = -salto * 170 + (1 - entrada) * 300;

  // cámara
  const zoom = interpolate(f, [0, 240], [1, 1.06]);
  const esc = 0.83;

  return (
    <AbsoluteFill style={{ background: '#f3ede2', overflow: 'hidden' }}>
      <style>{`@font-face{font-family:'Poppins';font-weight:800;src:url('${staticFile('fuentes/poppins-latin-800-normal.woff2')}') format('woff2');}`}</style>
      {/* fondo: círculo suave + trama de puntos */}
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <pattern id="trama" width="28" height="28" patternUnits="userSpaceOnUse">
            <circle cx="14" cy="14" r="3.2" fill="#e2d6c2" />
          </pattern>
          <radialGradient id="halo" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#ffd9a0" />
            <stop offset="1" stopColor="#ffd9a0" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="1080" height="1920" fill="url(#trama)" />
        <circle cx={540} cy={820} r={560 + Math.sin(f / 30) * 15} fill="url(#halo)" />
      </svg>

      <AbsoluteFill style={{ transform: `scale(${zoom})`, transformOrigin: '540px 1000px' }}>
        {/* sombra en el piso */}
        <div style={{
          position: 'absolute', left: 540 - 300, top: 1612, width: 600, height: 60, borderRadius: '50%',
          background: 'rgba(60,40,20,.22)', transform: `scale(${(1 - salto * 0.45) * entrada})`, filter: 'blur(4px)',
        }} />
        <svg
          width={900 * esc} height={1620 * esc} viewBox="0 0 900 1620"
          style={{
            position: 'absolute', left: 540 - 435 * esc, top: 300, overflow: 'visible',
            transformOrigin: '50% 100%',
            transform: `translateY(${y}px) scale(${sx * (0.6 + 0.4 * entrada)}, ${sy * (0.6 + 0.4 * entrada)})`,
          }}
        >
          <Pantalon />
          {/* brazo trasero (der.) */}
          <g transform={`rotate(${resp * 0.6} 452 860)`}>
            <Torso />
            <Brazo x={638} y={460} a1={der.a1} a2={der.a2} abierta={enAire} lado={-1} />
            <Brazo x={232} y={460} a1={izqF.a1} a2={izqF.a2} abierta={Math.max(tSaludo, enAire)} lado={1} />
            <g transform={`rotate(${inclinacion} 430 380) translate(0 ${resp * -2})`}>
              <g transform="translate(430 380) scale(1.14) translate(-430 -380)"><Cabeza ojo={ojo} boca={boca} mirada={mirada} ceja={ceja} /></g>
            </g>
          </g>
        </svg>
      </AbsoluteFill>

      {/* marca de agua */}
      <div style={{
        position: 'absolute', bottom: 150, width: '100%', textAlign: 'center',
        fontFamily: 'Poppins', fontWeight: 800, fontSize: 44, color: 'rgba(255,255,255,.9)',
        textShadow: '0 0 4px rgba(0,0,0,.9), 0 2px 10px rgba(0,0,0,.6)', WebkitTextStroke: '1.5px rgba(0,0,0,.55)',
      }}>@CortoYCurioso</div>
    </AbsoluteFill>
  );
};
