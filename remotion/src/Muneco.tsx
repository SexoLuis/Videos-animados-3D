import React from 'react';

// Muñeco configurable en el estilo del personaje principal (contorno negro grueso,
// color plano, sombras en planos). Todas las coordenadas están en el marco de la
// referencia original (887 x 1577), en pose de reposo con las manos en la cadera.

export type P = [number, number];
const LW = 6;
const NEGRO = '#111111';
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

// ---------------- definición de un personaje ----------------
export type Def = {
  id: string;
  nombre: string;
  descripcion: string;
  piel: [string, string, string]; // base, sombra, rosado
  escala: number; // altura total relativa
  ancho: number; // complexión (ancho de torso y piernas)
  cabeza: number; // tamaño relativo de la cabeza
  cara: 'ovalada' | 'redonda' | 'fina' | 'adulta';
  ojos: 'gafas' | 'normales' | 'gafasRect';
  montura?: string;
  pestanas?: boolean;
  cejas: { color: string; grosor: number };
  pelo: { tipo: 'picos' | 'rizos' | 'rapado' | 'mono' | 'gorro'; color: string; luz: string; acento?: string; acento2?: string };
  extras: Array<'pecas' | 'aretes' | 'auriculares' | 'arrugas'>;
  arriba: {
    tipo: 'raglan' | 'camiseta' | 'sudadera' | 'bata' | 'peto' | 'chaqueta';
    c1: string; c1s: string; // color principal y su sombra
    c2?: string; c2s?: string; // color secundario
    c3?: string; // detalle (rayas, estampado)
    manga: 'corta' | 'larga';
  };
  abajo: { tipo: 'cargo' | 'vaquero' | 'corto'; c: string; cl: string; cs: string };
  zapatos: { tipo: 'tenis' | 'botas'; c: string; cs: string; suela: string; calcetin?: string };
};

// ---------------- pose ----------------
export type Brazo = { a1: number; a2: number; abierta: boolean };
export type Pose = {
  izq: Brazo;
  der: Brazo;
  incl: number; // inclinación de la cabeza (grados)
  ojo: number; // 1 abierto, 0 cerrado
  boca: number; // 0..1 apertura
  mirada: number; // -1..1
  ceja: number; // px hacia arriba
  pelo: number; // rotación secundaria del pelo
  peloY: number;
  resp: number; // respiración -1..1
  vuelo: number; // -1..1 movimiento de la ropa al saltar
};

// ---------------- geometría base ----------------
export const REPOSO = {
  izq: { hombro: [234, 528] as P, codo: [166, 662] as P, muneca: [302, 792] as P },
  der: { hombro: [612, 522] as P, codo: [688, 646] as P, muneca: [612, 772] as P },
};
const ang = (a: P, b: P) => (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
export const ANG = {
  izq: { a1: ang(REPOSO.izq.hombro, REPOSO.izq.codo), a2: ang(REPOSO.izq.codo, REPOSO.izq.muneca) },
  der: { a1: ang(REPOSO.der.hombro, REPOSO.der.codo), a2: ang(REPOSO.der.codo, REPOSO.der.muneca) },
};
export const POSE_REPOSO: Pose = {
  izq: { ...ANG.izq, abierta: false },
  der: { ...ANG.der, abierta: false },
  incl: 0, ojo: 1, boca: 0.45, mirada: 0, ceja: 0, pelo: 0, peloY: 0, resp: 0, vuelo: 0,
};
const PIVOTE = { izq: [282, 470] as P, der: [580, 462] as P };

export const capsula = (p0: P, p1: P, r0: number, r1: number) => {
  const dx = p1[0] - p0[0];
  const dy = p1[1] - p0[1];
  const L = Math.hypot(dx, dy) || 1;
  const nx = -dy / L;
  const ny = dx / L;
  const A = [p0[0] + nx * r0, p0[1] + ny * r0];
  const B = [p1[0] + nx * r1, p1[1] + ny * r1];
  const Cc = [p1[0] - nx * r1, p1[1] - ny * r1];
  const D = [p0[0] - nx * r0, p0[1] - ny * r0];
  return `M${A} L${B} A${r1},${r1} 0 0 0 ${Cc} L${D} A${r0},${r0} 0 0 0 ${A} Z`;
};

// contorno "esponjoso": une los puntos con arcos que se abomban hacia fuera (pelo rizado, pompones)
const nube = (pts: P[], bulto = 0.62) => {
  let d = `M${pts[0]}`;
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % pts.length];
    const r = Math.hypot(b[0] - a[0], b[1] - a[1]) * bulto;
    d += ` A${r},${r} 0 0 1 ${b}`;
  }
  return d + ' Z';
};
const elipsePts = (cx: number, cy: number, rx: number, ry: number, n: number, a0 = 0): P[] =>
  Array.from({ length: n }, (_, i) => {
    const a = a0 + (i / n) * Math.PI * 2;
    return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry] as P;
  });

const SILUETA_TORSO = 'M376,384 Q330,404 300,430 Q308,500 308,590 Q322,670 334,740 L318,848 Q450,890 584,850 L570,740 Q576,670 578,600 Q572,500 556,430 Q520,400 482,382 Q430,420 376,384 Z';

// ======================================================================
// CABEZA
// ======================================================================
const CARAS: Record<Def['cara'], string> = {
  ovalada: 'M360,150 L356,212 Q356,282 370,310 Q396,336 440,342 Q472,334 492,306 Q504,280 506,212 L500,150 Z',
  redonda: 'M360,150 L353,212 Q350,298 376,326 Q404,350 438,350 Q472,348 492,324 Q512,298 510,212 L502,150 Z',
  fina: 'M360,150 L358,212 Q358,272 374,302 Q400,332 436,338 Q466,330 488,302 Q504,272 504,212 L500,150 Z',
  adulta: 'M360,150 L356,212 Q354,290 372,320 Q398,348 438,352 Q474,346 494,316 Q506,290 506,212 L500,150 Z',
};

const PELO_PICOS = 'M326,262 L314,250 L298,230 L292,214 L278,210 L283,186 L300,160 L300,130 L320,126 L330,108 L354,82 L372,74 L420,64 L470,57 L483,66 L490,100 L510,108 L534,118 L546,150 L534,156 L547,178 L536,186 L530,222 L522,206 L516,236 L506,250 L500,228 L488,196 L466,170 L452,158 L436,180 L420,200 L406,178 L384,158 L372,182 L364,216 L358,262 Z';

// capa trasera del pelo (detrás de la cara)
const PeloAtras: React.FC<{ k: Def }> = ({ k }) => {
  const p = k.pelo;
  const e = { fill: p.color, stroke: NEGRO, strokeWidth: LW, strokeLinejoin: 'round' as const };
  if (p.tipo === 'rizos') {
    return (
      <g>
        {/* coleta alta esponjosa */}
        <path d={nube(elipsePts(500, 66, 66, 54, 11, 0.3))} {...e} />
        <path d={nube(elipsePts(500, 66, 40, 30, 7, 0.9), 0.7)} fill="none" stroke={p.luz} strokeWidth={5} />
        <path d="M470,104 Q490,96 512,104 L506,124 Q488,118 474,124 Z" fill={p.acento} stroke={NEGRO} strokeWidth={LW} strokeLinejoin="round" />
      </g>
    );
  }
  if (p.tipo === 'mono') {
    return (
      <g>
        {/* lápiz clavado en el moño */}
        <path d={capsula([392, 30], [474, 92], 6, 6)} fill={p.acento} stroke={NEGRO} strokeWidth={4} />
        <path d="M386,24 L374,14 L394,26 Z" fill={NEGRO} />
        <path d={nube(elipsePts(432, 66, 44, 38, 9, 0.2), 0.58)} {...e} />
        <path d="M410,66 Q432,44 456,62 Q440,84 420,74" fill="none" stroke={NEGRO} strokeWidth={3.5} opacity={0.6} />
        <path d="M478,92 L474,84" stroke={NEGRO} strokeWidth={3} />
      </g>
    );
  }
  return null;
};

// capa delantera del pelo (encima de la cara)
const PeloDelante: React.FC<{ k: Def }> = ({ k }) => {
  const p = k.pelo;
  const e = { fill: p.color, stroke: NEGRO, strokeWidth: LW, strokeLinejoin: 'round' as const };
  switch (p.tipo) {
    case 'picos':
      return (
        <g>
          <path d={PELO_PICOS} {...e} />
          <path d="M360,96 L420,72 L468,66 L476,84 L452,94 L414,102 L380,120 L362,124 Z" fill={p.luz} />
          <path d="M302,166 L318,140 L338,128 L330,154 L314,178 Z" fill={p.luz} />
          <path d="M494,112 L520,122 L536,146 L516,140 Z" fill={p.luz} />
          <path d="M352,112 L372,160 M394,92 L410,140 L420,196 M450,86 L466,140 M484,120 L512,170 M320,150 L340,200 M300,200 L316,236 M524,180 L520,206"
            fill="none" stroke={NEGRO} strokeWidth={3} opacity={0.55} />
          <path d="M436,180 L452,158 L466,170" fill="none" stroke={NEGRO} strokeWidth={4} />
        </g>
      );
    case 'rizos': {
      // casquete rizado con flequillo de rizos
      const pts: P[] = [
        [350, 262], [340, 220], [342, 176], [358, 136], [386, 108], [420, 94], [456, 94], [490, 106], [514, 134],
        [526, 172], [524, 216], [514, 258], [500, 228], [498, 196], [478, 178], [454, 172], [430, 180], [404, 176], [382, 190], [368, 222],
      ];
      return (
        <g>
          <path d={nube(pts, 0.6)} {...e} />
          <path d="M380,128 Q400,112 424,110 M446,108 Q470,110 488,124 M356,170 Q366,150 380,144" fill="none" stroke={p.luz} strokeWidth={6} strokeLinecap="round" />
          {[[400, 140], [458, 136], [370, 200], [506, 186], [430, 150]].map(([x, y], i) => (
            <path key={i} d={`M${x - 8},${y} a8,8 0 1 1 8,8`} fill="none" stroke={NEGRO} strokeWidth={3} opacity={0.5} />
          ))}
        </g>
      );
    }
    case 'rapado':
      return (
        <g>
          <path d="M354,236 L352,160 Q356,112 384,96 L480,96 Q508,112 512,160 L510,236 L500,238 L496,186 Q484,172 470,172 L432,178 L394,172 Q376,174 368,188 L364,238 Z" {...e} />
          {/* degradado lateral */}
          <path d="M356,200 L364,200 L364,236 L356,236 Z M500,200 L508,200 L508,236 L500,236 Z" fill={p.luz} />
          <path d="M384,104 L478,104 L470,120 L392,122 Z" fill={p.luz} />
          <path d="M372,140 L380,128 M402,132 L408,120 M434,130 L438,118 M464,132 L468,120 M490,140 L494,128" stroke={p.luz} strokeWidth={3} strokeLinecap="round" />
        </g>
      );
    case 'mono':
      return (
        <g>
          <path d="M352,262 L346,180 Q352,118 392,98 Q432,84 474,98 Q512,118 518,180 L512,252 L502,240 L498,198 Q470,154 420,140 Q390,150 374,182 L366,262 Z" {...e} />
          <path d="M392,104 Q440,92 476,104 L470,118 Q430,110 398,120 Z" fill={p.luz} />
          <path d="M412,98 Q404,120 396,146 M440,96 Q470,120 496,170 M372,130 Q362,170 360,220" fill="none" stroke={NEGRO} strokeWidth={3} opacity={0.5} strokeLinecap="round" />
        </g>
      );
    case 'gorro': {
      return (
        <g strokeLinejoin="round">
          {/* mechones que asoman */}
          <path d="M352,250 L340,232 L356,226 L346,206 L362,206 L360,190 L376,200 Z" fill={p.color} stroke={NEGRO} strokeWidth={LW} />
          <path d="M512,250 L524,232 L508,226 L520,208 L504,206 L506,190 L490,200 Z" fill={p.color} stroke={NEGRO} strokeWidth={LW} />
          <path d="M388,196 L400,226 L414,200 L428,230 L440,200 L456,224 L466,196 Z" fill={p.color} stroke={NEGRO} strokeWidth={LW} />
          {/* gorro */}
          <path d={nube(elipsePts(432, 50, 26, 24, 8, 0.2), 0.6)} fill={p.acento2} stroke={NEGRO} strokeWidth={LW} />
          <path d="M346,176 Q346,72 432,68 Q518,72 518,176 Z" fill={p.acento} stroke={NEGRO} strokeWidth={LW} />
          <path d="M376,96 Q420,80 460,86 L456,100 Q420,96 386,110 Z" fill="#ffffff" opacity={0.25} />
          <path d="M338,170 L526,170 L526,206 Q432,214 338,206 Z" fill={p.acento} stroke={NEGRO} strokeWidth={LW} />
          <path d="M338,190 Q432,198 526,190 L526,206 Q432,214 338,206 Z" fill={NEGRO} opacity={0.18} />
          {Array.from({ length: 11 }, (_, i) => 352 + i * 16).map((x) => (
            <path key={x} d={`M${x},176 L${x},204`} stroke={NEGRO} strokeWidth={2.5} opacity={0.35} />
          ))}
        </g>
      );
    }
  }
  return null;
};

const Ojos: React.FC<{ k: Def; pose: Pose }> = ({ k, pose }) => {
  const { ojo, mirada } = pose;
  const abierto = ojo > 0.25;
  const cerrado = (cx: number, cy: number, w: number) => (
    <path d={`M${cx - w},${cy + 2} Q${cx},${cy + 12} ${cx + w},${cy + 2}`} fill="none" stroke={NEGRO} strokeWidth={5} strokeLinecap="round" />
  );
  if (k.ojos === 'gafas') {
    return (
      <g>
        {[{ cx: 394, cy: 240, rx: 32, ry: 41, px: 411 }, { cx: 467, cy: 237, rx: 33, ry: 43, px: 452 }].map((g, i) => (
          <g key={i}>
            <ellipse cx={g.cx} cy={g.cy} rx={g.rx} ry={g.ry} fill="#ffffff" stroke={NEGRO} strokeWidth={LW} />
            <path d={`M${g.cx + g.rx * 0.2},${g.cy + g.ry * 0.85} Q${g.cx + g.rx * 0.85},${g.cy + g.ry * 0.6} ${g.cx + g.rx * 0.9},${g.cy}`}
              fill="none" stroke="#e6eaf2" strokeWidth={6} strokeLinecap="round" />
            {abierto ? (
              <g>
                <ellipse cx={g.px + mirada * 12} cy={g.cy + 1} rx={5} ry={10.5 * ojo} fill={NEGRO} />
                <circle cx={g.px + 1.5 + mirada * 12} cy={g.cy - 4 * ojo} r={1.8} fill="#ffffff" />
              </g>
            ) : cerrado(g.cx, g.cy, 18)}
          </g>
        ))}
        <path d="M426,232 Q430,228 434,232" fill="none" stroke={NEGRO} strokeWidth={5} />
        <path d="M362,238 L356,236 M500,232 L506,230" stroke={NEGRO} strokeWidth={5} />
      </g>
    );
  }
  // ojos normales (opcionalmente con gafas rectangulares encima)
  const ojos = [{ cx: 398, cy: 244, s: -1 }, { cx: 466, cy: 242, s: 1 }];
  const rx = k.ojos === 'gafasRect' ? 17 : 21;
  const ry = k.ojos === 'gafasRect' ? 21 : 27;
  return (
    <g>
      {ojos.map((o, i) => (
        <g key={i}>
          {abierto ? (
            <g>
              <ellipse cx={o.cx} cy={o.cy} rx={rx} ry={ry * Math.max(0.3, ojo)} fill="#ffffff" stroke={NEGRO} strokeWidth={LW - 1} />
              <ellipse cx={o.cx + 3 + mirada * 7} cy={o.cy + 2} rx={rx * 0.42} ry={ry * 0.46 * ojo} fill={NEGRO} />
              <circle cx={o.cx + 6 + mirada * 7} cy={o.cy - 4} r={2.6} fill="#ffffff" />
              {k.pestanas && (
                <path d={o.s < 0
                  ? `M${o.cx - rx + 2},${o.cy - ry * 0.55} L${o.cx - rx - 10},${o.cy - ry * 0.9} M${o.cx - rx + 8},${o.cy - ry * 0.8} L${o.cx - rx - 2},${o.cy - ry * 1.15}`
                  : `M${o.cx + rx - 2},${o.cy - ry * 0.55} L${o.cx + rx + 10},${o.cy - ry * 0.9} M${o.cx + rx - 8},${o.cy - ry * 0.8} L${o.cx + rx + 2},${o.cy - ry * 1.15}`}
                  stroke={NEGRO} strokeWidth={4.5} strokeLinecap="round" />
              )}
            </g>
          ) : cerrado(o.cx, o.cy, rx)}
        </g>
      ))}
      {k.ojos === 'gafasRect' && (
        <g fill="none" stroke={k.montura} strokeWidth={6}>
          <rect x={366} y={220} width={64} height={50} rx={14} fill="#ffffff" fillOpacity={0.12} />
          <rect x={434} y={218} width={64} height={50} rx={14} fill="#ffffff" fillOpacity={0.12} />
          <path d="M428,236 Q432,230 436,236 M366,236 L354,232 M498,234 L510,230" strokeLinecap="round" />
          <path d="M374,228 L386,224 M442,226 L454,222" stroke="#ffffff" strokeWidth={4} strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};

const Cabeza: React.FC<{ k: Def; pose: Pose }> = ({ k, pose }) => {
  const [piel, pielS, pielR] = k.piel;
  const h = 4 + pose.boca * 22;
  const cara = CARAS[k.cara];
  const chinY = k.cara === 'redonda' || k.cara === 'adulta' ? 6 : k.cara === 'fina' ? -3 : 0;
  const ce = pose.ceja;
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <g transform={`rotate(${pose.pelo} 430 230) translate(0 ${pose.peloY})`}>
        <PeloAtras k={k} />
      </g>
      {/* oreja derecha (detrás) */}
      <path d="M500,238 Q522,234 524,262 Q524,292 498,300 Z" fill={piel} stroke={NEGRO} strokeWidth={LW} />
      <path d="M506,252 Q514,262 506,282" fill="none" stroke={pielR} strokeWidth={6} />
      {/* cara */}
      <path d={cara} fill={piel} stroke={NEGRO} strokeWidth={LW} />
      {/* oreja izquierda */}
      <path d="M362,270 Q350,260 332,264 Q312,270 316,296 Q322,316 346,318 Q360,318 366,308 Z" fill={piel} stroke={NEGRO} strokeWidth={LW} />
      <path d="M330,282 Q346,282 354,300 Q346,312 334,306" fill={pielR} opacity={0.85} />
      <path d="M326,278 Q340,276 350,290" fill="none" stroke={NEGRO} strokeWidth={4} />
      {k.extras.includes('aretes') && (
        <g>
          <circle cx={336} cy={326} r={8} fill="#f4f1ea" stroke={NEGRO} strokeWidth={4} />
          <circle cx={516} cy={304} r={6} fill="#f4f1ea" stroke={NEGRO} strokeWidth={3.5} />
        </g>
      )}
      {/* sombra del pelo en la frente */}
      <defs>
        <clipPath id={`cara-${k.id}`}><path d={cara} /></clipPath>
      </defs>
      <g clipPath={`url(#cara-${k.id})`}>
        <g transform="translate(4 13)"><PeloDelante k={{ ...k, pelo: { ...k.pelo, color: pielS, luz: pielS, acento: pielS, acento2: pielS } }} /></g>
        <path d="M356,250 Q362,290 380,316 L366,318 Q352,290 352,250 Z" fill={pielS} opacity={0.7} />
      </g>
      {/* mejillas / pecas / arrugas */}
      {k.extras.includes('pecas') && (
        <g fill={pielR}>
          {[[378, 282], [390, 290], [372, 294], [384, 300], [484, 280], [474, 290], [490, 292], [480, 300]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={3.2} />
          ))}
        </g>
      )}
      {k.extras.includes('arrugas') && (
        <path d="M406,292 Q402,304 410,314 M474,286 Q480,298 474,310 M356,226 L348,222 M356,236 L348,238" fill="none" stroke={pielS} strokeWidth={4} />
      )}
      {/* pelo delantero */}
      <g transform={`rotate(${pose.pelo} 430 230) translate(0 ${pose.peloY})`}>
        <PeloDelante k={k} />
      </g>
      {/* cejas */}
      <path d={`M372,${198 - ce} Q394,${186 - ce} 420,${194 - ce}`} fill="none" stroke={k.cejas.color} strokeWidth={k.cejas.grosor} />
      <path d={`M448,${194 - ce} Q470,${184 - ce} 492,${194 - ce}`} fill="none" stroke={k.cejas.color} strokeWidth={k.cejas.grosor} />
      <Ojos k={k} pose={pose} />
      {/* nariz */}
      <path d="M438,262 L444,278 L436,284" fill="none" stroke={NEGRO} strokeWidth={4} />
      {/* boca */}
      <g transform={`translate(0 ${chinY})`}>
        <path d={`M424,300 Q442,299 460,290 Q456,${300 + h} 440,${304 + h} Q428,${302 + h} 424,300 Z`} fill="#8a2a2e" stroke={NEGRO} strokeWidth={5} />
        <path d={`M428,300.5 Q442,300 456,293 L455,${296 + h * 0.18} Q442,${302 + h * 0.15} 429,${302 + h * 0.12} Z`} fill="#ffffff" />
        <ellipse cx={442} cy={300 + h * 0.85} rx={10} ry={Math.max(1.5, h * 0.25)} fill="#e2747a" />
      </g>
    </g>
  );
};

// ======================================================================
// TORSO Y ROPA DE ARRIBA
// ======================================================================
const Cuello: React.FC<{ k: Def }> = ({ k }) => (
  <g strokeLinejoin="round">
    <path d="M398,318 L396,392 L460,392 L458,318 Z" fill={k.piel[0]} stroke={NEGRO} strokeWidth={LW} />
    <path d="M398,336 Q430,346 458,330 L458,362 Q430,374 398,352 Z" fill={k.piel[1]} />
  </g>
);

// capucha (va detrás del cuello)
const Capucha: React.FC<{ k: Def }> = ({ k }) =>
  k.arriba.tipo === 'sudadera' ? (
    <path d="M334,440 Q318,370 372,342 Q430,326 488,342 Q542,370 526,440 Q500,410 430,404 Q360,410 334,440 Z"
      fill={k.arriba.c1s} stroke={NEGRO} strokeWidth={LW} strokeLinejoin="round" />
  ) : null;

const Torso: React.FC<{ k: Def }> = ({ k }) => {
  const a = k.arriba;
  const e = { stroke: NEGRO, strokeWidth: LW, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
  const cuelloRedondo = (c: string, cs: string) => (
    <g>
      <path d="M384,392 Q430,430 476,390 L470,404 Q430,424 392,404 Z" fill={k.piel[1]} />
      <path d="M376,386 Q430,452 484,384 Q470,404 430,420 Q392,406 376,386 Z" fill={c} {...e} />
      <path d="M392,410 Q432,434 470,410" fill="none" stroke={cs} strokeWidth={4} />
    </g>
  );
  const sombrasLaterales = (cs: string) => (
    <>
      <path d="M314,520 Q322,640 340,742 L336,760 Q318,660 308,560 Z" fill={cs} />
      <path d="M572,520 Q568,640 566,742 L572,760 Q578,660 578,560 Z" fill={cs} />
    </>
  );
  switch (a.tipo) {
    case 'raglan':
      return (
        <g>
          <path d={SILUETA_TORSO} fill={a.c1} {...e} />
          {sombrasLaterales(a.c1s)}
          <path d="M332,494 L395,451 Q440,446 482,447 L545,485 Q556,600 566,736 L568,858 Q470,882 362,862 L357,722 Q342,600 332,494 Z" fill={a.c2} {...e} />
          <path d="M545,485 L556,600 L566,736 L548,720 L540,600 L532,500 Z" fill={a.c2s} />
          <path d="M395,451 L482,447 L470,462 L404,466 Z" fill={a.c2s} opacity={0.8} />
          {cuelloRedondo(a.c1, a.c1s)}
        </g>
      );
    case 'camiseta':
    case 'sudadera':
      return (
        <g>
          <path d={SILUETA_TORSO} fill={a.c1} {...e} />
          {sombrasLaterales(a.c1s)}
          <path d="M540,470 L560,600 L566,740 L548,730 L536,600 Z" fill={a.c1s} opacity={0.7} />
          {a.tipo === 'sudadera' ? (
            <g>
              {/* bolsillo canguro, puño elástico y cordones */}
              <path d="M372,700 L532,700 L560,812 L344,812 Z" fill={a.c1} {...e} />
              <path d="M372,700 L344,812 L360,812 L384,712 Z M532,700 L560,812 L544,812 L520,712 Z" fill={a.c1s} />
              <path d="M320,828 Q450,862 584,830 L584,850 Q450,890 318,848 Z" fill={a.c1s} {...e} />
              {[340, 370, 400, 430, 460, 490, 520, 550].map((x) => (
                <path key={x} d={`M${x},${840 + Math.abs(x - 452) * -0.08} L${x},${858 + Math.abs(x - 452) * -0.08}`} stroke={NEGRO} strokeWidth={2.5} opacity={0.4} />
              ))}
              <path d="M376,388 Q430,440 484,386 Q470,410 430,424 Q392,410 376,388 Z" fill={a.c1s} {...e} />
              <path d="M410,418 L404,520 M452,418 L458,520" stroke="#ffffff" strokeWidth={6} strokeLinecap="round" />
              <path d="M410,418 L404,520 M452,418 L458,520" stroke={NEGRO} strokeWidth={2} strokeLinecap="round" opacity={0.3} />
              <circle cx={404} cy={524} r={6} fill="#ffffff" stroke={NEGRO} strokeWidth={3} />
              <circle cx={458} cy={524} r={6} fill="#ffffff" stroke={NEGRO} strokeWidth={3} />
            </g>
          ) : (
            <g>
              {/* estampado: rayo */}
              <path d="M462,520 L414,610 L448,610 L426,690 L490,586 L456,586 L478,520 Z" fill={a.c3} {...e} />
              {cuelloRedondo(a.c1, a.c1s)}
            </g>
          )}
        </g>
      );
    case 'chaqueta':
      return (
        <g>
          {/* camiseta interior */}
          <path d={SILUETA_TORSO} fill={a.c2} {...e} />
          <path d="M450,560 L462,594 L498,596 L470,618 L480,652 L450,632 L420,652 L430,618 L402,596 L438,594 Z" fill={a.c3} stroke={NEGRO} strokeWidth={4} strokeLinejoin="round" />
          {cuelloRedondo(a.c2!, a.c2s!)}
          {/* chaqueta abierta */}
          <path d="M376,384 Q330,404 300,430 Q308,500 308,590 Q322,670 334,740 L318,848 Q350,858 382,860 Q372,700 384,560 Q392,470 398,420 Z" fill={a.c1} {...e} />
          <path d="M482,382 Q520,400 556,430 Q572,500 578,600 Q576,670 570,740 L584,850 Q554,858 522,860 Q534,700 522,560 Q512,470 466,420 Z" fill={a.c1} {...e} />
          <path d="M314,520 Q322,640 340,742 L336,760 Q318,660 308,560 Z" fill={a.c1s} />
          <path d="M374,600 Q368,720 376,856 L384,858 Q376,720 384,600 Z M532,600 Q540,720 530,858 L522,858 Q530,720 524,600 Z" fill={a.c1s} />
          {/* solapas y cremallera */}
          <path d="M376,384 L398,420 L378,470 L360,410 Z" fill={a.c1s} {...e} />
          <path d="M482,382 L466,420 L488,470 L506,410 Z" fill={a.c1s} {...e} />
          <path d="M378,480 L374,840 M522,480 L528,840" stroke={NEGRO} strokeWidth={3} strokeDasharray="10 7" opacity={0.5} />
          <path d="M318,830 Q350,842 382,846 L382,860 Q350,858 318,848 Z M584,832 Q554,842 522,846 L522,860 Q554,858 584,850 Z" fill={a.c1s} {...e} />
        </g>
      );
    case 'bata':
      return (
        <g>
          {/* jersey */}
          <path d={SILUETA_TORSO} fill={a.c2} {...e} />
          <path d="M400,420 L430,470 L462,420" fill="none" stroke={a.c2s} strokeWidth={8} />
          {/* bata blanca abierta, larga */}
          <path d="M376,384 Q330,404 300,430 Q308,500 308,590 Q312,700 300,850 L288,1012 L414,1014 Q404,820 404,640 Q404,520 400,430 Z" fill={a.c1} {...e} />
          <path d="M482,382 Q520,400 556,430 Q574,500 578,600 Q584,720 596,850 L610,1012 L478,1014 Q488,820 486,640 Q484,520 462,430 Z" fill={a.c1} {...e} />
          <path d="M312,560 Q310,760 296,1004 L320,1004 Q326,760 328,560 Z M572,560 Q580,760 600,1004 L580,1004 Q566,760 560,560 Z" fill={a.c1s} />
          {/* solapas */}
          <path d="M376,384 L402,432 L384,520 L352,420 Z" fill={a.c1s} {...e} />
          <path d="M482,382 L460,432 L478,520 L510,420 Z" fill={a.c1s} {...e} />
          {/* bolsillo con bolígrafos */}
          <path d={capsula([340, 552], [340, 530], 4, 4)} fill="#2f6fd6" stroke={NEGRO} strokeWidth={3} />
          <path d={capsula([356, 552], [358, 526], 4, 4)} fill="#e74c3c" stroke={NEGRO} strokeWidth={3} />
          <path d="M326,550 L380,550 L378,600 Q352,606 328,600 Z" fill={a.c1} {...e} />
          <path d="M318,880 L382,880 L384,950 Q350,956 316,950 Z" fill={a.c1} {...e} />
          <path d="M498,880 L566,880 L570,950 Q534,956 500,950 Z" fill={a.c1} {...e} />
          {[640, 760].map((y) => <circle key={y} cx={404} cy={y} r={6} fill={a.c1s} stroke={NEGRO} strokeWidth={3} />)}
        </g>
      );
    case 'peto':
      return (
        <g>
          <defs>
            <pattern id={`rayas-${k.id}`} width="40" height="36" patternUnits="userSpaceOnUse">
              <rect width="40" height="36" fill={a.c2} />
              <rect y="18" width="40" height="18" fill={a.c3} />
            </pattern>
          </defs>
          <path d={SILUETA_TORSO} fill={`url(#rayas-${k.id})`} {...e} />
          {sombrasLaterales('rgba(0,0,0,.18)')}
          {cuelloRedondo(a.c2!, a.c2s!)}
          {/* peto vaquero */}
          <path d="M364,620 L540,620 L548,760 L572,860 Q450,890 330,860 L356,760 Z" fill={a.c1} {...e} />
          <path d="M396,650 L506,650 L502,720 L400,720 Z" fill="none" stroke={NEGRO} strokeWidth={3} strokeDasharray="8 6" opacity={0.6} />
          <path d="M370,624 L342,436 L372,430 L398,622 Z" fill={a.c1} {...e} />
          <path d="M534,624 L560,436 L530,430 L506,622 Z" fill={a.c1} {...e} />
          <circle cx={380} cy={640} r={10} fill="#ffd23f" stroke={NEGRO} strokeWidth={4} />
          <circle cx={524} cy={640} r={10} fill="#ffd23f" stroke={NEGRO} strokeWidth={4} />
          <path d="M548,760 L572,860 L550,860 L530,770 Z" fill={a.c1s} />
        </g>
      );
  }
};

// auriculares alrededor del cuello
const Auriculares: React.FC<{ k: Def }> = ({ k }) =>
  k.extras.includes('auriculares') ? (
    <g strokeLinejoin="round">
      <path d="M372,392 Q378,450 430,456 Q482,450 488,392" fill="none" stroke={NEGRO} strokeWidth={22} strokeLinecap="round" />
      <path d="M372,392 Q378,450 430,456 Q482,450 488,392" fill="none" stroke="#3a3a3a" strokeWidth={10} strokeLinecap="round" />
      <ellipse cx={370} cy={418} rx={24} ry={30} fill="#ff8a1f" stroke={NEGRO} strokeWidth={LW} />
      <ellipse cx={490} cy={418} rx={24} ry={30} fill="#ff8a1f" stroke={NEGRO} strokeWidth={LW} />
      <ellipse cx={366} cy={412} rx={9} ry={14} fill="#ffb366" />
      <ellipse cx={486} cy={412} rx={9} ry={14} fill="#ffb366" />
    </g>
  ) : null;

// ======================================================================
// BRAZOS (silueta continua: contorno de todas las piezas, luego relleno)
// ======================================================================
type Capa = 'borde' | 'relleno' | 'detalle';
const PUNO = 'M294,802 Q298,770 320,752 Q340,736 360,734 Q380,736 388,750 Q392,762 384,768 Q394,778 390,792 Q396,806 386,816 Q382,832 362,834 Q344,834 328,824 Q310,818 294,808 Z';

const BrazoK: React.FC<{ k: Def; lado: 'izq' | 'der'; b: Brazo }> = ({ k, lado, b }) => {
  const R = REPOSO[lado];
  const r0 = ANG[lado];
  const d1 = b.a1 - r0.a1;
  const d2 = b.a2 - r0.a2 - d1;
  const s = lado === 'izq' ? 1 : -1;
  const [piel, pielS] = k.piel;
  const a = k.arriba;
  const larga = a.manga === 'larga';
  const mangaColor = a.tipo === 'peto' ? `url(#rayas-${k.id})` : a.tipo === 'chaqueta' || a.tipo === 'bata' || a.tipo === 'sudadera' || a.tipo === 'camiseta' ? a.c1 : a.c1;
  const mangaSombra = a.c1s;
  const hombro: P = [lerp(R.hombro[0], R.codo[0], 0.2), lerp(R.hombro[1], R.codo[1], 0.2)];
  const puno: P = [lerp(R.codo[0], R.muneca[0], 0.8), lerp(R.codo[1], R.muneca[1], 0.8)];
  const ext = larga ? 4 : 0; // las mangas largas son algo más holgadas
  const est = (capa: Capa, color: string) =>
    capa === 'borde' ? { fill: NEGRO, stroke: NEGRO, strokeWidth: LW * 2, strokeLinejoin: 'round' as const } : { fill: color };

  const mano = (capa: Capa) => {
    if (b.abierta) {
      const dedos: Array<[number, number, number]> = [[-20, 62, 9], [-6, 70, 9.5], [8, 68, 9.5], [21, 58, 8.5]];
      const pulgar: [P, P] = [[14, -22 * s], [34, -48 * s]];
      return (
        <g transform={`translate(${R.muneca[0]} ${R.muneca[1]}) rotate(${r0.a2})`}>
          {capa === 'detalle' ? (
            <g strokeLinecap="round">
              {dedos.slice(0, 3).map(([y, x], i) => (
                <path key={i} d={`M44,${y + 7} L${x - 12},${(y + 7) * 1.12}`} stroke={pielS} strokeWidth={3} />
              ))}
            </g>
          ) : (
            <g>
              {dedos.map(([y, x, r], i) => <path key={i} d={capsula([28, y * 0.9], [x, y * 1.15], r, r - 1)} {...est(capa, piel)} />)}
              <path d={capsula(pulgar[0], pulgar[1], 10, 8)} {...est(capa, piel)} />
              <ellipse cx={22} cy={0} rx={28} ry={30} {...est(capa, piel)} />
            </g>
          )}
        </g>
      );
    }
    const t = lado === 'der' ? 'translate(907 -4) scale(-1 1)' : undefined;
    return (
      <g transform={t}>
        {capa !== 'detalle' ? <path d={PUNO} {...est(capa, piel)} /> : (
          <g strokeLinejoin="round" strokeLinecap="round">
            <path d="M300,804 Q318,814 336,822 Q352,830 366,832 Q346,834 326,824 Q308,816 296,808 Z" fill={pielS} />
            <path d="M338,752 Q358,744 380,758 L372,764 Q356,756 342,760 Z" fill={NEGRO} />
            <path d="M388,772 Q370,774 354,784" fill="none" stroke={NEGRO} strokeWidth={4.5} />
            <path d="M391,794 Q372,798 356,806" fill="none" stroke={NEGRO} strokeWidth={4.5} />
            <path d="M386,815 Q370,818 354,822" fill="none" stroke={NEGRO} strokeWidth={4} />
          </g>
        )}
      </g>
    );
  };

  const capa = (c: Capa) => (
    <g transform={`rotate(${d1} ${PIVOTE[lado][0]} ${PIVOTE[lado][1]})`}>
      <g transform={`rotate(${d2} ${R.codo[0]} ${R.codo[1]})`}>
        {c !== 'detalle' && <path d={capsula(R.codo, R.muneca, 25, 21)} {...est(c, piel)} />}
        {mano(c)}
        {larga && c !== 'detalle' && <path d={capsula(R.codo, puno, 25 + ext, 24 + ext)} {...est(c, mangaColor)} />}
        {larga && c === 'detalle' && (
          <g>
            <path d={capsula(lerp2(R.codo, puno, 0.86), puno, 24 + ext, 24 + ext)} fill={mangaSombra} />
            <path d={perp(R.codo, puno, 26 + ext, 0.86)} stroke={NEGRO} strokeWidth={4} strokeLinecap="round" />
          </g>
        )}
      </g>
      {c !== 'detalle' && <path d={capsula(hombro, R.codo, 27 + ext, 25 + ext)} {...est(c, larga ? mangaColor : piel)} />}
    </g>
  );

  return (
    <g>
      {capa('borde')}
      {capa('relleno')}
      {capa('detalle')}
      {/* hombro / manga corta (gira desde la costura del hombro) */}
      <g transform={`rotate(${d1} ${PIVOTE[lado][0]} ${PIVOTE[lado][1]})`} strokeLinejoin="round">
        {lado === 'izq' ? (
          <g>
            <path d="M318,430 Q282,446 256,458 Q214,520 162,592 Q210,622 262,650 L298,598 Q318,560 326,520 Z" fill={mangaColor} stroke={NEGRO} strokeWidth={LW} />
            <path d="M296,470 Q286,560 262,646 L300,600 Q318,560 324,520 Z" fill={mangaSombra} opacity={0.8} />
            {!larga && <path d="M171,579 Q220,604 268,636" fill="none" stroke={mangaSombra} strokeWidth={4} strokeLinecap="round" />}
            <path d="M300,486 L284,522 M226,560 L244,586" fill="none" stroke={NEGRO} strokeWidth={3} strokeLinecap="round" opacity={0.35} />
          </g>
        ) : (
          <g>
            <path d="M546,422 Q580,430 600,438 Q646,510 690,582 Q650,622 602,652 L574,606 Q560,560 556,516 Z" fill={mangaColor} stroke={NEGRO} strokeWidth={LW} />
            <path d="M576,470 Q590,560 604,648 L574,606 Q562,560 558,516 Z" fill={mangaSombra} opacity={0.8} />
            {!larga && <path d="M682,570 Q640,606 598,640" fill="none" stroke={mangaSombra} strokeWidth={4} strokeLinecap="round" />}
            <path d="M570,486 L584,522 M640,562 L620,588" fill="none" stroke={NEGRO} strokeWidth={3} strokeLinecap="round" opacity={0.35} />
          </g>
        )}
      </g>
    </g>
  );
};
const lerp2 = (a: P, b: P, t: number): P => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
// segmento perpendicular al hueso en la fracción t (para el borde del puño de la manga)
const perp = (a: P, b: P, r: number, t: number) => {
  const p = lerp2(a, b, t);
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const nx = -(b[1] - a[1]) / L;
  const ny = (b[0] - a[0]) / L;
  return `M${p[0] + nx * r},${p[1] + ny * r} L${p[0] - nx * r},${p[1] - ny * r}`;
};

// ======================================================================
// PIERNAS
// ======================================================================
const Zapatos: React.FC<{ k: Def; visible: 'poco' | 'todo' }> = ({ k, visible }) => {
  const z = k.zapatos;
  const e = { stroke: NEGRO, strokeWidth: LW, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
  if (visible === 'poco') {
    return (
      <g>
        <path d="M252,1536 Q246,1566 266,1574 L354,1577 Q370,1568 360,1538 Z" fill={z.c} {...e} />
        <path d="M258,1560 L360,1562 L356,1577 L264,1576 Z" fill={z.suela} />
        <path d="M496,1526 Q486,1562 508,1574 L680,1577 Q700,1566 690,1546 Q650,1530 610,1518 Z" fill={z.c} {...e} />
        <path d="M626,1532 Q664,1540 692,1550 L688,1577 L646,1577 Q638,1556 626,1532 Z" fill={z.cs} />
        <path d="M500,1562 L688,1566 L686,1577 L506,1576 Z" fill={z.suela} />
        <path d="M540,1528 L568,1550 M562,1524 L592,1546" stroke={NEGRO} strokeWidth={3.5} />
      </g>
    );
  }
  if (z.tipo === 'botas') {
    return (
      <g>
        <path d="M300,1440 L420,1440 L424,1540 Q430,1560 424,1577 L262,1577 Q256,1548 296,1530 Z" fill={z.c} {...e} />
        <path d="M466,1440 L586,1440 L590,1530 Q630,1548 624,1577 L462,1577 Q456,1560 462,1540 Z" fill={z.c} {...e} />
        <path d="M262,1562 L426,1562 L424,1577 L262,1577 Z M462,1562 L626,1562 L624,1577 L462,1577 Z" fill={z.suela} />
        <path d="M304,1450 L320,1520 M582,1450 L568,1520" stroke={z.cs} strokeWidth={10} strokeLinecap="round" />
        <path d="M300,1470 L420,1470 M466,1470 L586,1470" stroke={NEGRO} strokeWidth={3} opacity={0.4} />
      </g>
    );
  }
  return (
    <g>
      <path d="M422,1506 L306,1506 Q264,1516 256,1552 L256,1577 L428,1577 Q434,1540 422,1506 Z" fill={z.c} {...e} />
      <path d="M464,1506 L580,1506 Q622,1516 630,1552 L630,1577 L458,1577 Q452,1540 464,1506 Z" fill={z.c} {...e} />
      {/* puntera y suela */}
      <path d="M256,1552 Q262,1530 296,1524 L304,1550 Z M630,1552 Q624,1530 590,1524 L582,1550 Z" fill={z.cs} />
      <path d="M254,1558 L430,1558 L428,1577 L256,1577 Z M456,1558 L632,1558 L630,1577 L458,1577 Z" fill={z.suela} stroke={NEGRO} strokeWidth={4} strokeLinejoin="round" />
      <path d="M340,1512 L360,1530 M362,1510 L382,1528 M384,1510 L402,1526 M546,1512 L526,1530 M524,1510 L504,1528 M502,1510 L484,1526" stroke={NEGRO} strokeWidth={3.5} strokeLinecap="round" />
      <path d="M396,1540 L420,1540 M466,1540 L490,1540" stroke={z.cs} strokeWidth={6} strokeLinecap="round" />
    </g>
  );
};

const PANT_CARGO = 'M317,845 Q450,890 583,845 Q590,930 592,1003 Q600,1090 608,1170 Q616,1280 620,1380 Q632,1420 645,1460 L635,1480 Q626,1508 615,1530 Q560,1560 500,1570 L460,1545 Q452,1520 450,1500 L435,1480 Q452,1430 465,1380 Q458,1350 450,1320 Q452,1150 458,966 Q450,1040 442,1112 Q430,1220 412,1320 Q408,1350 405,1380 Q402,1440 400,1500 L415,1530 Q412,1545 405,1555 L350,1545 Q312,1556 275,1560 Q244,1556 230,1545 Q222,1528 217,1510 L230,1488 L215,1475 Q228,1430 245,1380 Q260,1310 275,1237 Q290,1120 300,1020 Q306,930 317,845 Z';

const Piernas: React.FC<{ k: Def }> = ({ k }) => {
  const b = k.abajo;
  const e = { stroke: NEGRO, strokeWidth: LW, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
  if (b.tipo === 'cargo') {
    return (
      <g strokeLinejoin="round" strokeLinecap="round">
        <Zapatos k={k} visible="poco" />
        <path d={PANT_CARGO} fill={b.c} {...e} />
        <path d="M336,896 L392,898 L384,1010 L360,1140 L338,1290 L318,1380 L300,1452 L262,1468 L286,1380 L306,1260 L322,1110 Z" fill={b.cl} />
        <path d="M498,936 L556,950 L572,1080 L590,1220 L606,1350 L618,1440 L574,1456 L556,1330 L536,1200 L516,1070 Z" fill={b.cl} />
        <path d="M458,970 L446,1110 L428,1240 L414,1330 L404,1420 L400,1490 L386,1488 L392,1400 L404,1300 L424,1170 L442,1060 Z" fill={b.cs} />
        <path d="M222,1478 Q280,1494 330,1488 L360,1500 Q384,1494 402,1498 M440,1482 Q500,1490 560,1478 L590,1486 Q616,1482 636,1476" fill="none" stroke={NEGRO} strokeWidth={4.5} />
        <path d="M234,1520 Q300,1534 352,1528 Q380,1532 410,1526 M454,1518 Q520,1530 600,1514" fill="none" stroke={NEGRO} strokeWidth={4} />
        <path d="M326,878 Q450,918 578,878 M500,906 Q476,936 458,968" fill="none" stroke={NEGRO} strokeWidth={4} />
        <path d="M318,900 Q302,1100 254,1410 M584,900 Q598,1100 622,1410" fill="none" stroke={NEGRO} strokeWidth={3.5} strokeDasharray="22 14" opacity={0.8} />
        <path d="M266,1040 L338,1038 L340,1176 Q302,1184 268,1178 Q260,1110 266,1040 Z" fill={b.c} {...e} />
        <path d="M266,1034 L339,1033 L340,1088 L266,1090 Z" fill={b.cl} {...e} />
        <circle cx={302} cy={1062} r={5.5} fill={b.cs} stroke={NEGRO} strokeWidth={3.5} />
        <path d="M600,1046 L626,1044 Q634,1110 630,1178 L604,1180 Z" fill={b.c} {...e} />
        <path d="M600,1040 L626,1040 L630,1090 L602,1092 Z" fill={b.cl} {...e} />
      </g>
    );
  }
  if (b.tipo === 'vaquero') {
    return (
      <g strokeLinejoin="round" strokeLinecap="round">
        <Zapatos k={k} visible="todo" />
        <path d="M318,845 Q450,890 584,845 Q596,930 604,1020 Q610,1300 612,1480 L474,1480 Q470,1300 462,1100 Q458,1010 454,968 Q448,1010 442,1100 Q426,1300 418,1480 L288,1480 Q292,1300 300,1020 Q306,930 318,845 Z"
          fill={b.c} {...e} />
        <path d="M336,900 L384,904 L378,1060 L360,1260 L346,1470 L310,1470 L322,1260 L334,1060 Z" fill={b.cl} />
        <path d="M520,940 L570,950 L580,1150 L592,1470 L556,1470 L546,1160 Z" fill={b.cl} />
        <path d="M452,1000 L440,1200 L428,1470 L416,1470 L430,1200 Z" fill={b.cs} />
        {/* bajos doblados */}
        <path d="M282,1470 L422,1470 L424,1512 L280,1512 Z M470,1470 L614,1470 L616,1512 L468,1512 Z" fill={b.cl} {...e} />
        <path d="M290,1490 L416,1490 M478,1490 L606,1490" stroke={b.cs} strokeWidth={4} />
        <path d="M326,878 Q450,918 578,878 M500,906 Q476,936 458,968" fill="none" stroke={NEGRO} strokeWidth={4} />
        <path d="M334,884 Q352,904 356,946 M570,884 Q552,904 548,946" fill="none" stroke={NEGRO} strokeWidth={4} />
        <path d="M306,940 Q296,1200 294,1460 M596,940 Q606,1200 608,1460" fill="none" stroke="#f2c14e" strokeWidth={3} strokeDasharray="10 8" />
      </g>
    );
  }
  // pantalón corto + piernas a la vista + calcetines
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d={capsula([372, 1120], [362, 1500], 38, 31)} fill={k.piel[0]} {...e} />
      <path d={capsula([534, 1120], [544, 1500], 38, 31)} fill={k.piel[0]} {...e} />
      <path d="M346,1180 Q340,1300 338,1440 L352,1440 Q354,1300 360,1180 Z M558,1180 Q566,1300 568,1440 L556,1440 Q552,1300 548,1180 Z" fill={k.piel[1]} opacity={0.7} />
      {/* rodillas */}
      <path d="M352,1280 Q366,1290 382,1282 M524,1282 Q540,1290 554,1280" fill="none" stroke={k.piel[1]} strokeWidth={5} />
      {k.zapatos.calcetin && (
        <g>
          <path d="M330,1420 L394,1420 L394,1512 L330,1512 Z" fill={k.zapatos.calcetin} {...e} />
          <path d="M512,1420 L576,1420 L576,1512 L512,1512 Z" fill={k.zapatos.calcetin} {...e} />
          <path d="M332,1436 L392,1436 M332,1450 L392,1450 M514,1436 L574,1436 M514,1450 L574,1450" stroke={k.zapatos.cs} strokeWidth={6} />
        </g>
      )}
      <Zapatos k={k} visible="todo" />
      <path d="M318,845 Q450,890 584,845 Q600,1000 610,1160 Q540,1176 466,1166 L460,1030 Q456,1000 454,982 Q450,1000 446,1030 L438,1166 Q364,1176 296,1160 Q306,1000 318,845 Z"
        fill={b.c} {...e} />
      <path d="M336,900 L386,906 L376,1040 L364,1160 L318,1156 L330,1030 Z" fill={b.cl} />
      <path d="M520,930 L568,940 L584,1060 L590,1158 L552,1162 L542,1040 Z" fill={b.cl} />
      <path d="M300,1136 Q368,1150 438,1144 M466,1144 Q540,1150 606,1136" fill="none" stroke={NEGRO} strokeWidth={4} />
      <path d="M326,878 Q450,918 578,878 M500,906 Q476,936 458,968" fill="none" stroke={NEGRO} strokeWidth={4} />
      <path d="M308,960 L352,960 L350,1040 L310,1040 Z M552,960 L596,960 L600,1040 L556,1040 Z" fill={b.c} {...e} />
    </g>
  );
};

// ======================================================================
// MUÑECO COMPLETO
// ======================================================================
export const Muneco: React.FC<{ k: Def; pose: Pose; contorno?: boolean }> = ({ k, pose, contorno = true }) => {
  const anchoT = `translate(450 0) scale(${k.ancho} 1) translate(-450 0)`;
  const cab = k.cabeza;
  return (
    <g>
      <defs>
        <filter id={`contorno-${k.id}`} filterUnits="userSpaceOnUse" x={-300} y={-500} width={1500} height={2200}>
          <feMorphology in="SourceAlpha" operator="dilate" radius={3.2} result="grueso" />
          <feFlood floodColor={NEGRO} />
          <feComposite in2="grueso" operator="in" result="borde" />
          <feMerge><feMergeNode in="borde" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <g filter={contorno ? `url(#contorno-${k.id})` : undefined}>
        <g transform={anchoT}>
          <Piernas k={k} />
        </g>
        <g transform={`rotate(${pose.resp * 0.6} 450 860)`}>
          <g transform={anchoT}>
            <Capucha k={k} />
            <Cuello k={k} />
            <Torso k={k} />
            <Auriculares k={k} />
            <BrazoK k={k} lado="der" b={pose.der} />
            <BrazoK k={k} lado="izq" b={pose.izq} />
          </g>
          <g transform={`rotate(${pose.incl} 428 370) translate(0 ${pose.resp * -2}) translate(428 380) scale(${cab}) translate(-428 -380)`}>
            <Cabeza k={k} pose={pose} />
          </g>
        </g>
      </g>
    </g>
  );
};
