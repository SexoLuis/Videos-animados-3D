import React from 'react';
import {
  AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Easing,
} from 'remotion';

// Títere vectorial del personaje, calcado sobre la referencia (887 x 1577 px).
// Todas las formas están en las coordenadas de la imagen de referencia en su pose de reposo
// (manos en la cadera); los brazos y la cabeza giran alrededor de sus articulaciones.

const C = {
  linea: '#111111',
  piel: '#fbd3a6',
  pielSombra: '#e7ac86',
  pielRosa: '#e9a08f',
  pelo: '#272a28',
  peloLuz: '#363a37',
  rojo: '#e01b25',
  rojoSombra: '#a8131d',
  rojoOscuro: '#8c0f18',
  blanco: '#ffffff',
  blancoSombra: '#e4dbe6',
  pantalon: '#3c3c3c',
  pantalonLuz: '#4b4b4b',
  pantalonSombra: '#2b2b2b',
  boca: '#8a2a2e',
  lengua: '#e2747a',
  suela: '#161616',
};
const LW = 6;

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

type P = [number, number];
// cápsula cónica entre dos puntos (extremidades)
const capsula = (p0: P, p1: P, r0: number, r1: number) => {
  const dx = p1[0] - p0[0];
  const dy = p1[1] - p0[1];
  const L = Math.hypot(dx, dy);
  const nx = -dy / L;
  const ny = dx / L;
  const A = [p0[0] + nx * r0, p0[1] + ny * r0];
  const B = [p1[0] + nx * r1, p1[1] + ny * r1];
  const Cc = [p1[0] - nx * r1, p1[1] - ny * r1];
  const D = [p0[0] - nx * r0, p0[1] - ny * r0];
  return `M${A} L${B} A${r1},${r1} 0 0 0 ${Cc} L${D} A${r0},${r0} 0 0 0 ${A} Z`;
};

// ---------------- POSES DE REPOSO (medidas en la referencia) ----------------
const IZQ = { hombro: [234, 528] as P, codo: [166, 662] as P, muneca: [302, 792] as P };
const DER = { hombro: [612, 522] as P, codo: [688, 646] as P, muneca: [612, 772] as P };
const ang = (a: P, b: P) => (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
const IZQ_A1 = ang(IZQ.hombro, IZQ.codo);
const IZQ_A2 = ang(IZQ.codo, IZQ.muneca);
const DER_A1 = ang(DER.hombro, DER.codo);
const DER_A2 = ang(DER.codo, DER.muneca);

const PIVOTE: Record<'izq' | 'der', P> = { izq: [282, 470], der: [580, 462] };

// ---------------- MANOS ----------------
// puño en la cadera (dibujado en coordenadas de la referencia)
const PunoIzq: React.FC = () => (
  <g strokeLinejoin="round" strokeLinecap="round">
    <path
      d="M290,772 Q300,752 322,742 Q340,733 356,733 Q374,734 382,746 Q388,758 378,768 Q388,776 384,790 Q392,800 384,812 Q380,826 362,830 Q340,830 322,818 Q306,812 296,802 Z"
      fill={C.piel} stroke={C.linea} strokeWidth={LW}
    />
    <path d="M356,733 Q350,748 360,760 Q372,764 378,768" fill="none" stroke={C.linea} strokeWidth={4.5} />
    <path d="M360,786 Q372,788 384,790" fill="none" stroke={C.linea} strokeWidth={4} />
    <path d="M354,806 Q370,808 384,812" fill="none" stroke={C.linea} strokeWidth={4} />
    <path d="M326,790 Q338,784 344,794" fill="none" stroke={C.linea} strokeWidth={3.5} />
    <path d="M300,800 Q318,812 340,818" fill="none" stroke={C.pielSombra} strokeWidth={8} opacity={0.8} />
  </g>
);
const PunoDer: React.FC = () => (
  <g strokeLinejoin="round" strokeLinecap="round">
    <path
      d="M612,774 Q600,752 578,742 Q560,733 544,734 Q526,736 520,750 Q518,762 528,770 Q518,778 522,792 Q516,804 526,814 Q536,826 556,826 Q578,824 594,814 Q606,806 612,796 Z"
      fill={C.piel} stroke={C.linea} strokeWidth={LW}
    />
    <path d="M544,734 Q550,750 540,762 Q532,768 528,770" fill="none" stroke={C.linea} strokeWidth={4.5} />
    <path d="M540,788 Q530,790 522,792" fill="none" stroke={C.linea} strokeWidth={4} />
    <path d="M546,806 Q534,810 526,814" fill="none" stroke={C.linea} strokeWidth={4} />
    <path d="M570,792 Q562,784 556,794" fill="none" stroke={C.linea} strokeWidth={3.5} />
    <path d="M600,800 Q584,812 562,818" fill="none" stroke={C.pielSombra} strokeWidth={8} opacity={0.8} />
  </g>
);
// mano abierta (eje +x = dirección del antebrazo, origen en la muñeca)
const ManoAbierta: React.FC<{ lado: 1 | -1 }> = ({ lado }) => {
  const dedos: Array<[number, number, number]> = [
    [-20, 62, 9], [-6, 70, 9.5], [8, 68, 9.5], [21, 58, 8.5],
  ];
  const pulgar: [P, P] = [[14, -22 * lado], [34, -48 * lado]];
  const contorno = (w: number, color: string) => (
    <>
      {dedos.map(([y, x, r], i) => (
        <path key={i} d={capsula([28, y * 0.9], [x, y * 1.15], r + w, r - 1 + w)} fill={color} />
      ))}
      <path d={capsula(pulgar[0], pulgar[1], 10 + w, 8 + w)} fill={color} />
      <ellipse cx={22} cy={0} rx={28 + w} ry={30 + w} fill={color} />
    </>
  );
  return (
    <g>
      {contorno(LW, C.linea)}
      {contorno(0, C.piel)}
      {dedos.slice(0, 3).map(([y, x], i) => (
        <path key={i} d={`M${40},${(y + 7) * 1.0} L${x - 12},${(y + 7) * 1.12}`} stroke={C.pielSombra} strokeWidth={3} strokeLinecap="round" />
      ))}
      <path d="M10,-12 Q22,0 10,14" fill="none" stroke={C.pielSombra} strokeWidth={4} strokeLinecap="round" />
    </g>
  );
};

// ---------------- BRAZOS ----------------
type BrazoProps = { lado: 'izq' | 'der'; a1: number; a2: number; abierta: number };
const Brazo: React.FC<BrazoProps> = ({ lado, a1, a2, abierta }) => {
  const R = lado === 'izq' ? IZQ : DER;
  const r1 = lado === 'izq' ? IZQ_A1 : DER_A1;
  const r2 = lado === 'izq' ? IZQ_A2 : DER_A2;
  const d1 = a1 - r1;
  const d2 = a2 - r2 - d1;
  const s: 1 | -1 = lado === 'izq' ? 1 : -1;
  return (
    // el brazo entero gira desde la costura del hombro, para que la manga no se despegue del torso
    <g transform={`rotate(${d1} ${PIVOTE[lado][0]} ${PIVOTE[lado][1]})`}>
      {/* antebrazo + mano */}
      <g transform={`rotate(${d2} ${R.codo[0]} ${R.codo[1]})`}>
        <path d={capsula(R.codo, R.muneca, 25, 21)} fill={C.piel} stroke={C.linea} strokeWidth={LW} />
        {abierta > 0.5 ? (
          <g transform={`translate(${R.muneca[0]} ${R.muneca[1]}) rotate(${r2})`}>
            <ManoAbierta lado={s} />
          </g>
        ) : lado === 'izq' ? <PunoIzq /> : <PunoDer />}
      </g>
      {/* brazo */}
      <path d={capsula(R.hombro, R.codo, 27, 25)} fill={C.piel} stroke={C.linea} strokeWidth={LW} />
      {/* sombra de la manga sobre el brazo */}
      {lado === 'izq' ? (
        <path d="M170,604 Q195,622 214,640 L206,652 Q186,640 164,626 Z" fill={C.pielRosa} opacity={0.75} />
      ) : (
        <path d="M692,588 Q668,614 646,646 L656,656 Q680,630 700,606 Z" fill={C.pielRosa} opacity={0.75} />
      )}
      {/* manga raglán */}
      {lado === 'izq' ? (
        <g strokeLinejoin="round">
          <path d="M318,430 Q282,446 256,458 Q214,520 162,592 Q210,622 262,650 L298,598 Q318,560 326,520 Z"
            fill={C.rojo} stroke={C.linea} strokeWidth={LW} />
          <path d="M296,470 Q286,560 262,646 L300,600 Q318,560 324,520 Z" fill={C.rojoSombra} />
          <path d="M240,520 Q226,560 204,600" fill="none" stroke={C.rojoSombra} strokeWidth={6} strokeLinecap="round" opacity={0.6} />
        </g>
      ) : (
        <g strokeLinejoin="round">
          <path d="M546,422 Q580,430 600,438 Q646,510 690,582 Q650,622 602,652 L574,606 Q560,560 556,516 Z"
            fill={C.rojo} stroke={C.linea} strokeWidth={LW} />
          <path d="M576,470 Q590,560 604,648 L574,606 Q562,560 558,516 Z" fill={C.rojoSombra} />
          <path d="M624,520 Q640,556 660,600" fill="none" stroke={C.rojoSombra} strokeWidth={6} strokeLinecap="round" opacity={0.6} />
        </g>
      )}
    </g>
  );
};

// ---------------- CABEZA ----------------
const Cabeza: React.FC<{ ojo: number; boca: number; mirada: number; ceja: number }> = ({ ojo, boca, mirada, ceja }) => {
  const abierto = ojo > 0.25;
  const h = 4 + boca * 22; // apertura de la boca
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* oreja derecha (detrás) */}
      <path d="M500,238 Q522,234 524,262 Q524,292 498,300 Z" fill={C.piel} stroke={C.linea} strokeWidth={LW} />
      <path d="M506,252 Q514,262 506,282" fill="none" stroke={C.pielRosa} strokeWidth={6} />
      {/* cara */}
      <path d="M360,150 L356,212 Q356,282 370,310 Q396,336 440,342 Q472,334 492,306 Q504,280 506,212 L500,150 Z"
        fill={C.piel} stroke={C.linea} strokeWidth={LW} />
      {/* oreja izquierda */}
      <path d="M362,270 Q350,260 332,264 Q312,270 316,296 Q322,316 346,318 Q360,318 366,308 Z"
        fill={C.piel} stroke={C.linea} strokeWidth={LW} />
      <path d="M330,282 Q346,282 354,300 Q346,312 334,306" fill={C.pielRosa} opacity={0.85} />
      <path d="M326,278 Q340,276 350,290" fill="none" stroke={C.linea} strokeWidth={4} />
      {/* pelo */}
      <path
        d="M326,262 L314,250 L298,230 L292,214 L278,210 L283,186 L300,160 L300,130 L320,126 L330,108 L354,82 L372,74 L420,64 L470,57 L483,66 L490,100 L510,108 L534,118 L546,150 L534,156 L547,178 L536,186 L530,222 L522,206 L516,236 L506,250 L500,228 L488,196 L466,170 L452,158 L436,180 L420,200 L406,178 L384,158 L372,182 L364,216 L358,262 Z"
        fill={C.pelo} stroke={C.linea} strokeWidth={LW}
      />
      {/* mechones */}
      <path d="M352,112 L372,160 M394,92 L410,140 L420,196 M450,86 L466,140 M484,120 L512,170 M320,150 L340,200"
        fill="none" stroke={C.peloLuz} strokeWidth={5} />
      <path d="M436,180 L452,158 L466,170" fill="none" stroke={C.linea} strokeWidth={4} />
      {/* cejas */}
      <path d={`M372,${198 - ceja} Q394,${186 - ceja} 420,${194 - ceja}`} fill="none" stroke={C.linea} strokeWidth={7} />
      <path d={`M448,${194 - ceja} Q470,${184 - ceja} 492,${194 - ceja}`} fill="none" stroke={C.linea} strokeWidth={7} />
      {/* gafas */}
      {[{ cx: 394, cy: 240, rx: 32, ry: 41 }, { cx: 467, cy: 237, rx: 33, ry: 43 }].map((g, i) => (
        <g key={i}>
          <ellipse cx={g.cx} cy={g.cy} rx={g.rx} ry={g.ry} fill={C.blanco} stroke={C.linea} strokeWidth={LW} />
          {abierto ? (
            <ellipse cx={(i === 0 ? 411 : 452) + mirada * 12} cy={g.cy + 1} rx={4.5} ry={10 * ojo} fill={C.linea} />
          ) : (
            <path d={`M${g.cx - 18},${g.cy + 2} Q${g.cx},${g.cy + 12} ${g.cx + 18},${g.cy + 2}`} fill="none" stroke={C.linea} strokeWidth={5} />
          )}
        </g>
      ))}
      <path d="M426,232 Q430,228 434,232" fill="none" stroke={C.linea} strokeWidth={5} />
      <path d="M362,238 L356,236 M500,232 L506,230" stroke={C.linea} strokeWidth={5} />
      {/* nariz */}
      <path d="M438,262 L444,276 L436,282" fill="none" stroke={C.linea} strokeWidth={4} />
      {/* boca */}
      <path d={`M424,${300} Q442,${299} 460,${290} Q456,${300 + h} 440,${304 + h} Q428,${302 + h} 424,${300} Z`}
        fill={C.boca} stroke={C.linea} strokeWidth={5} />
      <path d={`M428,${300.5} Q442,${300} 456,${293} L455,${296 + h * 0.18} Q442,${302 + h * 0.15} 429,${302 + h * 0.12} Z`} fill={C.blanco} />
      <ellipse cx={442} cy={300 + h * 0.85} rx={10} ry={Math.max(1.5, h * 0.25)} fill={C.lengua} />
    </g>
  );
};

// ---------------- CUELLO Y TORSO ----------------
const Cuello: React.FC = () => (
  <g strokeLinejoin="round">
    <path d="M398,318 L396,392 L460,392 L458,318 Z" fill={C.piel} stroke={C.linea} strokeWidth={LW} />
    <path d="M398,336 Q430,346 458,330 L458,362 Q430,374 398,352 Z" fill={C.pielSombra} />
  </g>
);

const Torso: React.FC<{ pi: number; pd: number }> = ({ pi, pd }) => (
  <g strokeLinejoin="round" strokeLinecap="round">
    {/* playera: cuerpo rojo */}
    <path d="M376,384 Q330,404 300,430 Q308,500 308,590 Q322,670 334,740 L318,848 Q450,890 584,850 L570,740 Q576,670 578,600 Q572,500 556,430 Q520,400 482,382 Q430,420 376,384 Z"
      fill={C.rojo} stroke={C.linea} strokeWidth={LW} />
    {/* sombra lateral */}
    <path d="M314,520 Q322,640 340,742 L336,760 Q318,660 308,560 Z" fill={C.rojoSombra} />
    <path d="M572,520 Q568,640 566,742 L572,760 Q578,660 578,560 Z" fill={C.rojoSombra} />
    {/* panel blanco frontal */}
    <path d="M332,494 L395,451 Q440,446 482,447 L545,485 Q556,600 566,736 L568,858 Q470,882 362,862 L357,722 Q342,600 332,494 Z"
      fill={C.blanco} stroke={C.linea} strokeWidth={LW} />
    {/* pliegues donde aprietan los puños */}
    <path d="M362,736 L382,724 L388,760 L372,790 L392,812 L380,828 L362,820 Z" fill={C.blancoSombra} opacity={pi} />
    <path d="M548,730 L528,724 L520,750 L536,778 L508,800 L516,820 L548,812 Z" fill={C.blancoSombra} opacity={pd} />
    <path d="M510,808 L546,792" stroke={C.blancoSombra} strokeWidth={4} opacity={pd} />
    {/* cuello redondo */}
    <path d="M376,386 Q430,452 484,384 Q470,404 430,420 Q392,406 376,386 Z" fill={C.rojo} stroke={C.linea} strokeWidth={LW} />
    <path d="M392,410 Q432,434 470,410" fill="none" stroke={C.rojoOscuro} strokeWidth={4} />
  </g>
);

// ---------------- PANTALÓN Y TENIS ----------------
const Piernas: React.FC = () => (
  <g strokeLinejoin="round" strokeLinecap="round">
    {/* tenis */}
    <path d="M262,1530 Q250,1560 268,1572 L350,1576 Q366,1566 354,1540 Z" fill={C.blanco} stroke={C.linea} strokeWidth={LW} />
    <path d="M262,1556 L352,1560 L350,1576 L268,1574 Z" fill={C.suela} />
    <path d="M520,1520 Q500,1560 526,1574 L672,1576 Q690,1566 680,1546 Q640,1530 600,1520 Z" fill={C.blanco} stroke={C.linea} strokeWidth={LW} />
    <path d="M620,1540 Q656,1548 682,1552 L680,1576 L640,1576 Q630,1560 620,1540 Z" fill={C.suela} />
    <path d="M540,1524 L566,1550 M560,1520 L590,1546" stroke={C.linea} strokeWidth={4} />
    {/* pantalón */}
    <path
      d="M317,845 Q450,890 583,845 Q590,930 592,1003 Q600,1090 608,1170 Q620,1250 625,1320 Q634,1400 642,1462 Q630,1484 617,1503 Q628,1524 633,1545 Q560,1566 475,1562 Q460,1540 450,1512 Q440,1490 433,1470 Q442,1400 450,1320 Q452,1150 458,966 Q448,1150 442,1112 Q430,1220 412,1320 Q404,1400 400,1487 Q412,1500 417,1512 Q410,1540 400,1562 Q320,1564 258,1553 Q234,1540 221,1520 Q232,1500 233,1487 Q220,1478 217,1470 Q226,1440 233,1403 Q250,1320 275,1237 Q290,1120 300,1020 Q306,930 317,845 Z"
      fill={C.pantalon} stroke={C.linea} strokeWidth={LW}
    />
    {/* luces y sombras de tela */}
    <path d="M340,900 Q330,1100 296,1300 Q280,1400 262,1470 L300,1480 Q330,1300 360,1100 Q372,980 380,900 Z" fill={C.pantalonLuz} />
    <path d="M500,940 Q520,1150 560,1320 Q580,1420 600,1480 L620,1470 Q600,1380 584,1250 Q568,1100 560,960 Z" fill={C.pantalonLuz} />
    <path d="M440,1110 Q430,1300 420,1470 L410,1480 Q414,1300 430,1120 Z" fill={C.pantalonSombra} />
    <path d="M240,1500 Q300,1520 360,1516 Q390,1514 410,1500 L410,1530 Q330,1548 240,1526 Z" fill={C.pantalonSombra} />
    <path d="M460,1500 Q540,1520 630,1500 L632,1530 Q540,1548 464,1530 Z" fill={C.pantalonSombra} />
    <path d="M232,1488 Q320,1502 402,1490 M446,1484 Q540,1498 640,1466" fill="none" stroke={C.linea} strokeWidth={4} />
    {/* pretina y bragueta */}
    <path d="M330,880 Q450,918 574,880" fill="none" stroke={C.linea} strokeWidth={4} />
    <path d="M500,900 Q478,930 458,966" fill="none" stroke={C.linea} strokeWidth={4} />
    <path d="M484,920 L470,946" stroke={C.linea} strokeWidth={5} />
    {/* costura lateral punteada */}
    <path d="M318,880 Q300,1100 252,1420" fill="none" stroke={C.linea} strokeWidth={3.5} strokeDasharray="22 14" />
    <path d="M582,880 Q596,1100 622,1420" fill="none" stroke={C.linea} strokeWidth={3.5} strokeDasharray="22 14" opacity={0.7} />
    {/* bolsillo cargo izquierdo */}
    <path d="M268,1040 L336,1038 L338,1176 Q300,1182 268,1176 Q262,1110 268,1040 Z" fill={C.pantalon} stroke={C.linea} strokeWidth={LW} />
    <path d="M268,1036 L337,1035 L338,1088 L268,1090 Z" fill={C.pantalonLuz} stroke={C.linea} strokeWidth={LW} />
    <circle cx={302} cy={1067} r={5} fill="none" stroke={C.linea} strokeWidth={3.5} />
    <path d="M276,1100 L276,1168" stroke={C.pantalonSombra} strokeWidth={6} />
    {/* bolsillo cargo derecho */}
    <path d="M600,1046 L626,1044 Q632,1110 628,1178 L604,1178 Z" fill={C.pantalon} stroke={C.linea} strokeWidth={LW} />
    <path d="M600,1042 L626,1042 L628,1090 L602,1092 Z" fill={C.pantalonLuz} stroke={C.linea} strokeWidth={LW} />
    <circle cx={614} cy={1066} r={4} fill="none" stroke={C.linea} strokeWidth={3} />
  </g>
);

// ---------------- POSES ----------------
const SALUDO = { a1: 228, a2: 272 };

type Props = { calco?: boolean; pose?: boolean };
export const Personaje: React.FC<Props> = ({ calco = false, pose = false }) => {
  const f0 = useCurrentFrame();
  const f = pose ? 999 : f0; // pose=true: pose de reposo fija (para comparar con la referencia)
  const { fps } = useVideoConfig();

  const entrada = pose ? 1 : spring({ frame: f, fps, config: { damping: 10, stiffness: 120 } });
  const resp = pose ? 0 : Math.sin(f / 14);

  // saludo
  const subir = interpolate(f, [22, 40], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.4)) });
  const bajar = interpolate(f, [108, 126], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const tSaludo = pose ? 0 : subir * (1 - bajar);
  const ondear = pose ? 0 : Math.sin((f - 40) / 3.2) * 20 * interpolate(f, [36, 46, 100, 110], [0, 1, 1, 0], clamp);

  // salto
  const agacha = pose ? 0 : interpolate(f, [150, 162, 166], [0, 1, 0], clamp) + interpolate(f, [184, 188, 198], [0, 0.8, 0], clamp);
  const salto = pose ? 0 : interpolate(f, [164, 175, 186], [0, 1, 0], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const enAire = pose ? 0 : interpolate(f, [164, 170, 180, 186], [0, 1, 1, 0], clamp);

  const izq = {
    a1: lerp(IZQ_A1, SALUDO.a1, Math.max(tSaludo, enAire)),
    a2: lerp(IZQ_A2, SALUDO.a2, Math.max(tSaludo, enAire)) + ondear,
  };
  const der = {
    a1: lerp(DER_A1, -48, enAire),
    a2: lerp(DER_A2, -92, enAire),
  };

  // cabeza
  const inclinacion = pose ? 0 : Math.sin(f / 22) * 2.5 + tSaludo * -6 + interpolate(f, [130, 145, 205, 220], [0, 5, 5, 0], clamp);
  const parpadeos = [70, 140, 214];
  const ojo = pose ? 1 : parpadeos.reduce((o, p) => Math.min(o, interpolate(Math.abs(f - p), [0, 3], [0, 1], clamp)), 1);
  const habla = !pose && ((f >= 28 && f < 112) || (f >= 128 && f < 150) || (f >= 200 && f < 232));
  const boca = habla ? 0.2 + 0.8 * Math.abs(Math.sin(f * 0.55) * Math.sin(f * 0.21 + 1)) : 0.45 + 0.3 * enAire;
  const mirada = pose ? 0 : interpolate(f, [126, 134, 146, 154, 200, 208], [0, -1, -1, 0.6, 0.6, 0], clamp);
  const ceja = pose ? 0 : tSaludo * 5 + enAire * 9;

  const sy = 1 + resp * 0.006 - agacha * 0.06 + enAire * 0.04;
  const sx = 1 - resp * 0.003 + agacha * 0.04 - enAire * 0.02;
  const y = -salto * 130 + (1 - entrada) * 300;

  const zoom = pose ? 1 : interpolate(f, [0, 240], [1, 1.06]);
  const esc = 0.875;
  const W = 887 * esc;
  const H = 1577 * esc;
  const left = 540 - W / 2;
  const top = 290;

  return (
    <AbsoluteFill style={{ background: '#f3ede2', overflow: 'hidden' }}>
      <style>{`@font-face{font-family:'Poppins';font-weight:800;src:url('${staticFile('fuentes/poppins-latin-800-normal.woff2')}') format('woff2');}`}</style>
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
        <div style={{
          position: 'absolute', left: 540 - 300, top: top + H - 40, width: 600, height: 60, borderRadius: '50%',
          background: 'rgba(60,40,20,.22)', transform: `scale(${(1 - salto * 0.45) * entrada})`, filter: 'blur(4px)',
        }} />
        {calco && (
          <Img src={staticFile('referencia_personaje.jpg')} style={{ position: 'absolute', left, top, width: W, height: H }} />
        )}
        <svg
          width={W} height={H} viewBox="0 0 887 1577"
          style={{
            position: 'absolute', left, top, overflow: 'visible', opacity: calco ? 0.55 : 1,
            transformOrigin: '50% 100%',
            transform: `translateY(${y}px) scale(${sx * (0.6 + 0.4 * entrada)}, ${sy * (0.6 + 0.4 * entrada)})`,
          }}
        >
          <Piernas />
          <g transform={`rotate(${resp * 0.6} 450 860)`}>
            <Cuello />
            <Torso pi={1 - Math.max(tSaludo, enAire)} pd={1 - enAire} />
            <Brazo lado="der" a1={der.a1} a2={der.a2} abierta={enAire} />
            <Brazo lado="izq" a1={izq.a1} a2={izq.a2} abierta={Math.max(tSaludo, enAire)} />
            <g transform={`rotate(${inclinacion} 428 370) translate(0 ${resp * -2})`}>
              <Cabeza ojo={ojo} boca={boca} mirada={mirada} ceja={ceja} />
            </g>
          </g>
        </svg>
      </AbsoluteFill>

      <div style={{
        position: 'absolute', bottom: 150, width: '100%', textAlign: 'center',
        fontFamily: 'Poppins', fontWeight: 800, fontSize: 44, color: 'rgba(255,255,255,.9)',
        textShadow: '0 0 4px rgba(0,0,0,.9), 0 2px 10px rgba(0,0,0,.6)', WebkitTextStroke: '1.5px rgba(0,0,0,.55)',
      }}>@CortoYCurioso</div>
    </AbsoluteFill>
  );
};
