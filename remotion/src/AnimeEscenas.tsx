import React from 'react';
import {
  AbsoluteFill, Audio, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Easing,
} from 'remotion';
import {
  crearPalitos, Cfg, EstCfg, Muneco, Rig, Sombra, FPS, POP, BEBAS, TINTA, AMARILLO, clamp, frac, MARCA_ANIME, VOL_MUSICA,
} from './AnimePalitos';

// Escenarios distintos para los videos de anime (mismo muñeco de palitos, distinta puesta en escena):
//   cine   — sala de cine: el muñeco ve las imágenes en la pantalla grande desde su butaca.
//   azotea — azotea de noche: una pantalla gigante en la ciudad; cada cambio de imagen es un puñetazo.
//   cuarto — cuarto de 2009: monitor CRT, lámpara de escritorio, contador de visitas y tomos que caen.
//   pasillo — el pasillo oscuro con linterna original (AnimePalitos).

export type CfgAnime = Cfg & { escena: 'pasillo' | 'cine' | 'azotea' | 'cuarto'; etiqueta?: string };
type Est = EstCfg & { t: number };
type EP = {
  cfg: CfgAnime; EST: Est[]; est: number; tc: number; t: number; f: number; fps: number;
  sobresalto: number; sorpresa: boolean; sorpresaT: number; asustado: boolean; pS: number; zFinal: number; fin: number; seed: number;
};

const ease = Easing.inOut(Easing.cubic);
const src = (cfg: CfgAnime, e: Est) => staticFile(`${cfg.carpeta}/${e.img}`);

// Imagen oficial dentro de una pantalla: fondo desenfocado + imagen completa encima.
const Pantalla: React.FC<{ cfg: CfgAnime; e: Est; brillo?: number }> = ({ cfg, e, brillo = 1 }) => (
  <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: '#000' }}>
    <Img src={src(cfg, e)} style={{ position: 'absolute', left: -60, top: -60, width: 'calc(100% + 120px)', height: 'calc(100% + 120px)', objectFit: 'cover', filter: 'blur(26px) brightness(.5)' }} />
    <Img src={src(cfg, e)} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: e.ancho ? 'cover' : 'contain', objectPosition: e.pos ?? '50% 50%', filter: `brightness(${brillo})` }} />
  </div>
);

// Cambio de imagen: la anterior sale hacia arriba y entra la nueva, con destello.
const PantallaCambio: React.FC<{ p: EP; brillo?: number; estilo?: 'rollo' | 'golpe' | 'crt' }> = ({ p, brillo, estilo = 'rollo' }) => {
  const { cfg, EST, est, tc } = p;
  const k = interpolate(tc, [0, 0.32], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const prev = est > 0 && k < 1 ? EST[est - 1] : null;
  const flash = est > 0 ? interpolate(tc, [0, 0.06, 0.3], [0, 0.85, 0], clamp) : 0;
  const crtY = estilo === 'crt' ? interpolate(tc, [0, 0.25], [0.02, 1], { ...clamp, easing: Easing.out(Easing.cubic) }) : 1;
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: '#000' }}>
      {prev && estilo === 'rollo' && <div style={{ position: 'absolute', inset: 0, transform: `translateY(${-k * 100}%)` }}><Pantalla cfg={cfg} e={prev} brillo={brillo} /></div>}
      <div style={{ position: 'absolute', inset: 0, transform: estilo === 'rollo' && prev ? `translateY(${(1 - k) * 100}%)` : estilo === 'golpe' ? `scale(${1.25 - 0.25 * k})` : `scaleY(${crtY})` }}>
        <Pantalla cfg={cfg} e={EST[est]} brillo={brillo} />
      </div>
      <div style={{ position: 'absolute', inset: 0, background: '#fff', opacity: flash }} />
    </div>
  );
};

const Cam: React.FC<{ x: number; y: number; z: number; children: React.ReactNode }> = ({ x, y, z, children }) => (
  <AbsoluteFill style={{ transform: `translate(540px,960px) scale(${z}) translate(${-x}px,${-y}px)`, transformOrigin: '0 0' }}>{children}</AbsoluteFill>
);

const Preguntas: React.FC<{ p: EP; x: number; y: number }> = ({ p, x, y }) => (
  <>
    {p.zFinal > 0.6 && [0, 1, 2].map((k) => {
      const s = spring({ frame: Math.round((p.t - p.fin - 1 - k * 0.25) * p.fps), fps: p.fps, config: { damping: 10 } });
      return <div key={k} style={{ position: 'absolute', left: x + (k - 1) * 130, top: y - (k % 2) * 70, transform: `scale(${s}) rotate(${(k - 1) * 14}deg)`,
        font: `400 140px ${BEBAS}`, color: AMARILLO, WebkitTextStroke: `5px ${TINTA}`, paintOrder: 'stroke fill' }}>?</div>;
    })}
  </>
);

const Impacto: React.FC<{ v: number; seed: number; color?: string; cx?: number; cy?: number }> = ({ v, seed, color = '#000', cx = 540, cy = 860 }) => v > 0.05 ? (
  <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
    {Array.from({ length: 44 }).map((_, i) => {
      const a = (i / 44) * Math.PI * 2; const r0 = 430 + frac(i + seed) * 220;
      return <line key={i} x1={cx + Math.cos(a) * r0} y1={cy + Math.sin(a) * r0} x2={cx + Math.cos(a) * 1500} y2={cy + Math.sin(a) * 1500}
        stroke={color} strokeWidth={8 + frac(i) * 14} opacity={0.75 * v} />;
    })}
  </svg>
) : null;

const SVG: React.FC<{ children: React.ReactNode; tinta?: boolean }> = ({ children, tinta }) => (
  <svg width={1080} height={1920} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible', filter: tinta ? 'url(#tinta)' : undefined }}>{children}</svg>
);

// ======================= CINE =======================
const Butacas: React.FC<{ y: number; tono: string; n?: number; sx?: number }> = ({ y, tono, n = 6, sx = 0 }) => (
  <g>
    {Array.from({ length: n }).map((_, i) => {
      const x = sx + i * (1080 / (n - 1)) - 90;
      return (
        <g key={i}>
          <path d={`M${x},${y + 260} L${x},${y + 40} Q${x},${y} ${x + 40},${y} L${x + 150},${y} Q${x + 190},${y} ${x + 190},${y + 40} L${x + 190},${y + 260} Z`} fill={tono} stroke={TINTA} strokeWidth={7} />
          <path d={`M${x + 22},${y + 30} L${x + 168},${y + 30}`} stroke="rgba(255,255,255,.12)" strokeWidth={8} strokeLinecap="round" />
        </g>
      );
    })}
  </g>
);

const CabezaNegra: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 62 }) => (
  <g><rect x={x - 14} y={y + r - 6} width={28} height={50} fill="#050608" /><circle cx={x} cy={y} r={r} fill="#050608" /></g>
);

const EscenaCine: React.FC<{ p: EP }> = ({ p }) => {
  const { cfg, EST, est, tc, t, f, fps } = p;
  const e = EST[est];
  // planos: 0 general, 1 sobre el hombro; reacción de frente en sorpresas/sobresaltos; final = mira a cámara
  const reaccion = (p.sorpresa && p.sorpresaT < 1.0) || p.sobresalto > 0.2;
  const plano = p.zFinal > 0.5 ? 'final' : reaccion ? 'reaccion' : est % 2 === 0 ? 'general' : 'hombro';
  const parp = 0.85 + 0.15 * frac(Math.floor(f / 2));
  const comer = Math.max(0, Math.sin(f / 22)) ** 6; // se lleva palomitas a la boca
  const pop = p.sobresalto;
  const pantalla = (
    <div style={{ position: 'absolute', left: 60, top: 330, width: 960, height: 820, border: `10px solid ${TINTA}`, boxShadow: '0 0 120px 30px rgba(180,200,255,.18)' }}>
      <PantallaCambio p={p} brillo={parp} />
    </div>
  );
  const nota = e.nota && (
    <div style={{ position: 'absolute', right: 70, top: 1020, transform: `rotate(-6deg) scale(${spring({ frame: Math.round((tc - 0.3) * fps), fps, config: { damping: 11 } })})`,
      background: '#ff9f1c', border: `6px solid ${TINTA}`, padding: '12px 34px 12px 44px', boxShadow: '10px 10px 0 rgba(0,0,0,.6)' }}>
      <div style={{ position: 'absolute', left: 14, top: 0, bottom: 0, borderLeft: `5px dashed ${TINTA}` }} />
      <div style={{ font: `400 66px/1 ${BEBAS}`, color: TINTA }}>{e.nota[0]}</div>
      <div style={{ font: `900 28px ${POP}`, color: '#5b1a00' }}>{e.nota[1]}</div>
    </div>
  );
  const sala = (
    <>
      <AbsoluteFill style={{ background: 'radial-gradient(90% 60% at 50% 35%, #2b2140 0%, #0b0812 70%)' }} />
      {/* telones */}
      <SVG>
        {[0, 1].map((lado) => (
          <g key={lado} transform={lado ? 'translate(1080,0) scale(-1,1)' : undefined}>
            <path d={`M-20,200 L130,200 C110,600 150,900 95,1260 L-20,1260 Z`} fill="#7a0f1d" stroke={TINTA} strokeWidth={8} />
            {[20, 55, 90].map((x) => <path key={x} d={`M${x},210 C${x - 10},600 ${x + 15},900 ${x - 5},1250`} stroke="#4a0812" strokeWidth={10} fill="none" />)}
          </g>
        ))}
        <rect x={-20} y={170} width={1120} height={60} fill="#5a0a15" stroke={TINTA} strokeWidth={8} />
      </SVG>
      {pantalla}
      {/* haz del proyector con polvo */}
      <SVG>
        <polygon points="540,1930 470,1930 80,330 1000,330" fill="rgba(200,220,255,.05)" />
        {Array.from({ length: 40 }).map((_, i) => {
          const k = (i * 0.29 + f * 0.003 * (1 + frac(i))) % 1;
          return <circle key={i} cx={505 + (frac(i + 2) - 0.5) * 900 * (1 - k) + Math.sin(f / 30 + i) * 10} cy={1900 - k * 1550} r={1.4 + frac(i) * 2} fill="#e8eeff" opacity={0.45} />;
        })}
      </SVG>
      {/* luz de la pantalla sobre el público */}
      <div style={{ position: 'absolute', left: 0, top: 1150, width: 1080, height: 770, overflow: 'hidden', opacity: 0.35, mixBlendMode: 'screen' }}>
        <Img src={src(cfg, e)} style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(60px) saturate(1.5)' }} />
      </div>
      <SVG>
        <Butacas y={1290} tono="#3d0d16" n={7} sx={-40} />
        <CabezaNegra x={170} y={1300} /><CabezaNegra x={860} y={1290} r={58} />
        <Butacas y={1480} tono="#4d1019" n={6} />
        <CabezaNegra x={110} y={1500} r={70} /><CabezaNegra x={980} y={1490} r={66} />
        {/* el muñeco, de espaldas */}
        <g filter="url(#tinta)">
          <rect x={482} y={1555} width={26} height={80} fill={TINTA} />
          <circle cx={495} cy={1500} r={82} fill="url(#cabezaG)" stroke={TINTA} strokeWidth={8.5} />
          <path d={`M${560},${1600 - comer * 120} l40,-40`} stroke={TINTA} strokeWidth={11} strokeLinecap="round" />
          {p.sorpresa && <g stroke={TINTA} strokeWidth={6} strokeLinecap="round"><path d="M500,1390 l4,-36" /><path d="M540,1398 l20,-28" /><path d="M462,1398 l-14,-30" /></g>}
        </g>
        <Butacas y={1690} tono="#5c1420" n={5} />
      </SVG>
      {nota}
    </>
  );
  // palomitas que saltan en los sobresaltos
  const palomitas = pop > 0.02 && (
    <SVG>
      {Array.from({ length: 26 }).map((_, i) => {
        const k = 1 - pop;
        const x = 540 + (frac(i + 3) - 0.5) * 900 * k;
        const y = 1500 - Math.sin(k * Math.PI) * (500 + frac(i) * 500) + k * 300;
        return <circle key={i} cx={x} cy={y} r={14 + frac(i + 9) * 10} fill="#fff4cc" stroke={TINTA} strokeWidth={4} />;
      })}
    </SVG>
  );
  if (plano === 'general') {
    const z = 1 + Math.min(0.08, tc * 0.015);
    return <><Cam x={540} y={960} z={z}>{sala}</Cam>{palomitas}</>;
  }
  if (plano === 'hombro') {
    const z = 1.12 + Math.min(0.06, tc * 0.012);
    return (
      <>
        <Cam x={560} y={820} z={z}>{sala}</Cam>
        {/* cabeza gigante en primer plano */}
        <SVG tinta>
          <rect x={200} y={1700} width={60} height={260} fill={TINTA} />
          <circle cx={230} cy={1560} r={260} fill="url(#cabezaG)" stroke={TINTA} strokeWidth={14} />
          <path d="M60,1640 q40,90 150,140" stroke="#25304a" strokeWidth={30} fill="none" opacity={0.35} />
          <g transform={`translate(780,${1820 - comer * 90})`}>
            <path d="M-70,-50 L70,-50 L52,120 L-52,120 Z" fill="#fff" stroke={TINTA} strokeWidth={9} />
            {[-40, 0, 40].map((cx) => <path key={cx} d={`M${cx - 10},-50 L${cx + 10},-50 L${cx * 0.75 + 7},120 L${cx * 0.75 - 7},120 Z`} fill="#d7263d" />)}
            {[-46, -16, 14, 44].map((cx, k) => <circle key={k} cx={cx} cy={-62 + (k % 2) * 10} r={22} fill="#fff4cc" stroke={TINTA} strokeWidth={5} />)}
          </g>
        </SVG>
        {palomitas}
      </>
    );
  }
  if (plano === 'reaccion') {
    const ojo = 1.8 + p.sobresalto * 0.8;
    return (
      <>
        <AbsoluteFill style={{ background: '#07060c' }} />
        <AbsoluteFill style={{ opacity: 0.55 }}><Img src={src(cfg, e)} style={{ width: '100%', height: '100%', objectFit: 'cover', filter: `blur(70px) saturate(1.6) brightness(${parp})` }} /></AbsoluteFill>
        <SVG tinta>
          <g transform={`translate(540,1080) scale(${3.3 + Math.min(0.2, tc * 0.15)})`}>
            <circle r={82} fill="url(#cabezaG)" stroke={TINTA} strokeWidth={6} />
            {[-26, 26].map((cx) => (
              <g key={cx}>
                <ellipse cx={cx} cy={-6} rx={7.5 * ojo} ry={11.5 * ojo} fill={TINTA} />
                <rect x={cx - 4} y={-18} width={6} height={8} fill="#fff" opacity={0.9} />
              </g>
            ))}
            {p.sobresalto > 0.2 ? <path d="M-14,34 q14,26 28,0 q-14,-10 -28,0 Z" fill="#5a0d12" stroke={TINTA} strokeWidth={3} />
              : <path d="M-12,36 q12,8 24,0" stroke={TINTA} strokeWidth={4} fill="none" strokeLinecap="round" />}
            <g stroke={TINTA} strokeWidth={4} strokeLinecap="round"><path d="M-6,-120 l2,-22" /><path d="M26,-114 l14,-18" /><path d="M-38,-112 l-12,-18" /></g>
          </g>
        </SVG>
        {palomitas}
      </>
    );
  }
  // final: se gira en la butaca y mira a cámara, con la pantalla brillando detrás
  const rig: Rig = { phase: 0, walk: 0, aim: 1.1, expr: 'neutral', eye: 1.1, blink: f % 80 < 4, torch: 0, frente: 1, lean: 0, obj: 'palomitas', mochila: false, sentado: true, brazoB: 2.0 };
  return (
    <>
      <AbsoluteFill style={{ background: '#0b0812' }} />
      <AbsoluteFill style={{ opacity: 0.6 }}><Img src={src(cfg, e)} style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(50px) brightness(.7)' }} /></AbsoluteFill>
      <SVG>
        <Butacas y={1180} tono="#3d0d16" n={6} />
        <CabezaNegra x={160} y={1160} r={58} /><CabezaNegra x={930} y={1170} r={60} />
      </SVG>
      <SVG tinta>
        <rect x={400} y={1290} width={280} height={330} rx={30} fill="#5c1420" stroke={TINTA} strokeWidth={8} />
        <Muneco r={rig} x={540} y={1560} s={1.25} f={f} />
      </SVG>
      <SVG><Butacas y={1600} tono="#5c1420" n={5} /></SVG>
      <Preguntas p={p} x={500} y={850} />
    </>
  );
};

// ======================= AZOTEA =======================
const Ciudad: React.FC<{ f: number; capa: number; y: number; color: string; alto: number; luces: number }> = ({ f, capa, y, color, alto, luces }) => {
  const edif = [] as React.ReactNode[];
  let x = -200 + frac(capa * 7) * 120;
  let i = 0;
  while (x < 1300) {
    const w = 110 + frac(capa * 31 + i) * 160, h = alto * (0.45 + frac(capa * 17 + i * 3) * 0.55);
    edif.push(<rect key={`b${i}`} x={x} y={y - h} width={w} height={h + 600} fill={color} stroke={TINTA} strokeWidth={capa === 2 ? 6 : 0} />);
    for (let r = 0; r < Math.floor(h / 46); r++) for (let c = 0; c < Math.floor(w / 38); c++) {
      const id = capa * 1000 + i * 97 + r * 13 + c;
      if (frac(id) < luces) edif.push(<rect key={`w${id}`} x={x + 12 + c * 38} y={y - h + 18 + r * 46} width={16} height={22} fill="#ffd36e" opacity={frac(id + Math.floor(f / 90)) < 0.06 ? 0.2 : 0.85} />);
    }
    x += w + 8; i++;
  }
  return <>{edif}</>;
};

const EscenaAzotea: React.FC<{ p: EP }> = ({ p }) => {
  const { cfg, EST, est, tc, t, f, fps } = p;
  const e = EST[est];
  // puñetazo en cada cambio de imagen: carga atrás y golpea justo en EST.t
  const prox = EST[est + 1];
  const carga = prox ? interpolate(t, [prox.t - 0.45, prox.t - 0.05], [0, 1], clamp) : 0;
  const golpe = est > 0 ? interpolate(tc, [-0.05, 0.08, 0.45], [0, 1, 0], clamp) : 0;
  const aimPunch = golpe > 0.01 ? -0.32 : interpolate(carga, [0, 1], [1.4, 2.7]);
  const intro = interpolate(t, [0, 2.3], [0, 1], { ...clamp, easing: ease });
  // encuadres por bloque
  const enc = [
    { x: 540, y: 960, z: 1 },
    { x: 420, y: 1080, z: 1.25 },
    { x: 560, y: 760, z: 1.22 },
  ][est % 3];
  const temb = (golpe + p.sobresalto) * 16 * Math.sin(f * 2.1);
  const camY = interpolate(intro, [0, 1], [-700, enc.y]);
  const camX = enc.x + temb + Math.sin(f / 31) * 6;
  const z = (p.zFinal > 0 ? 1 + p.zFinal * 0.45 : enc.z + Math.min(0.05, Math.max(0, tc) * 0.01)) * (1 + golpe * 0.04);
  const fx = p.zFinal > 0 ? interpolate(p.zFinal, [0, 1], [camX, 330]) : camX;
  const fy = p.zFinal > 0 ? interpolate(p.zFinal, [0, 1], [camY, 1300]) : camY;
  const rig: Rig = {
    phase: 0, walk: 0, aim: p.zFinal > 0.5 ? 1.3 : aimPunch, expr: p.asustado ? 'scared' : p.sorpresa || golpe > 0.3 ? 'alert' : 'neutral',
    eye: p.asustado ? 1.5 : 1, blink: f % 89 < 4, torch: 0, frente: p.zFinal > 0.5 ? 1 : 0, lean: golpe * 0.6 - carga * 0.25 - (p.asustado ? 0.3 : 0),
    obj: 'nada', mochila: false, bufanda: f / 4, brazoB: 2.3 - golpe * 0.8,
  };
  const bombillas = Array.from({ length: 34 });
  const parp = (i: number) => ((i + Math.floor(f / 6)) % 3 === 0 ? 1 : 0.35);
  const grietas = golpe > 0.05 && golpe < 0.9;
  return (
    <>
      <Cam x={fx} y={fy} z={z}>
        {/* cielo */}
        <div style={{ position: 'absolute', left: -800, top: -1400, width: 2700, height: 3600, background: 'linear-gradient(180deg,#050816 0%,#141a44 40%,#3a2453 70%,#5a2c4a 100%)' }} />
        <SVG>
          {Array.from({ length: 120 }).map((_, i) => <circle key={i} cx={-500 + frac(i) * 2100} cy={-1300 + frac(i + 50) * 1700} r={1 + frac(i + 9) * 2.2} fill="#fff" opacity={0.4 + 0.6 * Math.abs(Math.sin(f / 20 + i))} />)}
          <circle cx={820} cy={-380} r={210} fill="#f4eccb" stroke={TINTA} strokeWidth={8} />
          {[[760, -440, 40], [880, -320, 28], [840, -460, 18], [720, -320, 22]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#ddd2a8" />)}
          <circle cx={820} cy={-380} r={300} fill="#f4eccb" opacity={0.08} />
          <Ciudad f={f} capa={0} y={1150} color="#1b1f3d" alto={700} luces={0.18} />
          <Ciudad f={f} capa={1} y={1320} color="#12152b" alto={620} luces={0.25} />
        </SVG>
        {/* edificio de enfrente con pantalla gigante */}
        <SVG>
          <rect x={60} y={300} width={960} height={1500} fill="#0e1124" stroke={TINTA} strokeWidth={8} />
          {[0, 1, 2, 3].map((i) => <line key={i} x1={160 + i * 260} y1={1100} x2={160 + i * 260} y2={1500} stroke="#2c3157" strokeWidth={14} />)}
          {bombillas.map((_, i) => {
            const per = 2 * (900 + 700); let d = (i / bombillas.length) * per; let bx = 0, by = 0;
            if (d < 900) { bx = 90 + d; by = 330; } else if ((d -= 900) < 700) { bx = 990; by = 330 + d; } else if ((d -= 700) < 900) { bx = 990 - d; by = 1030; } else { d -= 900; bx = 90; by = 1030 - d; }
            return <circle key={i} cx={bx} cy={by} r={11} fill="#ffe28a" opacity={parp(i)} stroke={TINTA} strokeWidth={3} />;
          })}
        </SVG>
        <div style={{ position: 'absolute', left: 115, top: 355, width: 850, height: 650, border: `8px solid ${TINTA}` }}>
          <PantallaCambio p={p} estilo="golpe" />
          {grietas && (
            <svg width={850} height={650} style={{ position: 'absolute', inset: 0 }}>
              {Array.from({ length: 12 }).map((_, i) => {
                const a = (i / 12) * Math.PI * 2 + frac(i) * 0.4;
                const pts = [0, 1, 2, 3].map((k) => `${300 + Math.cos(a + (frac(i * 4 + k) - 0.5) * 0.5) * k * 150},${360 + Math.sin(a + (frac(i * 4 + k) - 0.5) * 0.5) * k * 150}`).join(' ');
                return <polyline key={i} points={pts} stroke="#fff" strokeWidth={6} fill="none" opacity={1 - golpe * 0.3} />;
              })}
            </svg>
          )}
        </div>
        {/* letrero LED con la nota */}
        <div style={{ position: 'absolute', left: 115, top: 1050, width: 850, height: 90, background: '#140c06', border: `6px solid ${TINTA}`, overflow: 'hidden' }}>
          <div style={{ whiteSpace: 'nowrap', font: `400 76px/90px ${BEBAS}`, color: '#ffb000', letterSpacing: 6, textShadow: '0 0 14px #ff8800',
            transform: `translateX(${850 - ((tc * 260) % 1900)}px)` }}>
            {e.nota ? `${e.nota[0]} • ${e.nota[1]} • ${e.nota[0]} • ${e.nota[1]}` : 'ÚLTIMA HORA • NOTICIAS ANIME • ÚLTIMA HORA'}
          </div>
        </div>
        <Sombra x={980} p={p.pS} f={f} />
        {/* azotea */}
        <SVG>
          <rect x={-400} y={1480} width={1900} height={700} fill="#2a2e3a" />
          <rect x={-400} y={1470} width={1900} height={34} fill="#3f4454" stroke={TINTA} strokeWidth={7} />
          {Array.from({ length: 14 }).map((_, i) => <line key={i} x1={-400 + i * 140} y1={1504} x2={-400 + i * 140 - 90} y2={2100} stroke="#1d2029" strokeWidth={5} />)}
          <g stroke={TINTA} strokeWidth={7}>
            <rect x={760} y={1330} width={200} height={160} fill="#59606f" />
            <ellipse cx={860} cy={1330} rx={100} ry={22} fill="#6c7383" />
            <line x1={790} y1={1490} x2={780} y2={1560} /><line x1={930} y1={1490} x2={940} y2={1560} />
          </g>
          <line x1={-60} y1={1470} x2={-60} y2={1080} stroke={TINTA} strokeWidth={9} />
          <circle cx={-60} cy={1070} r={10} fill={f % 40 < 20 ? '#ff3b3b' : '#5a1010'} />
        </SVG>
        <SVG tinta>
          <Muneco r={rig} x={330} y={1640} s={1.12} f={f} />
        </SVG>
        {golpe > 0.05 && (
          <SVG>
            <circle cx={520} cy={1180} r={40 + golpe * 260} fill="none" stroke="#fff" strokeWidth={14 * golpe} opacity={golpe} />
          </SVG>
        )}
        <Preguntas p={p} x={300} y={980} />
      </Cam>
      <Impacto v={Math.max(golpe * 0.8, p.sobresalto)} seed={p.seed} color="#000" />
      <AbsoluteFill style={{ background: '#fff', opacity: golpe > 0 ? interpolate(tc, [0, 0.03, 0.15], [0, 0.6, 0], clamp) : 0 }} />
    </>
  );
};

// ======================= CUARTO =======================
const EscenaCuarto: React.FC<{ p: EP }> = ({ p }) => {
  const { cfg, EST, est, tc, t, f, fps } = p;
  const e = EST[est];
  const libro = e.modo === 'libro';
  // encuadres: general, monitor de cerca, perfil del muñeco
  const enc = libro ? { x: 600, y: 1050, z: 1.3 } : [
    { x: 540, y: 960, z: 1 },
    { x: 630, y: 830, z: 1.55 },
    { x: 470, y: 960, z: 1.18 },
  ][est % 3];
  const temb = p.sobresalto * 12 * Math.sin(f * 2.3);
  const zf = p.zFinal;
  const camX = interpolate(zf, [0, 1], [enc.x, 300]) + temb + Math.sin(f / 37) * 4;
  const camY = interpolate(zf, [0, 1], [enc.y, 1150]);
  const z = interpolate(zf, [0, 1], [enc.z + Math.min(0.06, tc * 0.012), 1.35]);
  const tecleo = Math.sin(f * 1.4) * 0.12 * (zf > 0.5 ? 0 : 1);
  const rig: Rig = {
    phase: 0, walk: 0, aim: zf > 0.5 ? 1.2 : 0.35 + tecleo, expr: p.sorpresa ? 'alert' : 'neutral', eye: p.sorpresa ? 1.4 : 1,
    blink: f % 83 < 4, torch: 0, frente: zf > 0.5 ? 1 : 0, lean: zf > 0.5 ? 0 : 0.25, obj: 'nada', mochila: false, sentado: true, brazoB: 0.6 - tecleo,
  };
  const lluvia = Array.from({ length: 50 });
  const contador = e.contador ? Math.round(interpolate(tc, [0.2, 3.2], [0, e.contador], { ...clamp, easing: Easing.out(Easing.cubic) })) : 0;
  // tomo de manga que cae sobre el escritorio
  const caida = spring({ frame: Math.round((tc - 0.15) * fps), fps, config: { damping: 9, stiffness: 120 } });
  return (
    <>
      <Cam x={camX} y={camY} z={z}>
        <AbsoluteFill style={{ background: '#2c3242' }} />
        <SVG>
          {Array.from({ length: 14 }).map((_, i) => <rect key={i} x={i * 80} y={0} width={36} height={1300} fill="#323a4d" />)}
          {/* ventana con lluvia */}
          <rect x={60} y={260} width={330} height={420} fill="#0b1530" stroke={TINTA} strokeWidth={10} />
          <Ciudad f={f} capa={3} y={700} color="#16203f" alto={300} luces={0.3} />
          <rect x={60} y={-500} width={0} height={0} />
          {lluvia.map((_, i) => {
            const x = 70 + frac(i) * 310; const y = 260 + ((f * 18 + frac(i + 3) * 420) % 420);
            return <line key={i} x1={x} y1={y} x2={x - 6} y2={y + 26} stroke="#9fb8ff" strokeWidth={2.5} opacity={0.6} />;
          })}
          <line x1={225} y1={260} x2={225} y2={680} stroke={TINTA} strokeWidth={10} /><line x1={60} y1={470} x2={390} y2={470} stroke={TINTA} strokeWidth={10} />
          {/* corcho con papeles */}
          <rect x={790} y={240} width={250} height={300} fill="#a8754a" stroke={TINTA} strokeWidth={8} />
          {[0, 1, 2, 3].map((i) => <rect key={i} x={810 + (i % 2) * 110} y={262 + Math.floor(i / 2) * 135} width={95} height={115} fill="#f3ead2" stroke={TINTA} strokeWidth={4}
            transform={`rotate(${(frac(i + 2) - 0.5) * 12} ${858 + (i % 2) * 110} ${320 + Math.floor(i / 2) * 135})`} />)}
          {/* escritorio */}
          <rect x={-200} y={1250} width={1500} height={60} fill="#6b4a2f" stroke={TINTA} strokeWidth={9} />
          <rect x={-200} y={1310} width={1500} height={700} fill="#1a1d26" />
          <rect x={860} y={1310} width={40} height={420} fill="#4c3420" stroke={TINTA} strokeWidth={7} />
          {/* monitor CRT */}
          <rect x={330} y={560} width={620} height={560} rx={36} fill="#d8cfb6" stroke={TINTA} strokeWidth={10} />
          <path d="M420,1120 L860,1120 L800,1200 L480,1200 Z" fill="#bfb59a" stroke={TINTA} strokeWidth={9} />
          <rect x={540} y={1200} width={200} height={50} fill="#bfb59a" stroke={TINTA} strokeWidth={8} />
          <circle cx={900} cy={1080} r={10} fill={f % 30 < 15 ? '#55ff7a' : '#1e6a2c'} />
          {/* teclado */}
          <path d="M440,1235 L840,1235 L860,1255 L420,1255 Z" fill="#cfc6ab" stroke={TINTA} strokeWidth={6} />
          {/* lámpara */}
          <g stroke={TINTA} strokeWidth={8} fill="#2d6a4f">
            <path d="M120,1250 L200,1250 L170,1230 L150,1230 Z" />
            <path d="M160,1230 L130,1010 L240,920" fill="none" />
            <path d="M200,900 L300,860 L320,960 Z" />
          </g>
          <polygon points="290,930 330,960 470,1250 120,1250" fill="#ffd690" opacity={0.18} />
        </SVG>
        {/* pantalla del monitor con la imagen oficial (efecto CRT) */}
        <div style={{ position: 'absolute', left: 385, top: 610, width: 510, height: 410, borderRadius: 26, overflow: 'hidden', border: `8px solid ${TINTA}`,
          boxShadow: '0 0 90px 20px rgba(140,180,255,.25)' }}>
          {libro ? <div style={{ position: 'absolute', inset: 0, background: '#e9f0ff', font: `800 34px ${POP}`, color: '#223', padding: 30 }}>Buscando: «{e.nota?.[0] ?? ''}»…</div> : <PantallaCambio p={p} estilo="crt" />}
          <div style={{ position: 'absolute', inset: 0, backgroundImage: 'repeating-linear-gradient(0deg, rgba(0,0,0,.22) 0 2px, transparent 2px 5px)' }} />
          <div style={{ position: 'absolute', inset: 0, boxShadow: 'inset 0 0 60px 20px rgba(0,0,0,.6)' }} />
          {e.contador ? (
            <div style={{ position: 'absolute', left: 20, right: 20, bottom: 20, background: 'rgba(255,255,255,.92)', border: `4px solid ${TINTA}`, padding: '8px 16px',
              font: `900 40px ${POP}`, color: TINTA, textAlign: 'center' }}>👁 {contador.toLocaleString('es-MX')} visitas</div>
          ) : null}
        </div>
        {/* luz del monitor sobre la cara */}
        <div style={{ position: 'absolute', left: 120, top: 760, width: 420, height: 600, opacity: 0.25, mixBlendMode: 'screen', borderRadius: '50%', overflow: 'hidden', filter: 'blur(40px)' }}>
          {!libro && <Img src={src(cfg, e)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
        </div>
        {/* nota adhesiva */}
        {e.nota && !libro && (
          <div style={{ position: 'absolute', left: 760, top: 980, width: 230, padding: '14px 10px', background: '#ffe14d', border: `5px solid ${TINTA}`, textAlign: 'center',
            transform: `rotate(7deg) scale(${spring({ frame: Math.round((tc - 0.35) * fps), fps, config: { damping: 12 } })})`, boxShadow: '8px 8px 0 rgba(0,0,0,.45)' }}>
            <div style={{ font: `400 58px/1 ${BEBAS}`, color: '#b3121f' }}>{e.nota[0]}</div>
            <div style={{ font: `800 24px ${POP}`, color: TINTA }}>{e.nota[1]}</div>
          </div>
        )}
        {/* silla y muñeco sentado */}
        <SVG tinta>
          <rect x={80} y={1060} width={60} height={300} rx={20} fill="#3a3f4f" stroke={TINTA} strokeWidth={8} />
          <rect x={80} y={1340} width={230} height={36} rx={14} fill="#3a3f4f" stroke={TINTA} strokeWidth={8} />
          <line x1={190} y1={1376} x2={190} y2={1560} stroke={TINTA} strokeWidth={14} />
          <path d="M100,1580 L280,1580" stroke={TINTA} strokeWidth={14} strokeLinecap="round" />
          <Muneco r={rig} x={190} y={1446} s={1.05} f={f} />
        </SVG>
        {/* tomo de manga que cae al escritorio */}
        {libro && (
          <div style={{ position: 'absolute', left: 470, top: 640 + caida * 420 - 640 * (1 - caida), width: 300, height: 430, transform: `rotate(${(1 - caida) * -25 - 4}deg)`,
            border: `8px solid ${TINTA}`, boxShadow: '16px 18px 0 rgba(0,0,0,.5)', background: '#000' }}>
            <Img src={src(cfg, e)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            {e.nota && (
              <div style={{ position: 'absolute', right: -70, top: -40, background: '#ffe14d', border: `5px solid ${TINTA}`, padding: '8px 18px', transform: 'rotate(8deg)', textAlign: 'center' }}>
                <div style={{ font: `400 52px/1 ${BEBAS}`, color: '#b3121f' }}>{e.nota[0]}</div>
                <div style={{ font: `800 22px ${POP}`, color: TINTA }}>{e.nota[1]}</div>
              </div>
            )}
          </div>
        )}
        <Preguntas p={p} x={170} y={760} />
      </Cam>
      <Impacto v={p.sobresalto} seed={p.seed} />
    </>
  );
};

// ======================= fábrica común =======================
export const crearAnime = (cfg: CfgAnime) => {
  if (cfg.escena === 'pasillo') return crearPalitos(cfg);
  const fr = (i: number) => cfg.T.frases[i].a;
  const duracion = Math.ceil(cfg.T.duracion * FPS);
  const EST: Est[] = cfg.est.map((e) => ({ ...e, t: e.frase === 0 ? 0 : fr(e.frase) }));
  type Pal = { t: string; a: number; b: number };
  const grupos: Pal[][] = [];
  { let g: Pal[] = []; for (const w of cfg.T.palabras as Pal[]) { g.push(w); if (g.length >= 3 || /[.,:;!?]$/.test(w.t)) { grupos.push(g); g = []; } } if (g.length) grupos.push(g); }
  const Subtitulos: React.FC = () => {
    const t = useCurrentFrame() / FPS;
    const gi = grupos.findIndex((g, i) => t >= g[0].a && t < (grupos[i + 1] ? Math.min(grupos[i + 1][0].a, g[g.length - 1].b + 0.3) : g[g.length - 1].b + 0.5));
    if (gi < 0) return null;
    const g = grupos[gi];
    const ent = interpolate(t - g[0].a, [0, 0.09], [0.85, 1], clamp);
    return (
      <div style={{ position: 'absolute', top: 190, width: '100%', display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '0 26px', transform: `scale(${ent})`,
        padding: '0 60px', boxSizing: 'border-box', font: `900 74px ${POP}`, color: '#fff', textTransform: 'uppercase', WebkitTextStroke: `12px ${TINTA}`,
        paintOrder: 'stroke fill', textShadow: '0 8px 0 rgba(0,0,0,.6)' }}>
        {g.map((w, i) => {
          const activa = t >= w.a && (i === g.length - 1 || t < g[i + 1].a);
          return <span key={i} style={{ color: activa ? AMARILLO : '#fff', display: 'inline-block', transform: activa ? 'scale(1.08)' : 'none' }}>{w.t}</span>;
        })}
      </div>
    );
  };
  const Comp: React.FC = () => {
    const f = useCurrentFrame();
    const { fps } = useVideoConfig();
    const t = f / FPS;
    let est = 0; EST.forEach((e, i) => { if (t >= e.t) est = i; });
    const tc = t - EST[est].t;
    const fin = fr(cfg.finFrase) - 0.2;
    const zFinal = interpolate(t, [fin, fin + 1.0], [0, 1], { ...clamp, easing: ease });
    const pulso = (a: number, d: number) => (t >= a ? interpolate(t, [a, a + d], [1, 0], clamp) : 0);
    const sobresalto = Math.min(1, cfg.sobresaltos.reduce((acc, [k, d]) => acc + pulso(fr(k) + d, 0.7), 0));
    const sorpresa = cfg.sorpresas.some((k) => t > fr(k) && t < fr(k) + 1.15);
    const sorpresaT = Math.min(...cfg.sorpresas.map((k) => (t > fr(k) ? t - fr(k) : 99)), 99);
    const asustado = !!cfg.sombra && t > fr(cfg.sombra[0]) + 0.5 && t < fr(cfg.sombra[1]) + 0.3;
    const pS = !cfg.sombra ? 0 : interpolate(t, [fr(cfg.sombra[0]) + 0.2, fr(cfg.sombra[0]) + 1.1], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.4)) })
      * interpolate(t, [fr(cfg.sombra[1]) + 0.1, fr(cfg.sombra[1]) + 0.8], [1, 0], clamp);
    const seed = Math.floor(f / 4);
    const p: EP = { cfg, EST, est, tc, t, f, fps, sobresalto, sorpresa, sorpresaT, asustado, pS, zFinal, fin, seed };
    const Escena = cfg.escena === 'cine' ? EscenaCine : cfg.escena === 'azotea' ? EscenaAzotea : EscenaCuarto;
    return (
      <AbsoluteFill style={{ background: '#05060a', overflow: 'hidden' }}>
        <svg width={0} height={0} style={{ position: 'absolute' }}>
          <defs>
            <radialGradient id="cabezaG" cx="0.62" cy="0.35" r="0.75">
              <stop offset="0" stopColor="#ffffff" /><stop offset="0.55" stopColor="#e9ecf1" /><stop offset="1" stopColor="#a9b2c0" />
            </radialGradient>
            <linearGradient id="sombraG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#25304a" /><stop offset="1" stopColor="#25304a" stopOpacity="0" /></linearGradient>
            <filter id="tinta" x="-10%" y="-10%" width="120%" height="120%">
              <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves={2} seed={seed} /><feDisplacementMap in="SourceGraphic" scale={3.2} />
            </filter>
            <filter id="borde"><feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves={2} seed={seed} /><feDisplacementMap in="SourceGraphic" scale={30} /></filter>
            <filter id="brillo"><feGaussianBlur stdDeviation={8} /></filter>
          </defs>
        </svg>
        <Escena p={p} />
        {/* acabado de cómic */}
        <AbsoluteFill style={{ backgroundImage: 'radial-gradient(#000 28%, transparent 30%)', backgroundSize: '9px 9px', opacity: 0.06 }} />
        <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0, mixBlendMode: 'overlay', opacity: 0.3 }}>
          <filter id="grano"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={1} seed={f % 50} /><feColorMatrix type="saturate" values="0" /></filter>
          <rect width={1080} height={1920} filter="url(#grano)" />
        </svg>
        <AbsoluteFill style={{ boxShadow: 'inset 0 0 260px 50px rgba(0,0,0,.8)' }} />
        <div style={{ position: 'absolute', top: 70, left: 50 }}>
          <div style={{ background: '#e0202e', color: '#fff', font: `900 32px ${POP}`, padding: '6px 18px', border: `4px solid ${TINTA}`, transform: 'rotate(-2deg)' }}>
            {cfg.etiqueta ?? 'NOTICIAS ANIME'}
          </div>
        </div>
        <Subtitulos />
        <div style={{ position: 'absolute', bottom: 150, width: '100%', textAlign: 'center', font: `800 36px/1.15 ${POP}`, color: 'rgba(255,255,255,.88)', textShadow: '0 2px 8px rgba(0,0,0,.9), 0 0 2px #000' }}>{MARCA_ANIME}</div>
        <div style={{ position: 'absolute', bottom: 108, width: '100%', textAlign: 'center', font: `700 20px ${POP}`, color: 'rgba(255,255,255,.45)' }}>{cfg.credito}</div>
        <AbsoluteFill style={{ background: '#000', opacity: interpolate(f, [0, 10], [1, 0], clamp) }} />
        <Sequence from={Math.round(cfg.T.lead * FPS)}><Audio src={staticFile(`${cfg.carpeta}/${cfg.voz}`)} /></Sequence>
        <Audio src={staticFile(`${cfg.carpeta}/${cfg.musica}`)} volume={(fx) => VOL_MUSICA * interpolate(fx, [0, 15, duracion - 30, duracion], [0, 1, 1, 0], clamp)} />
      </AbsoluteFill>
    );
  };
  return { Comp, duracion };
};
