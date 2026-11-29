import React from 'react';
import { AbsoluteFill, Audio, Sequence, interpolate, Easing, staticFile, useCurrentFrame, useVideoConfig, delayRender, continueRender } from 'remotion';
import '@fontsource/poppins/700.css';
import '@fontsource/poppins/800.css';
import '@fontsource/bangers/400.css';
import { Plano, PlanoDatos, PantallaDatos, Imagenes } from './Plano';
import { TINTA, hash, Accesorio } from './Palito';
import { FUENTE, FUENTE_TITULO } from './Utileria';

export type Palabra = { w: string; start: number; end: number };
export type Datos = {
  slug: string; titulo: string; acento?: string; marca?: string; etiqueta?: string; protagonista?: Accesorio[]; pantalla?: PantallaDatos;
  planos: PlanoDatos[]; claves?: string[]; palabras: Palabra[]; duracion: number; audio?: string;
  imagenes?: Imagenes; tono?: number; reparto?: Accesorio[][]; hora?: 'dia' | 'tarde' | 'noche';
};

/** Espera a que todas las imágenes de referencia estén decodificadas antes de pintar (evita fotogramas vacíos). */
const usePrecarga = (imgs?: Imagenes) => {
  const [h] = React.useState(() => (imgs && Object.keys(imgs).length ? delayRender('imagenes') : null));
  React.useEffect(() => {
    if (h === null || !imgs) return;
    Promise.all(Object.values(imgs).map((i) => { const im = new Image(); im.src = staticFile(i.src); return im.decode().catch(() => undefined); })).then(() => continueRender(h));
  }, [h, imgs]);
};
export const FPS = 30;
export const totalFrames = (d: Datos) => Math.ceil((d.duracion + 2.0) * FPS);
const norm = (w: string) => w.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9ñ]/g, '');

/** Inicio (en fotogramas) de cada plano: justo antes de su primera palabra. */
export const tiemposPlanos = (d: Datos) => {
  const total = totalFrames(d);
  let idx = 0;
  const inicios = d.planos.map((p, i) => {
    const w = d.palabras[Math.min(idx, d.palabras.length - 1)];
    idx += p.texto.trim().split(/\s+/).length;
    return i === 0 ? 0 : Math.max(0, Math.round((w.start - 0.1) * FPS));
  });
  return inicios.map((a, i) => ({ desde: a, hasta: i + 1 < inicios.length ? inicios[i + 1] : total }));
};

type Trozo = { palabras: (Palabra & { i: number })[]; desde: number; hasta: number };
const trozos = (pal: Palabra[]): Trozo[] => {
  const out: Trozo[] = []; let cur: (Palabra & { i: number })[] = [];
  pal.forEach((p, i) => {
    cur.push({ ...p, i });
    if (/[.,!?;:…]$/.test(p.w) || cur.length >= 3 || (i + 1 < pal.length && pal[i + 1].start - p.end > 0.35)) { out.push({ palabras: cur, desde: cur[0].start, hasta: p.end }); cur = []; }
  });
  if (cur.length) out.push({ palabras: cur, desde: cur[0].start, hasta: cur[cur.length - 1].end });
  return out.map((t, i) => ({ ...t, hasta: i + 1 < out.length ? out[i + 1].desde : t.hasta + 0.8 }));
};

/** Subtítulos arriba (zona libre de arte), letra gruesa blanca con contorno; la clave en ámbar cálido. */
const Subtitulos: React.FC<{ palabras: Palabra[]; claves: string[]; f: number }> = ({ palabras, claves, f }) => {
  const s = f / FPS;
  const lista = React.useMemo(() => trozos(palabras), [palabras]);
  const t = lista.find((x) => s >= x.desde - 0.05 && s < x.hasta);
  if (!t) return null;
  const k = interpolate(s - t.desde, [0, 0.12], [0.86, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.back(2)) });
  const cl = claves.map(norm);
  return (
    <div style={{ position: 'absolute', top: 250, width: '100%', display: 'flex', justifyContent: 'center', flexWrap: 'wrap', padding: '0 60px', boxSizing: 'border-box', transform: `scale(${k})` }}>
      {t.palabras.map((p) => {
        const dicha = s >= p.start - 0.03, activa = dicha && s < p.end + 0.05, clave = cl.includes(norm(p.w));
        return <span key={p.i} style={{ fontFamily: FUENTE, fontWeight: 800, fontSize: 76, margin: '0 17px', lineHeight: 1.15,
          color: clave && dicha ? '#ffd690' : '#f4f6fb', opacity: dicha ? 1 : 0.55, WebkitTextStroke: `14px ${TINTA}`, paintOrder: 'stroke fill',
          textShadow: '0 6px 10px rgba(0,0,0,.6)', display: 'inline-block', transform: `scale(${activa ? 1.07 : 1})` }}>{p.w}</span>;
      })}
    </div>
  );
};

/** Acabado de cómic: papel/mugre (multiply), trama de puntos, gradación azul, grano animado y viñeta. */
const Acabado: React.FC<{ f: number }> = ({ f }) => (
  <AbsoluteFill style={{ pointerEvents: 'none' }}>
    <AbsoluteFill style={{ backgroundImage: `url(${staticFile('texturas/papel.png')})`, backgroundSize: '1080px 1920px', mixBlendMode: 'multiply', opacity: 0.28 }} />
    <AbsoluteFill style={{ backgroundImage: 'radial-gradient(circle, #000 1.3px, transparent 1.7px)', backgroundSize: '9px 9px', opacity: 0.07 }} />
    <AbsoluteFill style={{ background: '#ffe2b0', mixBlendMode: 'soft-light', opacity: 0.18 }} />
    <AbsoluteFill style={{ backgroundImage: `url(${staticFile('texturas/grano.png')})`, backgroundPosition: `${Math.floor(hash(f) * 512)}px ${Math.floor(hash(f * 3) * 512)}px`, mixBlendMode: 'overlay', opacity: 0.2 }} />
    <AbsoluteFill style={{ background: 'radial-gradient(ellipse 80% 66% at 50% 52%, transparent 62%, rgba(0,0,0,.38) 100%)' }} />
  </AbsoluteFill>
);

export const Video: React.FC<{ datos: Datos | null; conAudio?: boolean }> = ({ datos, conAudio = true }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  usePrecarga(datos?.imagenes);
  if (!datos) return <AbsoluteFill style={{ background: '#000' }} />;
  const acento = datos.acento ?? '#ff5e8a';
  const total = totalFrames(datos);
  const tiempos = tiemposPlanos(datos);
  const claves = datos.claves ?? [];
  const prota = datos.protagonista ?? ['mochila'];
  const entrada = interpolate(f, [0, 8], [1, 0], { extrapolateRight: 'clamp' });
  const salida = interpolate(f, [total - 14, total], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <AbsoluteFill style={{ background: '#04050c' }}>
      {datos.planos.map((p, i) => {
        const { desde, hasta } = tiempos[i];
        const dur = Math.max(1, hasta - desde);
        return (
          <Sequence key={i} from={desde} durationInFrames={dur}>
            <Corte tr={p.transicion}>
              {(lf) => <Plano p={p} f={lf} dur={dur} acento={acento} fps={fps} idx={i} prota={prota} pantallaBase={datos.pantalla} sem={i * 7 + 3} imgs={datos.imagenes} tono={datos.tono ?? 0} reparto={datos.reparto} horaVideo={datos.hora} />}
            </Corte>
          </Sequence>
        );
      })}
      <Acabado f={f} />
      <div style={{ position: 'absolute', top: 120, width: '100%', display: 'flex', justifyContent: 'center' }}>
        <div style={{ background: acento, color: TINTA, fontFamily: FUENTE_TITULO, fontSize: 48, letterSpacing: 3, padding: '4px 26px 0', border: `5px solid ${TINTA}`,
          transform: 'rotate(-2deg)', boxShadow: `6px 6px 0 ${TINTA}` }}>{datos.etiqueta ?? 'NOTICIAS OTAKU'}</div>
      </div>
      <Subtitulos palabras={datos.palabras} claves={claves} f={f} />
      {datos.marca && <div style={{ position: 'absolute', bottom: 56, left: 60, right: 60, textAlign: 'center', fontFamily: FUENTE, fontWeight: 700, fontSize: datos.marca.length > 28 ? 34 : 40, lineHeight: 1.2,
        color: 'rgba(244,246,251,.85)', WebkitTextStroke: `6px ${TINTA}`, paintOrder: 'stroke fill' }}>{datos.marca}</div>}
      <AbsoluteFill style={{ background: '#000', opacity: Math.max(entrada, salida), pointerEvents: 'none' }} />
      {conAudio && datos.audio && <Audio src={staticFile(datos.audio)} />}
    </AbsoluteFill>
  );
};

/** Corte entre planos: por defecto corte seco; opcional destello o barrido. */
const Corte: React.FC<{ tr?: string; children: (f: number) => React.ReactNode }> = ({ tr = 'corte', children }) => {
  const f = useCurrentFrame();
  const e = interpolate(f, [0, 8], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) });
  const tx = tr === 'barrido' ? (1 - e) * 1080 : tr === 'barrido_izq' ? -(1 - e) * 1080 : 0;
  const flash = tr === 'destello' ? interpolate(f, [0, 7], [0.85, 0], { extrapolateRight: 'clamp' }) : 0;
  const op = tr === 'fundido' ? interpolate(f, [0, 10], [0, 1], { extrapolateRight: 'clamp' }) : 1;
  return <AbsoluteFill style={{ transform: `translateX(${tx}px)`, opacity: op }}>
    {children(f)}
    {flash > 0 && <AbsoluteFill style={{ background: '#fff4d6', opacity: flash }} />}
  </AbsoluteFill>;
};
