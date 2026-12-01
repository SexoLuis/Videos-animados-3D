import React from 'react';
import {
  AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Easing,
} from 'remotion';

// Títere vectorial del personaje, calcado sobre la referencia (887 x 1577 px).
// Todas las formas están en las coordenadas de la imagen de referencia en su pose de reposo
// (manos en la cadera); los brazos y la cabeza giran alrededor de sus articulaciones.
// IMPORTANTE: renderizar con --concurrency=1. Con varias pestañas en paralelo, Chromium
// pinta mal el filtro del contorno exterior en algunos fotogramas.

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
// Cada pieza del brazo se dibuja en tres capas: primero el contorno de TODAS las piezas,
// después el relleno de todas, y al final los detalles. Así brazo, antebrazo y mano
// quedan como una sola silueta continua, sin líneas en el codo ni en la muñeca.
type Capa = 'borde' | 'relleno' | 'detalle';
const estiloCapa = (capa: Capa) =>
  capa === 'borde'
    ? { fill: C.linea, stroke: C.linea, strokeWidth: LW * 2, strokeLinejoin: 'round' as const }
    : { fill: C.piel };

// puño en la cadera (coordenadas de la referencia)
const PUNO = 'M294,802 Q298,770 320,752 Q340,736 360,734 Q380,736 388,750 Q392,762 384,768 Q394,778 390,792 Q396,806 386,816 Q382,832 362,834 Q344,834 328,824 Q310,818 294,808 Z';
const PunoIzq: React.FC<{ capa: Capa }> = ({ capa }) =>
  capa !== 'detalle' ? (
    <path d={PUNO} {...estiloCapa(capa)} />
  ) : (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M300,804 Q318,814 336,822 Q352,830 366,832 Q346,834 326,824 Q308,816 296,808 Z" fill={C.pielSombra} />
      <path d="M356,772 Q370,792 368,828 L380,826 Q388,800 382,772 Z" fill={C.pielSombra} opacity={0.55} />
      {/* pulgar sobre el índice */}
      <path d="M338,752 Q358,744 380,758 L372,764 Q356,756 342,760 Z" fill={C.linea} />
      {/* dedos doblados */}
      <path d="M388,772 Q370,774 354,784" fill="none" stroke={C.linea} strokeWidth={4.5} />
      <path d="M391,794 Q372,798 356,806" fill="none" stroke={C.linea} strokeWidth={4.5} />
      <path d="M386,815 Q370,818 354,822" fill="none" stroke={C.linea} strokeWidth={4} />
    </g>
  );
// el puño derecho es el izquierdo en espejo
const PunoDer: React.FC<{ capa: Capa }> = ({ capa }) => (
  <g transform="translate(907 -4) scale(-1 1)">
    <PunoIzq capa={capa} />
  </g>
);
// mano abierta (eje +x = dirección del antebrazo, origen en la muñeca)
const ManoAbierta: React.FC<{ lado: 1 | -1; capa: Capa }> = ({ lado, capa }) => {
  const dedos: Array<[number, number, number]> = [
    [-20, 62, 9], [-6, 70, 9.5], [8, 68, 9.5], [21, 58, 8.5],
  ];
  const pulgar: [P, P] = [[14, -22 * lado], [34, -48 * lado]];
  if (capa === 'detalle') {
    return (
      <g strokeLinecap="round">
        {dedos.slice(0, 3).map(([y, x], i) => (
          <path key={i} d={`M${44},${y + 7} L${x - 12},${(y + 7) * 1.12}`} stroke={C.pielSombra} strokeWidth={3} />
        ))}
        <path d="M14,-10 Q24,0 14,12" fill="none" stroke={C.pielSombra} strokeWidth={4} />
      </g>
    );
  }
  const e = estiloCapa(capa);
  return (
    <g>
      {dedos.map(([y, x, r], i) => (
        <path key={i} d={capsula([28, y * 0.9], [x, y * 1.15], r, r - 1)} {...e} />
      ))}
      <path d={capsula(pulgar[0], pulgar[1], 10, 8)} {...e} />
      <ellipse cx={22} cy={0} rx={28} ry={30} {...e} />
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
  // el brazo empieza un poco por dentro de la manga para que su contorno no asome por el hombro
  const hombro: P = [lerp(R.hombro[0], R.codo[0], 0.2), lerp(R.hombro[1], R.codo[1], 0.2)];
  // sombra suave a lo largo del lado inferior de cada segmento (solo relleno, sin líneas)
  const sombra = (p0: P, p1: P, r0: number, r1: number) => {
    const dx = p1[0] - p0[0];
    const dy = p1[1] - p0[1];
    const L = Math.hypot(dx, dy);
    let nx = -dy / L;
    let ny = dx / L;
    if (ny < 0) { nx = -nx; ny = -ny; }
    const o = r0 * 0.55;
    return <path d={capsula([p0[0] + nx * o, p0[1] + ny * o], [p1[0] + nx * o, p1[1] + ny * o], r0 * 0.45, r1 * 0.45)} fill={C.pielSombra} opacity={0.55} />;
  };
  const brazo = (capa: Capa) => (
    <g transform={`rotate(${d1} ${PIVOTE[lado][0]} ${PIVOTE[lado][1]})`}>
      <g transform={`rotate(${d2} ${R.codo[0]} ${R.codo[1]})`}>
        {capa === 'detalle' ? sombra(R.codo, R.muneca, 25, 21) : <path d={capsula(R.codo, R.muneca, 25, 21)} {...estiloCapa(capa)} />}
        {abierta > 0.5 ? (
          <g transform={`translate(${R.muneca[0]} ${R.muneca[1]}) rotate(${r2})`}>
            <ManoAbierta lado={s} capa={capa} />
          </g>
        ) : lado === 'izq' ? <PunoIzq capa={capa} /> : <PunoDer capa={capa} />}
      </g>
      {capa === 'detalle' ? sombra(hombro, R.codo, 27, 25) : <path d={capsula(hombro, R.codo, 27, 25)} {...estiloCapa(capa)} />}
    </g>
  );
  return (
    <g>
      {brazo('borde')}
      {brazo('relleno')}
      {brazo('detalle')}
      {/* manga raglán (el brazo entero gira desde la costura del hombro) */}
      <g transform={`rotate(${d1} ${PIVOTE[lado][0]} ${PIVOTE[lado][1]})`}>
      {lado === 'izq' ? (
        <g strokeLinejoin="round">
          <path d="M318,430 Q282,446 256,458 Q214,520 162,592 Q210,622 262,650 L298,598 Q318,560 326,520 Z"
            fill={C.rojo} stroke={C.linea} strokeWidth={LW} />
          <path d="M296,470 Q286,560 262,646 L300,600 Q318,560 324,520 Z" fill={C.rojoSombra} />
          <path d="M256,458 Q236,500 214,540 L232,548 Q252,506 270,470 Z" fill={C.rojoSombra} opacity={0.55} />
          <path d="M171,579 Q220,604 268,636" fill="none" stroke={C.rojoOscuro} strokeWidth={4} strokeLinecap="round" />
          <path d="M300,486 L284,522 M308,520 L292,548 M226,560 L244,586" fill="none" stroke={C.rojoOscuro} strokeWidth={3.5} strokeLinecap="round" />
          <path d="M276,452 Q300,440 316,436" fill="none" stroke="#ff5a5f" strokeWidth={5} strokeLinecap="round" opacity={0.6} />
        </g>
      ) : (
        <g strokeLinejoin="round">
          <path d="M546,422 Q580,430 600,438 Q646,510 690,582 Q650,622 602,652 L574,606 Q560,560 556,516 Z"
            fill={C.rojo} stroke={C.linea} strokeWidth={LW} />
          <path d="M576,470 Q590,560 604,648 L574,606 Q562,560 558,516 Z" fill={C.rojoSombra} />
          <path d="M600,438 Q624,480 650,524 L632,534 Q608,490 588,450 Z" fill={C.rojoSombra} opacity={0.55} />
          <path d="M682,570 Q640,606 598,640" fill="none" stroke={C.rojoOscuro} strokeWidth={4} strokeLinecap="round" />
          <path d="M570,486 L584,522 M566,522 L578,548 M640,562 L620,588" fill="none" stroke={C.rojoOscuro} strokeWidth={3.5} strokeLinecap="round" />
          <path d="M560,430 Q580,436 596,444" fill="none" stroke="#ff5a5f" strokeWidth={5} strokeLinecap="round" opacity={0.6} />
        </g>
      )}
      </g>
    </g>
  );
};

// ---------------- CABEZA ----------------
const Cabeza: React.FC<{ ojo: number; boca: number; mirada: number; ceja: number; pelo: number; peloY: number }> = ({ ojo, boca, mirada, ceja, pelo, peloY }) => {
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
      {/* sombra del flequillo sobre la frente */}
      <defs>
        <clipPath id="cara">
          <path d="M360,150 L356,212 Q356,282 370,310 Q396,336 440,342 Q472,334 492,306 Q504,280 506,212 L500,150 Z" />
        </clipPath>
      </defs>
      <g clipPath="url(#cara)">
        <path d="M326,262 L314,250 L298,230 L292,214 L278,210 L283,186 L300,160 L300,130 L320,126 L330,108 L354,82 L372,74 L420,64 L470,57 L483,66 L490,100 L510,108 L534,118 L546,150 L534,156 L547,178 L536,186 L530,222 L522,206 L516,236 L506,250 L500,228 L488,196 L466,170 L452,158 L436,180 L420,200 L406,178 L384,158 L372,182 L364,216 L358,262 Z" fill={C.pielSombra} transform="translate(4 13)" />
        <path d="M356,250 Q362,290 380,316 L366,318 Q352,290 352,250 Z" fill={C.pielSombra} opacity={0.7} />
      </g>
      {/* pelo (con rebote propio) */}
      <g transform={`rotate(${pelo} 430 230) translate(0 ${peloY})`}>
        <path d="M326,262 L314,250 L298,230 L292,214 L278,210 L283,186 L300,160 L300,130 L320,126 L330,108 L354,82 L372,74 L420,64 L470,57 L483,66 L490,100 L510,108 L534,118 L546,150 L534,156 L547,178 L536,186 L530,222 L522,206 L516,236 L506,250 L500,228 L488,196 L466,170 L452,158 L436,180 L420,200 L406,178 L384,158 L372,182 L364,216 L358,262 Z" fill={C.pelo} stroke={C.linea} strokeWidth={LW} />
        {/* planos de luz */}
        <path d="M360,96 L420,72 L468,66 L476,84 L452,94 L414,102 L380,120 L362,124 Z" fill={C.peloLuz} />
        <path d="M302,166 L318,140 L338,128 L330,154 L314,178 Z" fill={C.peloLuz} />
        <path d="M494,112 L520,122 L536,146 L516,140 Z" fill={C.peloLuz} />
        {/* mechones */}
        <path d="M352,112 L372,160 M394,92 L410,140 L420,196 M450,86 L466,140 M484,120 L512,170 M320,150 L340,200 M300,200 L316,236 M524,180 L520,206"
          fill="none" stroke={C.linea} strokeWidth={3} opacity={0.55} />
        <path d="M436,180 L452,158 L466,170" fill="none" stroke={C.linea} strokeWidth={4} />
      </g>
      {/* cejas */}
      <path d={`M372,${198 - ceja} Q394,${186 - ceja} 420,${194 - ceja}`} fill="none" stroke={C.linea} strokeWidth={7} />
      <path d={`M448,${194 - ceja} Q470,${184 - ceja} 492,${194 - ceja}`} fill="none" stroke={C.linea} strokeWidth={7} />
      {/* gafas */}
      {[{ cx: 394, cy: 240, rx: 32, ry: 41 }, { cx: 467, cy: 237, rx: 33, ry: 43 }].map((g, i) => (
        <g key={i}>
          <ellipse cx={g.cx} cy={g.cy} rx={g.rx} ry={g.ry} fill={C.blanco} stroke={C.linea} strokeWidth={LW} />
          <path d={`M${g.cx + g.rx * 0.2},${g.cy + g.ry * 0.85} Q${g.cx + g.rx * 0.85},${g.cy + g.ry * 0.6} ${g.cx + g.rx * 0.9},${g.cy}`}
            fill="none" stroke="#e6eaf2" strokeWidth={6} strokeLinecap="round" />
          <path d={`M${g.cx - g.rx * 0.7},${g.cy - g.ry * 0.35} Q${g.cx - g.rx * 0.55},${g.cy - g.ry * 0.7} ${g.cx - g.rx * 0.2},${g.cy - g.ry * 0.82}`}
            fill="none" stroke="#cfe3f5" strokeWidth={4} strokeLinecap="round" />
          {abierto ? (
            <g>
              <ellipse cx={(i === 0 ? 411 : 452) + mirada * 12} cy={g.cy + 1} rx={5} ry={10.5 * ojo} fill={C.linea} />
              <circle cx={(i === 0 ? 412.5 : 453.5) + mirada * 12} cy={g.cy - 4 * ojo} r={1.8} fill={C.blanco} />
            </g>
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
    {/* sombras del panel blanco y arrugas */}
    <path d="M545,485 L556,600 L566,736 L548,720 L540,600 L532,500 Z" fill={C.blancoSombra} />
    <path d="M395,451 L482,447 L470,462 L404,466 Z" fill={C.blancoSombra} opacity={0.8} />
    <path d="M344,560 L358,600 M552,560 L540,604" stroke={C.blancoSombra} strokeWidth={4} />
    <path d="M318,600 L326,650 M572,600 L566,650" stroke={C.rojoOscuro} strokeWidth={3.5} />
    {/* cuello redondo */}
    <path d="M384,392 Q430,430 476,390 L470,404 Q430,424 392,404 Z" fill={C.pielSombra} />
    <path d="M376,386 Q430,452 484,384 Q470,404 430,420 Q392,406 376,386 Z" fill={C.rojo} stroke={C.linea} strokeWidth={LW} />
    <path d="M392,410 Q432,434 470,410" fill="none" stroke={C.rojoOscuro} strokeWidth={4} />
  </g>
);

// ---------------- PANTALÓN Y TENIS ----------------
const Piernas: React.FC<{ vuelo: number }> = ({ vuelo }) => {
  // vuelo: -1..1, desplaza un poco los dobleces del bajo al saltar
  const v = vuelo * 6;
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* ---- tenis ---- */}
      <path d="M252,1536 Q246,1566 266,1574 L354,1577 Q370,1568 360,1538 Z" fill={C.blanco} stroke={C.linea} strokeWidth={LW} />
      <path d="M258,1560 L360,1562 L356,1577 L264,1576 Z" fill={C.suela} />
      <path d="M276,1544 L300,1552 M296,1540 L322,1550 M318,1538 L342,1548" stroke={C.linea} strokeWidth={3.5} />
      <path d="M262,1548 Q280,1556 300,1556" fill="none" stroke={C.pielRosa} strokeWidth={4} opacity={0.5} />
      <path d="M496,1526 Q486,1562 508,1574 L680,1577 Q700,1566 690,1546 Q650,1530 610,1518 Z" fill={C.blanco} stroke={C.linea} strokeWidth={LW} />
      <path d="M626,1532 Q664,1540 692,1550 L688,1577 L646,1577 Q638,1556 626,1532 Z" fill={C.suela} />
      <path d="M500,1562 L688,1566 L686,1577 L506,1576 Z" fill={C.suela} />
      <path d="M540,1528 L568,1550 M562,1524 L592,1546 M586,1522 L612,1540" stroke={C.linea} strokeWidth={3.5} />
      <path d="M512,1540 Q540,1552 572,1554" fill="none" stroke={C.pielRosa} strokeWidth={4} opacity={0.5} />
      {/* ---- pantalón: silueta ---- */}
      <path
        d={`M317,845 Q450,890 583,845 Q590,930 592,1003 Q600,1090 608,1170 Q616,1280 620,1380 Q632,1420 645,1460 L${635 + v},1480 Q626,1508 ${615 + v},1530 Q560,1560 500,1570 L460,1545 Q452,1520 450,1500 L435,1480 Q452,1430 465,1380 Q458,1350 450,1320 Q452,1150 458,966 Q450,1040 442,1112 Q430,1220 412,1320 Q408,1350 405,1380 Q402,1440 400,1500 L415,1530 Q412,1545 405,1555 L350,1545 Q312,1556 275,1560 Q244,1556 230,1545 Q${222 - v},1528 ${217 - v},1510 L230,1488 L${215 - v},1475 Q228,1430 245,1380 Q260,1310 275,1237 Q290,1120 300,1020 Q306,930 317,845 Z`}
        fill={C.pantalon} stroke={C.linea} strokeWidth={LW}
      />
      {/* planos de luz (angulares, como en la referencia) */}
      <path d="M336,896 L392,898 L384,1010 L360,1140 L338,1290 L318,1380 L300,1452 L262,1468 L286,1380 L306,1260 L322,1110 Z" fill={C.pantalonLuz} />
      <path d="M240,1494 L290,1484 L330,1500 L382,1512 L330,1528 L258,1530 Z" fill={C.pantalonLuz} />
      <path d="M498,936 L556,950 L572,1080 L590,1220 L606,1350 L618,1440 L574,1456 L556,1330 L536,1200 L516,1070 Z" fill={C.pantalonLuz} />
      <path d="M470,1496 L540,1488 L600,1496 L612,1520 L548,1534 L480,1530 Z" fill={C.pantalonLuz} />
      {/* planos de sombra */}
      <path d="M458,970 L446,1110 L428,1240 L414,1330 L404,1420 L400,1490 L386,1488 L392,1400 L404,1300 L424,1170 L442,1060 Z" fill={C.pantalonSombra} />
      <path d="M460,1000 L470,1160 L478,1320 L472,1400 L462,1440 L456,1330 L456,1160 Z" fill={C.pantalonSombra} />
      <path d="M322,860 L338,880 L330,960 L316,940 Z" fill={C.pantalonSombra} opacity={0.8} />
      {/* dobleces del bajo */}
      <path d={`M${222 - v},1478 Q280,1494 330,1488 L360,1500 Q384,1494 402,1498`} fill="none" stroke={C.linea} strokeWidth={4.5} />
      <path d="M234,1520 Q300,1534 352,1528 Q380,1532 410,1526" fill="none" stroke={C.linea} strokeWidth={4} />
      <path d={`M440,1482 Q500,1490 560,1478 L590,1486 Q616,1482 ${636 + v},1476`} fill="none" stroke={C.linea} strokeWidth={4.5} />
      <path d="M454,1518 Q520,1530 600,1514 Q610,1520 618,1526" fill="none" stroke={C.linea} strokeWidth={4} />
      <path d="M300,1420 L330,1452 M560,1418 L590,1446" stroke={C.linea} strokeWidth={3.5} />
      {/* pretina, presillas, bolsillos delanteros y bragueta */}
      <path d="M326,878 Q450,918 578,878" fill="none" stroke={C.linea} strokeWidth={4} />
      <path d="M350,870 L352,900 M548,872 L546,902 M450,888 L450,914" stroke={C.linea} strokeWidth={5} />
      <path d="M330,884 Q352,904 356,946" fill="none" stroke={C.linea} strokeWidth={4} />
      <path d="M572,884 Q552,904 548,946" fill="none" stroke={C.linea} strokeWidth={4} />
      <path d="M500,906 Q476,936 458,968" fill="none" stroke={C.linea} strokeWidth={4} />
      <path d="M486,924 L472,948" stroke={C.linea} strokeWidth={5} />
      {/* costuras laterales punteadas */}
      <path d="M318,900 Q302,1100 254,1410" fill="none" stroke={C.linea} strokeWidth={3.5} strokeDasharray="22 14" />
      <path d="M584,900 Q598,1100 622,1410" fill="none" stroke={C.linea} strokeWidth={3.5} strokeDasharray="22 14" opacity={0.7} />
      {/* bolsillo cargo izquierdo */}
      <path d="M266,1040 L338,1038 L340,1176 Q302,1184 268,1178 Q260,1110 266,1040 Z" fill={C.pantalon} stroke={C.linea} strokeWidth={LW} />
      <path d="M276,1096 L330,1096 L330,1166 L278,1168 Z" fill="none" stroke={C.linea} strokeWidth={2.5} strokeDasharray="8 6" />
      <path d="M280,1100 L280,1166" stroke={C.pantalonSombra} strokeWidth={6} />
      <path d="M266,1034 L339,1033 L340,1088 L266,1090 Z" fill={C.pantalonLuz} stroke={C.linea} strokeWidth={LW} />
      <path d="M272,1078 L334,1077" stroke={C.linea} strokeWidth={2.5} strokeDasharray="7 5" />
      <circle cx={302} cy={1062} r={5.5} fill={C.pantalonSombra} stroke={C.linea} strokeWidth={3.5} />
      {/* bolsillo cargo derecho */}
      <path d="M600,1046 L626,1044 Q634,1110 630,1178 L604,1180 Z" fill={C.pantalon} stroke={C.linea} strokeWidth={LW} />
      <path d="M608,1100 L612,1170" stroke={C.linea} strokeWidth={2.5} strokeDasharray="8 6" />
      <path d="M600,1040 L626,1040 L630,1090 L602,1092 Z" fill={C.pantalonLuz} stroke={C.linea} strokeWidth={LW} />
      <circle cx={614} cy={1064} r={4.5} fill={C.pantalonSombra} stroke={C.linea} strokeWidth={3} />
    </g>
  );
};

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
  const saltoEn = (g: number) => interpolate(g, [164, 175, 186], [0, 1, 0], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const salto = pose ? 0 : saltoEn(f);
  const velSalto = pose ? 0 : saltoEn(f) - saltoEn(f - 2);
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
  const inclEn = (g: number) => {
    const sub = interpolate(g, [22, 40], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.4)) });
    const baj = interpolate(g, [108, 126], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
    return Math.sin(g / 22) * 2.5 + sub * (1 - baj) * -6 + interpolate(g, [130, 145, 205, 220], [0, 5, 5, 0], clamp);
  };
  const inclinacion = pose ? 0 : inclEn(f);
  // movimiento secundario del pelo: va con retraso respecto a la cabeza y rebota en el salto
  const pelo = pose ? 0 : (inclEn(f) - inclEn(f - 4)) * 1.6 + Math.sin(f / 3) * 1.2 * enAire;
  const peloY = pose ? 0 : Math.max(-10, Math.min(10, velSalto * 45));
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
          <defs>
            {/* contorno exterior más grueso, como en la referencia */}
            <filter id="contorno" filterUnits="userSpaceOnUse" x={-300} y={-500} width={1500} height={2200}>
              <feMorphology in="SourceAlpha" operator="dilate" radius={3.2} result="grueso" />
              <feFlood floodColor={C.linea} />
              <feComposite in2="grueso" operator="in" result="borde" />
              <feMerge><feMergeNode in="borde" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>
          <g filter="url(#contorno)">
          <Piernas vuelo={Math.max(-1, Math.min(1, velSalto * 8))} />
          <g transform={`rotate(${resp * 0.6} 450 860)`}>
            <Cuello />
            <Torso pi={1 - Math.max(tSaludo, enAire)} pd={1 - enAire} />
            <Brazo lado="der" a1={der.a1} a2={der.a2} abierta={enAire} />
            <Brazo lado="izq" a1={izq.a1} a2={izq.a2} abierta={Math.max(tSaludo, enAire)} />
            <g transform={`rotate(${inclinacion} 428 370) translate(0 ${resp * -2})`}>
              <Cabeza ojo={ojo} boca={boca} mirada={mirada} ceja={ceja} pelo={pelo} peloY={peloY} />
            </g>
          </g>
          </g>
        </svg>
        {/* polvo al aterrizar */}
        {!pose && f >= 184 && f < 212 && (
          <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
            {[-1, 1].flatMap((lado) => [0, 1, 2].map((k) => {
              const t = (f - 184) / 28;
              const x = 540 + lado * (230 + k * 40 + t * 120);
              const yy = top + H - 20 - k * 18 - t * 40;
              return <circle key={`${lado}${k}`} cx={x} cy={yy} r={(18 + k * 8) * (0.5 + t)} fill="#fffaf0"
                stroke="#cdbfa8" strokeWidth={4} opacity={1 - t} />;
            }))}
          </svg>
        )}
      </AbsoluteFill>

      <div style={{
        position: 'absolute', bottom: 150, width: '100%', textAlign: 'center',
        fontFamily: 'Poppins', fontWeight: 800, fontSize: 44, color: 'rgba(255,255,255,.9)',
        textShadow: '0 0 4px rgba(0,0,0,.9), 0 2px 10px rgba(0,0,0,.6)', WebkitTextStroke: '1.5px rgba(0,0,0,.55)',
      }}>@CortoYCurioso</div>
    </AbsoluteFill>
  );
};
