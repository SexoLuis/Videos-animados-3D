import React from 'react';
import { AbsoluteFill, Audio, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Easing } from 'remotion';
import { Muneco, Rig, FPS, POP, BEBAS, TINTA, AMARILLO, clamp, frac, MARCA_ANIME, VOL_MUSICA } from './AnimePalitos';

// Formato "galería": el arte OFICIAL ocupa casi toda la pantalla y cambia cada 2-4 s con transiciones
// distintas (zoom, barrido manga, deslizamiento, glitch). El muñeco de palitos queda como presentador
// pequeño en una esquina que señala, salta o se asusta; al final aparece grande preguntando.

type Tiempos = { duracion: number; lead: number; frases: { t: string; a: number; b: number }[]; palabras: { t: string; a: number; b: number }[] };
export type Plano = {
  frase: number; d?: number;                        // empieza en la frase `frase` + `d` segundos
  tipo: 'cartel' | 'banner' | 'trio' | 'final';
  imgs: string[];                                   // nombres en <carpeta>/hd/ (sin extensión)
  nota?: [string, string?];                         // rótulo grande
  trans?: 'zoom' | 'barrido' | 'deslizar' | 'glitch';
  reac?: 'senala' | 'salta' | 'susto';
  pos?: string;                                     // objectPosition para el cartel
};
export type CfgGaleria = { T: Tiempos; carpeta: string; voz: string; musica: string; credito: string; etiqueta?: string; color?: string; planos: Plano[] };

const ease = Easing.inOut(Easing.cubic);
const TRANS = ['zoom', 'barrido', 'deslizar', 'glitch'] as const;

export const crearGaleria = (cfg: CfgGaleria) => {
  const fr = (i: number) => cfg.T.frases[i].a;
  const duracion = Math.ceil(cfg.T.duracion * FPS);
  const P = cfg.planos.map((p, i) => ({ ...p, t: i === 0 ? 0 : fr(p.frase) + (p.d ?? 0), trans: p.trans ?? TRANS[i % TRANS.length] }));
  const im = (n: string) => staticFile(`${cfg.carpeta}/hd/${n}.jpg`);
  const ACENTO = cfg.color ?? AMARILLO;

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
        padding: '0 60px', boxSizing: 'border-box', font: `900 74px ${POP}`, color: '#fff', textTransform: 'uppercase', WebkitTextStroke: `13px ${TINTA}`,
        paintOrder: 'stroke fill', textShadow: '0 8px 0 rgba(0,0,0,.7)' }}>
        {g.map((w, i) => {
          const activa = t >= w.a && (i === g.length - 1 || t < g[i + 1].a);
          return <span key={i} style={{ color: activa ? ACENTO : '#fff', display: 'inline-block', transform: activa ? 'scale(1.08)' : 'none' }}>{w.t}</span>;
        })}
      </div>
    );
  };

  // fondo: la misma imagen desenfocada, oscurecida y moviéndose
  const Fondo: React.FC<{ n: string; f: number }> = ({ n, f }) => (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <Img src={im(n)} style={{ position: 'absolute', left: -120, top: -120, width: 1320, height: 2160, objectFit: 'cover',
        filter: 'blur(34px) brightness(.45) saturate(1.3)', transform: `scale(${1.05 + 0.04 * Math.sin(f / 60)})` }} />
      <AbsoluteFill style={{ backgroundImage: 'radial-gradient(rgba(0,0,0,.55) 26%, transparent 28%)', backgroundSize: '12px 12px', opacity: 0.35 }} />
    </AbsoluteFill>
  );

  const Marco: React.FC<{ children: React.ReactNode; style: React.CSSProperties }> = ({ children, style }) => (
    <div style={{ position: 'absolute', border: `9px solid ${TINTA}`, boxShadow: `16px 18px 0 rgba(0,0,0,.55), 0 0 0 5px #fff`, overflow: 'hidden', background: '#000', ...style }}>{children}</div>
  );

  const VistaPlano: React.FC<{ p: (typeof P)[number]; i: number; tc: number; f: number; fps: number }> = ({ p, i, tc, f, fps }) => {
    const dir = i % 2 ? 1 : -1;
    const kb = Math.min(1, tc / 4); // avance del Ken Burns
    if (p.tipo === 'cartel') {
      return (
        <AbsoluteFill>
          <Fondo n={p.imgs[0]} f={f} />
          <Marco style={{ left: 120, top: 400, width: 840, height: 1190, transform: `rotate(${dir * 1.6}deg)` }}>
            <Img src={im(p.imgs[0])} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: p.pos ?? '50% 30%',
              transform: `scale(${1.02 + 0.12 * kb}) translate(${dir * 18 * kb}px, ${-14 * kb}px)` }} />
          </Marco>
        </AbsoluteFill>
      );
    }
    if (p.tipo === 'banner') {
      const px = interpolate(kb, [0, 1], dir > 0 ? [8, 92] : [92, 8]);
      return (
        <AbsoluteFill>
          <Fondo n={p.imgs[0]} f={f} />
          <Marco style={{ left: -20, top: 560, width: 1120, height: 820, transform: `rotate(${dir * -2.5}deg)` }}>
            <Img src={im(p.imgs[0])} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: `${px}% 40%`, transform: `scale(${1.04 + 0.05 * kb})` }} />
          </Marco>
        </AbsoluteFill>
      );
    }
    if (p.tipo === 'trio') {
      const n = p.imgs.length;
      const w = n === 2 ? 470 : 334, h = n === 2 ? 760 : 640;
      return (
        <AbsoluteFill>
          <Fondo n={p.imgs[0]} f={f} />
          {p.imgs.map((s, k) => {
            const e = spring({ frame: Math.round((tc - k * 0.18) * fps), fps, config: { damping: 13, stiffness: 140 } });
            const x = (1080 - n * w - (n - 1) * 24) / 2 + k * (w + 24);
            const y = 560 + (k % 2) * 110;
            return (
              <Marco key={k} style={{ left: x, top: y, width: w, height: h, transform: `translateY(${(1 - e) * 1300}px) rotate(${(k - (n - 1) / 2) * 4}deg)` }}>
                <Img src={im(s)} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 20%', transform: `scale(${1.03 + 0.06 * kb})` }} />
              </Marco>
            );
          })}
        </AbsoluteFill>
      );
    }
    // final: collage desenfocado + pregunta
    return (
      <AbsoluteFill>
        <Fondo n={p.imgs[0]} f={f} />
        {p.imgs.slice(0, 3).map((s, k) => (
          <Marco key={k} style={{ left: 70 + k * 320, top: 470 + (k % 2) * 60, width: 300, height: 430, transform: `rotate(${(k - 1) * 6}deg) scale(${spring({ frame: Math.round((tc - k * 0.12) * fps), fps, config: { damping: 12 } })})` }}>
            <Img src={im(s)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </Marco>
        ))}
      </AbsoluteFill>
    );
  };

  const Comp: React.FC = () => {
    const f = useCurrentFrame();
    const { fps } = useVideoConfig();
    const t = f / FPS;
    let i = 0; P.forEach((p, k) => { if (t >= p.t) i = k; });
    const p = P[i];
    const tc = t - p.t;
    const k = i === 0 ? 1 : interpolate(tc, [0, 0.32], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
    const enTrans = k < 1;
    // estilo de entrada del plano nuevo
    let estilo: React.CSSProperties = {};
    if (enTrans) {
      if (p.trans === 'zoom') estilo = { transform: `scale(${1.35 - 0.35 * k})`, opacity: Math.min(1, k * 2) };
      if (p.trans === 'barrido') estilo = { clipPath: `polygon(${130 - 160 * k}% 0, 100% 0, 100% 100%, ${100 - 160 * k}% 100%)` };
      if (p.trans === 'deslizar') estilo = { transform: `translateX(${(1 - k) * 1080 * (i % 2 ? 1 : -1)}px)`, filter: `blur(${(1 - k) * 14}px)` };
      if (p.trans === 'glitch') estilo = { transform: `translate(${(frac(f) - 0.5) * 60 * (1 - k)}px, ${(frac(f + 7) - 0.5) * 30 * (1 - k)}px)`, filter: `hue-rotate(${(1 - k) * 160}deg) saturate(${1 + (1 - k) * 2})` };
    }
    const flash = i > 0 && (p.trans === 'zoom' || p.trans === 'glitch') ? interpolate(tc, [0, 0.05, 0.25], [0, 0.7, 0], clamp) : 0;
    const velocidad = i > 0 ? interpolate(tc, [0, 0.4], [1, 0], clamp) : 0;
    const seed = Math.floor(f / 3);
    // rótulo
    const nota = p.nota ? spring({ frame: Math.round((tc - 0.3) * fps), fps, config: { damping: 9, stiffness: 160 } }) : 0;
    // presentador de palitos
    const fin = p.tipo === 'final';
    const salto = p.reac === 'salta' ? Math.abs(Math.sin(Math.min(tc, 1.2) * Math.PI * 2.5)) * 60 * Math.max(0, 1 - tc / 1.2) : 0;
    const entraFin = fin ? spring({ frame: Math.round(tc * fps), fps, config: { damping: 12 } }) : 0;
    const rig: Rig = {
      phase: 0, walk: 0, expr: p.reac === 'susto' ? 'scared' : p.reac ? 'alert' : 'neutral', eye: p.reac === 'susto' ? 1.5 : 1,
      blink: f % 91 < 4, torch: 0, frente: 1, lean: p.reac === 'susto' ? -0.3 : 0, obj: 'nada', mochila: false,
      aim: fin ? 1.2 : p.reac === 'senala' ? -2.35 + Math.sin(f / 6) * 0.08 : p.reac === 'salta' ? -1.9 : 1.25 + Math.sin(f / 20) * 0.05,
      brazoB: p.reac === 'salta' ? -1.2 : p.reac === 'susto' ? -1.6 : 1.9,
    };
    const mx = fin ? interpolate(entraFin, [0, 1], [900, 540]) : 905;
    const my = fin ? 1700 : 1720 - salto;
    const ms = fin ? interpolate(entraFin, [0, 1], [0.62, 1.15]) : 0.62;
    const prev = i > 0 ? P[i - 1] : null;
    return (
      <AbsoluteFill style={{ background: '#05060a', overflow: 'hidden' }}>
        <svg width={0} height={0} style={{ position: 'absolute' }}>
          <defs>
            <radialGradient id="cabezaG" cx="0.62" cy="0.35" r="0.75"><stop offset="0" stopColor="#ffffff" /><stop offset="0.55" stopColor="#e9ecf1" /><stop offset="1" stopColor="#a9b2c0" /></radialGradient>
            <linearGradient id="sombraG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#25304a" /><stop offset="1" stopColor="#25304a" stopOpacity="0" /></linearGradient>
            <filter id="tinta" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves={2} seed={Math.floor(f / 4)} /><feDisplacementMap in="SourceGraphic" scale={3.2} /></filter>
            <filter id="contorno"><feMorphology in="SourceAlpha" operator="dilate" radius={7} result="d" /><feFlood floodColor="#fff" /><feComposite in2="d" operator="in" /><feMerge><feMergeNode /><feMergeNode in="SourceGraphic" /></feMerge></filter>
          </defs>
        </svg>
        {prev && enTrans && <VistaPlano p={prev} i={i - 1} tc={t - prev.t} f={f} fps={fps} />}
        <AbsoluteFill style={estilo}><VistaPlano p={p} i={i} tc={tc} f={f} fps={fps} /></AbsoluteFill>
        {/* líneas de velocidad en cada cambio */}
        {velocidad > 0.05 && (
          <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
            {Array.from({ length: 46 }).map((_, j) => {
              const a = (j / 46) * Math.PI * 2; const r0 = 520 + frac(j + seed) * 240;
              return <line key={j} x1={540 + Math.cos(a) * r0} y1={1000 + Math.sin(a) * r0} x2={540 + Math.cos(a) * 1600} y2={1000 + Math.sin(a) * 1600} stroke="#fff" strokeWidth={6 + frac(j) * 10} opacity={0.55 * velocidad} />;
            })}
          </svg>
        )}
        <AbsoluteFill style={{ background: '#fff', opacity: flash }} />
        {/* degradados para legibilidad */}
        <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(0,0,0,.75) 0%, rgba(0,0,0,0) 22%, rgba(0,0,0,0) 78%, rgba(0,0,0,.8) 100%)' }} />
        {/* rótulo grande */}
        {p.nota && (
          <div style={{ position: 'absolute', left: 50, top: fin ? 1000 : 1440, transform: `rotate(-4deg) scale(${nota})`, transformOrigin: 'left center' }}>
            <div style={{ display: 'inline-block', background: ACENTO, border: `7px solid ${TINTA}`, boxShadow: `12px 12px 0 ${TINTA}`, padding: '6px 26px 2px' }}>
              <div style={{ font: `400 104px/1 ${BEBAS}`, color: TINTA, letterSpacing: 2 }}>{p.nota[0]}</div>
            </div>
            {p.nota[1] && <div style={{ display: 'block', width: 'fit-content', marginTop: 10, marginLeft: 26, background: TINTA, color: '#fff', font: `900 34px ${POP}`, padding: '6px 18px', transform: 'rotate(2deg)' }}>{p.nota[1]}</div>}
          </div>
        )}
        {/* presentador */}
        <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
          <g filter="url(#contorno)"><g filter="url(#tinta)"><Muneco r={rig} x={mx} y={my} s={ms} f={f} /></g></g>
          {fin && entraFin > 0.6 && [0, 1, 2].map((q) => {
            const s = spring({ frame: Math.round((tc - 0.5 - q * 0.2) * fps), fps, config: { damping: 10 } });
            return <text key={q} x={mx - 140 + q * 140} y={my - 420 - (q % 2) * 60} fontFamily="Bebas Neue" fontSize={150} fill={ACENTO} stroke={TINTA} strokeWidth={6} paintOrder="stroke"
              transform={`rotate(${(q - 1) * 14} ${mx - 140 + q * 140} ${my - 460}) translate(0,${(1 - s) * 60})`} opacity={s}>?</text>;
          })}
        </svg>
        {/* acabado */}
        <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0, mixBlendMode: 'overlay', opacity: 0.25 }}>
          <filter id="grano"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={1} seed={f % 50} /><feColorMatrix type="saturate" values="0" /></filter>
          <rect width={1080} height={1920} filter="url(#grano)" />
        </svg>
        <AbsoluteFill style={{ boxShadow: 'inset 0 0 200px 30px rgba(0,0,0,.7)' }} />
        <div style={{ position: 'absolute', top: 70, left: 50 }}>
          <div style={{ background: '#e0202e', color: '#fff', font: `900 32px ${POP}`, padding: '6px 18px', border: `4px solid ${TINTA}`, transform: 'rotate(-2deg)' }}>{cfg.etiqueta ?? 'NOTICIAS ANIME'}</div>
        </div>
        <Subtitulos />
        <div style={{ position: 'absolute', bottom: 150, width: '100%', textAlign: 'center', font: `800 36px/1.15 ${POP}`, color: 'rgba(255,255,255,.9)', textShadow: '0 2px 8px rgba(0,0,0,.95), 0 0 2px #000' }}>{MARCA_ANIME}</div>
        <div style={{ position: 'absolute', bottom: 108, width: '100%', textAlign: 'center', font: `700 20px ${POP}`, color: 'rgba(255,255,255,.5)' }}>{cfg.credito}</div>
        <AbsoluteFill style={{ background: '#000', opacity: interpolate(f, [0, 8], [1, 0], clamp) }} />
        <Sequence from={Math.round(cfg.T.lead * FPS)}><Audio src={staticFile(`${cfg.carpeta}/${cfg.voz}`)} /></Sequence>
        <Audio src={staticFile(`${cfg.carpeta}/${cfg.musica}`)} volume={(fx) => VOL_MUSICA * interpolate(fx, [0, 15, duracion - 30, duracion], [0, 1, 1, 0], clamp)} />
      </AbsoluteFill>
    );
  };
  return { Comp, duracion };
};
