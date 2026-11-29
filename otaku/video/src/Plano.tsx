/** Un plano: escenario detallado + personajes + pantalla del mundo + luces + marcas de cómic + cámara. */
import React from 'react';
import { interpolate, Easing, staticFile } from 'remotion';
import { Palito, Cabeza, TINTA, hash, Expr, Accesorio, RADIO, valorEn } from './Palito';
import { ESCENARIOS, Escenario, Rect, HoraCtx, Hora } from './Escenarios';
import { TextoAjustado, FUENTE_TITULO } from './Utileria';

export type Personaje = { x?: number; pose?: any; expr?: any; mira?: number; accesorio?: Accesorio | Accesorio[]; caminar?: number; s?: number; saltar?: boolean; temblor?: boolean };
export type PantallaDatos = { titulo?: string; sub?: string; valor?: string; etiqueta?: string; apagada?: boolean; imagen?: string };
export type Imagenes = Record<string, { src: string; w: number; h: number; nombre?: string }>;
export type PlanoDatos = Personaje & {
  texto: string; escenario?: string; toma?: 'general' | 'medio' | 'cara' | 'pantalla' | 'hombro' | 'imagen';
  imagen?: string | string[]; titulo?: string; estilo?: 'panel' | 'collage' | 'tarjeta';
  pantalla?: PantallaDatos; otros?: Personaje[]; efecto?: string | string[]; transicion?: string; oscuridad?: number; hora?: Hora;
};

const ALTO = 428; // de los pies al centro de la cabeza (escala 1)
const ESCALA = 1.3;

const parpadeo = (f: number, sem: number) => {
  const base = 0.9 + 0.06 * Math.sin(f / 3.1 + sem) + 0.04 * Math.sin(f / 1.3 + sem * 2);
  return hash(Math.floor(f / 3) + sem * 100) > 0.965 ? 0.45 : base;
};

const parseNum = (v: string) => { const m = String(v).match(/[\d.,]+/); if (!m) return null; const raw = m[0]; const n = parseFloat(raw.replace(/[.,](?=\d{3}(\D|$))/g, '').replace(',', '.')); return { n, raw, pre: String(v).slice(0, m.index), post: String(v).slice((m.index ?? 0) + raw.length) }; };
const fmtNum = (x: number, raw: string) => /[.,]\d{3}(\D|$)/.test(raw) ? Math.round(x).toLocaleString('es-MX') : x.toFixed((raw.split(/[.,]/)[1] ?? '').length);

/** Lo que muestra la pantalla del escenario (monitor, TV, cartel, pantalla de cine…). */
const Pantalla: React.FC<{ r: Rect; d?: PantallaDatos; f: number; acento: string; id: string; imgs?: Imagenes }> = ({ r, d, f, acento, id, imgs }) => {
  const img = d?.imagen ? imgs?.[d.imagen] : undefined;
  const b = parpadeo(f, 7);
  const t = interpolate(f, [6, 40], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) });
  const pn = d?.valor ? parseNum(d.valor) : null;
  const valor = pn ? `${pn.pre}${fmtNum(pn.n * t, pn.raw)}${pn.post}` : d?.valor;
  const ap = !d || d.apagada;
  return <g>
    <defs>
      <radialGradient id={`${id}-g`} cx="0.5" cy="0.45" r="0.75"><stop offset="0" stopColor={ap ? '#1a2030' : '#2b3550'} /><stop offset="0.7" stopColor={ap ? '#0e121c' : '#141a2c'} /><stop offset="1" stopColor="#06080e" /></radialGradient>
      <clipPath id={`${id}-c`}><rect x={r.x} y={r.y} width={r.w} height={r.h} /></clipPath>
    </defs>
    <g clipPath={`url(#${id}-c)`} opacity={b}>
      <rect x={r.x} y={r.y} width={r.w} height={r.h} fill={`url(#${id}-g)`} />
      {!ap && <rect x={r.x} y={r.y} width={r.w} height={r.h} fill={acento} opacity={0.16} />}
      {!ap && <circle cx={r.x + r.w * 0.5} cy={r.y + r.h * 0.5} r={r.w * 0.45} fill={acento} opacity={0.12} />}
      {!ap && img && <g>
        <image href={staticFile(img.src)} x={r.x - r.w * 0.04 * (f / 300)} y={r.y - r.h * 0.04 * (f / 300)} width={r.w * (1 + 0.08 * (f / 300))} height={r.h * (1 + 0.08 * (f / 300))} preserveAspectRatio="xMidYMid slice" />
        {d?.titulo && <g><rect x={r.x} y={r.y + r.h * 0.76} width={r.w} height={r.h * 0.24} fill="#06080e" opacity={0.78} />
          <TextoAjustado x={r.x + r.w / 2} y={r.y + r.h * 0.88} ancho={r.w * 0.9} alto={r.h * 0.2} texto={d.titulo.toUpperCase()} tam={r.h * 0.16} color="#f4f6fb" /></g>}
      </g>}
      {!ap && !img && d?.titulo && !valor && <TextoAjustado x={r.x + r.w / 2} y={r.y + r.h * (d.sub ? 0.4 : 0.5)} ancho={r.w * 0.88} alto={r.h * (d.sub ? 0.58 : 0.8)} texto={d.titulo.toUpperCase()} tam={r.h * 0.3} color="#f4f6fb" />}
      {!ap && !img && valor && <TextoAjustado x={r.x + r.w / 2} y={r.y + r.h * 0.42} ancho={r.w * 0.85} texto={String(valor)} tam={r.h * 0.42} color="#fff1c4" />}
      {!ap && !img && (d?.sub || d?.etiqueta) && <TextoAjustado x={r.x + r.w / 2} y={r.y + r.h * 0.8} ancho={r.w * 0.82} texto={String(d.sub ?? d.etiqueta).toUpperCase()} tam={r.h * 0.13} color={acento} />}
      {ap && Array.from({ length: 40 }, (_, i) => <rect key={i} x={r.x + hash(i + f) * r.w} y={r.y + hash(i * 3 + f) * r.h} width={r.w * 0.1} height={2} fill="#8a93a6" opacity={0.3} />)}
      {Array.from({ length: Math.floor(r.h / 6) }, (_, i) => <rect key={'l' + i} x={r.x} y={r.y + i * 6} width={r.w} height={2} fill="#000" opacity={0.18} />)}
      <rect x={r.x} y={r.y + ((f * 9) % (r.h + 60)) - 30} width={r.w} height={24} fill="#fff" opacity={0.05} />
    </g>
  </g>;
};

type Foco = { x: number; y: number; z: number };
const limitar = (c: Foco): Foco => {
  const z = Math.max(1, c.z);
  return { z, x: Math.min(1080 - 540 / z, Math.max(540 / z, c.x)), y: Math.min(1920 - 960 / z, Math.max(960 / z, c.y)) };
};

export const Plano: React.FC<{ p: PlanoDatos; f: number; dur: number; acento: string; fps: number; idx: number; prota: Accesorio[]; pantallaBase?: PantallaDatos; sem: number; imgs?: Imagenes; tono?: number; reparto?: Accesorio[][]; horaVideo?: Hora }> =
  ({ p, f, dur, acento, fps, idx, prota, pantallaBase, sem, imgs, tono = 0, reparto, horaVideo }) => {
    const hora: Hora = p.hora ?? horaVideo ?? 'dia';
    if (p.toma === 'imagen') return <Viñeta p={p} f={f} dur={dur} acento={acento} fps={fps} idx={idx} prota={prota} imgs={imgs ?? {}} />;
    const E: Escenario = ESCENARIOS[p.escenario ?? 'cuarto'] ?? ESCENARIOS.cuarto;
    const toma = p.toma ?? 'general';
    const seg = f / fps;
    const pr = E.pantalla; const pcx = pr.x + pr.w / 2, pcy = pr.y + pr.h / 2;
    const prog = f / dur;
    // personajes
    const lista: (Personaje & { acc: Accesorio[]; id: string })[] = [
      { ...p, acc: (p.accesorio ? (Array.isArray(p.accesorio) ? p.accesorio : [p.accesorio]) : prota), id: `pr${idx}` },
      ...(p.otros ?? []).map((o, i) => ({ ...o, acc: (o.accesorio ? (Array.isArray(o.accesorio) ? o.accesorio : [o.accesorio]) : (reparto?.[i % Math.max(1, reparto.length)] ?? ['coleta']) as Accesorio[]), id: `ot${idx}-${i}` })),
    ];
    const pos = lista.map((c, i) => {
      const x0 = c.x ?? E.posiciones[i] ?? 540;
      const x = x0 + (c.caminar ?? 0) * Math.min(1, prog * 1.1);
      return { ...c, X: x, Y: E.suelo, S: (c.s ?? 1) * ESCALA, M: c.mira ?? Math.max(-0.6, Math.min(0.6, (pcx - x) / 500)) };
    });
    const a = pos[0];
    const cabeza = { x: a.X, y: a.Y - ALTO * a.S };
    // cámara
    let foco: Foco = { x: 540, y: 960, z: 1 };
    if (toma === 'medio') foco = { x: a.X, y: a.Y - 300 * a.S, z: 1.5 };
    if (toma === 'cara') foco = { x: cabeza.x, y: cabeza.y + 60, z: 2.5 };
    if (toma === 'pantalla') { const z = Math.min(2.6, (1080 * 0.94) / pr.w, (1920 * 0.42) / pr.h); foco = { x: pcx, y: pcy + 180 / z, z }; }
    if (toma === 'hombro') { const z = Math.min(2.1, (1080 * 0.8) / pr.w); foco = { x: pcx - 60 / z, y: pcy + 260 / z, z }; }
    const intro = interpolate(f, [0, 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) });
    foco = { ...foco, z: foco.z * (1 + 0.05 * prog) * (1 + 0.07 * (1 - intro)) };
    foco = limitar(foco);
    const ruido = { x: Math.sin(f / 23 + idx) * 4 + Math.sin(f / 9.7) * 1.5, y: Math.cos(f / 19 + idx) * 3 };
    const cam = `translate(${540 + ruido.x},${960 + ruido.y}) scale(${foco.z}) translate(${-foco.x},${-foco.y})`;
    const efectos = Array.isArray(p.efecto) ? p.efecto : p.efecto ? [p.efecto] : [];
    const b = parpadeo(f, sem);
    const luces = [...E.luces.map((l) => ({ ...l, fuerza: (l.fuerza ?? 0.8) * (l.parpadeo ? b : 1) })),
      ...pos.map((c) => ({ x: c.X, y: c.Y - 260 * c.S, r: 420 * c.S, color: '#ffe8c0', fuerza: 0.6 }))];
    const osc = (p.oscuridad ?? E.oscuridad) * ({ dia: 0.3, tarde: 0.55, noche: 1 } as const)[hora];
    const brillo = ({ dia: 1.16, tarde: 1.06, noche: 1 } as const)[hora];
    const seed = Math.floor(f / 4) + idx * 13;
    const id = `pl${idx}`;
    const pant = p.pantalla ?? pantallaBase;

    return (
      <svg width={1080} height={1920} style={{ position: 'absolute' }}>
        <defs>
          <filter id={`${id}-tinta`} x={0} y={0} width={1080} height={1920} filterUnits="userSpaceOnUse">
            <feTurbulence type="fractalNoise" baseFrequency="0.032" numOctaves={2} seed={seed} result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale={3.5} xChannelSelector="R" yChannelSelector="G" />
          </filter>
          <filter id={`${id}-tono`}><feColorMatrix type="hueRotate" values={String(tono)} /><feComponentTransfer><feFuncR type="linear" slope={brillo} intercept={0.02} /><feFuncG type="linear" slope={brillo} intercept={0.02} /><feFuncB type="linear" slope={brillo} intercept={0.02} /></feComponentTransfer></filter>
          {luces.map((l, i) => <radialGradient key={i} id={`${id}-m${i}`}><stop offset="0" stopColor="#000" stopOpacity={Math.min(1, l.fuerza ?? 0.8)} /><stop offset="1" stopColor="#000" stopOpacity={0} /></radialGradient>)}
          {luces.map((l, i) => <radialGradient key={'g' + i} id={`${id}-l${i}`}><stop offset="0" stopColor={l.color ?? '#ffd690'} stopOpacity={0.32 * (l.fuerza ?? 0.8)} /><stop offset="1" stopColor={l.color ?? '#ffd690'} stopOpacity={0} /></radialGradient>)}
          <mask id={`${id}-osc`} maskUnits="userSpaceOnUse" x={0} y={0} width={1080} height={1920}>
            <rect width={1080} height={1920} fill="#fff" />
            {luces.map((l, i) => <circle key={i} cx={l.x} cy={l.y} r={l.r} fill={`url(#${id}-m${i})`} />)}
          </mask>
        </defs>
        <g transform={cam}>
          <g filter={`url(#${id}-tinta)`}>
            <HoraCtx.Provider value={hora}><g filter={`url(#${id}-tono)`}><E.Fondo f={f} acento={acento} /></g></HoraCtx.Provider>
            <Pantalla r={pr} d={pant} f={f} acento={acento} id={`${id}-pt`} imgs={imgs} />
            {pos.filter((c, i) => !(toma === 'hombro' && i === 0)).sort((u, v) => u.S - v.S).map((c, i) => (
              <Palito key={c.id} id={c.id} x={c.X} y={c.Y} s={c.S} f={f + i * 11} pose={c.pose ?? 'neutral'} expr={c.expr ?? 'neutral'} mira={c.M}
                luz={Math.sign(pcx - c.X) || 1} accesorio={c.acc} semilla={i * 5 + idx} caminar={!!c.caminar} saltar={c.saltar} temblor={c.temblor} />
            ))}
            {E.Frente && <HoraCtx.Provider value={hora}><g filter={`url(#${id}-tono)`}><E.Frente f={f} acento={acento} /></g></HoraCtx.Provider>}
          </g>
          <rect width={1080} height={1920} fill="#02040b" opacity={osc} mask={`url(#${id}-osc)`} />
          <g style={{ mixBlendMode: 'screen' }}>
            {luces.map((l, i) => <circle key={i} cx={l.x} cy={l.y} r={l.r * 0.8} fill={`url(#${id}-l${i})`} />)}
            {Array.from({ length: 34 }, (_, i) => {
              const l = luces[i % Math.max(1, E.luces.length)];
              const ang = hash(i * 7 + sem) * Math.PI * 2, rr = Math.sqrt(hash(i * 3 + sem)) * l.r * 0.7;
              const x = l.x + Math.cos(ang) * rr + Math.sin(f / 40 + i) * 22, y = l.y + Math.sin(ang) * rr - ((f * (0.4 + hash(i) * 0.6)) % 120) + 60;
              return <circle key={'d' + i} cx={x} cy={y} r={1.4 + hash(i * 11) * 2.2} fill="#fff4d6" opacity={0.25 + 0.45 * Math.abs(Math.sin(f / 15 + i))} />;
            })}
          </g>
          {/* marcas de cómic sin texto */}
          {efectos.includes('alerta') && toma !== 'hombro' && <g transform={`translate(${cabeza.x + 95 * a.S},${cabeza.y - 70 * a.S}) scale(${a.S * interpolate(f, [0, 6], [0.3, 1], { extrapolateRight: 'clamp' })})`} stroke={TINTA} strokeWidth={7} strokeLinecap="round">
            <path d="M0,0 L10,-46" /><circle cx={-3} cy={14} r={4} fill={TINTA} /><path d="M22,6 L52,-28" /><path d="M28,26 L64,14" /></g>}
          {efectos.includes('ondas') && <g stroke="#e9ecf1" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.85}>{[0, 1, 2].map((i) => { const k = ((f / 10 + i / 3) % 1); return <path key={i} d={`M${pcx + pr.w * 0.55 + k * 60},${pcy - 60 - k * 40} q${40 + k * 30},${60 + k * 40} 0,${120 + k * 80}`} opacity={1 - k} />; })}</g>}
          {efectos.includes('sudor') && <path transform={`translate(${cabeza.x - 100 * a.S},${cabeza.y - 40 * a.S + (f % 30)}) scale(${a.S * 1.4})`} d="M0,-15 C9,0 11,7 0,11 C-11,7 -9,0 0,-15Z" fill="#bfe6ff" stroke={TINTA} strokeWidth={3} />}
          {efectos.includes('corazones') && Array.from({ length: 6 }, (_, i) => { const k = ((f / 50 + hash(i)) % 1); return <path key={i} transform={`translate(${cabeza.x + (hash(i * 3) - 0.5) * 300},${cabeza.y - k * 260}) scale(${1.6 * a.S})`} d="M0,10 C-18,-4 -10,-16 0,-7 C10,-16 18,-4 0,10Z" fill="#d9467a" stroke={TINTA} strokeWidth={2.5} opacity={1 - k} />; })}
          {efectos.includes('confeti') && Array.from({ length: 36 }, (_, i) => { const k = ((f / 70 + hash(i)) % 1); const x = hash(i * 9) * 1080 + Math.sin(f / 10 + i) * 30, y = 200 + k * 1500; return <rect key={i} x={x} y={y} width={14} height={26} rx={3} transform={`rotate(${f * 6 + i * 40} ${x} ${y})`} fill={[acento, '#ffd690', '#7fd0ff', '#f4f6fb'][i % 4]} stroke={TINTA} strokeWidth={2} />; })}
          {efectos.includes('brillos') && Array.from({ length: 10 }, (_, i) => { const k = ((f / 35 + hash(i)) % 1); const x = cabeza.x + (hash(i * 5) - 0.5) * 520, y = cabeza.y + (hash(i * 7) - 0.5) * 420; const r = 18 * Math.sin(k * Math.PI);
            return <path key={i} d={`M${x},${y - r} L${x + r * 0.25},${y - r * 0.25} L${x + r},${y} L${x + r * 0.25},${y + r * 0.25} L${x},${y + r} L${x - r * 0.25},${y + r * 0.25} L${x - r},${y} L${x - r * 0.25},${y - r * 0.25}Z`} fill="#fff1c4" />; })}
        </g>
        {/* líneas de impacto radiales oscuras (en pantalla) */}
        {efectos.includes('impacto') && <g opacity={interpolate(f, [0, 4, 18], [0, 0.85, 0.5], { extrapolateRight: 'clamp' })}>{Array.from({ length: 56 }, (_, i) => { const ang = (i / 56) * Math.PI * 2 + hash(i) * 0.08; const r0 = 520 + hash(i + Math.floor(f / 2)) * 200; const w = 3 + hash(i * 3) * 10;
          return <path key={i} d={`M${540 + Math.cos(ang) * r0},${1000 + Math.sin(ang) * r0 * 1.4} L${540 + Math.cos(ang) * 1500},${1000 + Math.sin(ang) * 2100}`} stroke="#000" strokeWidth={w} />; })}</g>}
        {toma === 'hombro' && <g transform={`translate(${120 - prog * 24},${1700})`}>
          <path d="M150,400 L170,120" stroke={TINTA} strokeWidth={40} strokeLinecap="round" />
          {efectos.includes('alerta') && <g transform={`translate(240,-560) scale(${2 * interpolate(f, [0, 6], [0.3, 1], { extrapolateRight: 'clamp' })})`} stroke={TINTA} strokeWidth={7} strokeLinecap="round"><path d="M0,0 L10,-46" /><circle cx={-3} cy={14} r={4} fill={TINTA} /><path d="M22,6 L52,-28" /><path d="M28,26 L64,14" /></g>}
          <Cabeza id={`${id}-h`} cx={0} cy={-120} r={RADIO * 4.4} e={valorEn(p.expr ?? 'neutral', seg) as Expr} mira={0.95} luz={1} f={f} parpadeo={((f + idx * 37) % 113) < 4} acc={lista[0].acc} />
        </g>}
      </svg>
    );
  };

/** Plano "imagen": viñeta de cómic con la imagen de referencia (portada, banner, personajes) y el palito reaccionando. */
const Viñeta: React.FC<{ p: PlanoDatos; f: number; dur: number; acento: string; fps: number; idx: number; prota: Accesorio[]; imgs: Imagenes }> = ({ p, f, dur, acento, fps, idx, prota, imgs }) => {
  const ids = (Array.isArray(p.imagen) ? p.imagen : [p.imagen ?? '']).filter((k) => imgs[k]);
  const estilo = p.estilo ?? (ids.length > 1 ? 'collage' : (idx % 2 ? 'tarjeta' : 'panel'));
  const prog = f / dur;
  const ent = (k: number) => interpolate(f, [k * 5, k * 5 + 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.back(1.4)) });
  const id = `vi${idx}`;
  const cuadro = (k: string, x: number, y: number, w: number, h: number, rot: number, n: number) => {
    const im = imgs[k]; const e = ent(n); const z = 1 + 0.07 * prog;
    return <g key={k + n} transform={`translate(${x},${y}) rotate(${rot * e}) scale(${0.6 + 0.4 * e})`} opacity={e}>
      <defs><clipPath id={`${id}-c${n}`}><rect x={-w / 2} y={-h / 2} width={w} height={h} /></clipPath></defs>
      <rect x={-w / 2 + 16} y={-h / 2 + 20} width={w} height={h} fill="#000" opacity={0.55} />
      <rect x={-w / 2 - 14} y={-h / 2 - 14} width={w + 28} height={h + 28} fill="#f4f1e8" stroke={TINTA} strokeWidth={8} />
      <g clipPath={`url(#${id}-c${n})`}><image href={staticFile(im.src)} x={(-w / 2) * z} y={(-h / 2) * z - h * 0.03 * prog} width={w * z} height={h * z} preserveAspectRatio="xMidYMid slice" /></g>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="none" stroke={TINTA} strokeWidth={6} />
    </g>;
  };
  const a0 = ids[0] ? imgs[ids[0]] : null;
  const vertical = a0 ? a0.h >= a0.w : true;
  let cuadros: React.ReactNode[] = [];
  if (estilo === 'collage') {
    const pos = [[300, 760, 470, 600, -5], [780, 800, 470, 600, 4], [540, 1240, 520, 420, -2]];
    cuadros = ids.slice(0, 3).map((k, n) => cuadro(k, pos[n][0], pos[n][1], pos[n][2], pos[n][3], pos[n][4], n));
  } else if (estilo === 'tarjeta') {
    cuadros = ids.slice(0, 1).map((k, n) => cuadro(k, 620, 900, vertical ? 600 : 900, vertical ? 860 : 900 * (a0!.h / a0!.w), 4, n));
  } else {
    cuadros = ids.slice(0, 1).map((k, n) => cuadro(k, 540, 930, vertical ? 760 : 980, vertical ? 1060 : 980 * (a0!.h / a0!.w), -2.5, n));
  }
  const rayos = Array.from({ length: 40 }, (_, i) => { const a = (i / 40) * Math.PI * 2 + f / 200; return <path key={i} d={`M540,960 L${540 + Math.cos(a) * 1600},${960 + Math.sin(a) * 1600} L${540 + Math.cos(a + 0.07) * 1600},${960 + Math.sin(a + 0.07) * 1600}Z`} fill={i % 2 ? acento : '#3a4670'} opacity={i % 2 ? 0.28 : 0.5} />; });
  const yEt = estilo === 'collage' ? 1530 : 1560;
  return <svg width={1080} height={1920} style={{ position: 'absolute' }}>
    <rect width={1080} height={1920} fill="#2a3352" />
    {rayos}
    {cuadros}
    {p.titulo && <g transform={`translate(540,${yEt}) rotate(-2) scale(${ent(2)})`}>
      <rect x={-440} y={-62} width={880} height={124} fill={acento} stroke={TINTA} strokeWidth={8} />
      <TextoAjustado x={0} y={4} ancho={820} alto={110} texto={p.titulo.toUpperCase()} tam={76} color={TINTA} />
    </g>}
    {estilo === 'tarjeta'
      ? <Palito x={190} y={1880} s={1.25} f={f} pose={p.pose ?? 'senalar_arriba'} expr={p.expr ?? 'sorpresa'} mira={0.7} luz={1} accesorio={prota} id={`${id}-p`} />
      : <g transform={`translate(${estilo === 'collage' ? 900 : 930},${1900})`}><Cabeza id={`${id}-h`} cx={0} cy={-120} r={RADIO * 2.3} e={valorEn(p.expr ?? 'emocion', f / fps) as Expr} mira={-0.8} luz={-1} f={f} parpadeo={((f + idx * 37) % 113) < 4} acc={prota} /></g>}
  </svg>;
};
