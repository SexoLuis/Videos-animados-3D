/**
 * Planos sin personaje que comparten las dos versiones del video «entrecerrar los ojos»
 * (barbudo cartoon y chico lentes). Cada versión pasa su propio lienzo (Fondo).
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Cam, ip, pop, shake, INK } from '../../lib/base';
import { Cifra } from '../../lib/Utileria';
import { CamaraCaja, OjoCorte, OjoFrente, Retina, VistaPOV } from '../../lib/Vista';

export type Lienzo = React.FC<{ tono: 'calido' | 'rosa' | 'azul' | 'lila' | 'verde' | 'calle'; children: React.ReactNode }>;

/** Destellitos que giran alrededor de un punto */
export const Destellos: React.FC<{ x: number; y: number; r?: number; n?: number; desde?: number; c?: string }> = ({ x, y, r = 220, n = 6, desde = 0, c = '#ffd23f' }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: n }).map((_, k) => {
        const a = (k / n) * Math.PI * 2 + f / 22;
        const s = pop(f, desde + k * 3) * (0.5 + 0.15 * Math.sin(f / 4 + k));
        return <path key={k} transform={`translate(${x + Math.cos(a) * r},${y + Math.sin(a) * r * 0.8}) scale(${s})`} d="M0,-30 L8,-8 L30,0 L8,8 L0,30 L-8,8 L-30,0 L-8,-8 Z" fill={c} stroke={INK} strokeWidth={4} />;
      })}
    </g>
  );
};

export const crearComunes = (L: Lienzo, piel: string, pielS: string, iris: string) => {
  /** «y no es tu imaginación»: vista propia, entrecerrado = nítido; al abrir, se vuelve borroso */
  const POVImaginacion: React.FC = () => {
    const f = useCurrentFrame();
    const a = ip(f, [16, 30], [0.32, 1]);
    const blur = ip(f, [16, 34], [0, 10]);
    const [sx, sy] = shake(f, f > 16 && f < 30 ? 6 : 0);
    return (
      <L tono="calle">
        <g transform={`translate(${sx},${sy})`}>
          <Cam cx={540} cy={960} s={ip(f, [0, 56], [1.15, 1.0])}><VistaPOV blur={blur} a={a} /></Cam>
        </g>
      </L>
    );
  };

  /** «funciona igual que una cámara antigua» */
  const Camara: React.FC = () => {
    const f = useCurrentFrame();
    // 0-50 plano general · 50-108 la cámara se acerca al agujerito y viaja al árbol de cabeza
    return (
      <L tono="calido">
        <Cam cx={ip(f, [0, 50, 108], [560, 470, 860])} cy={ip(f, [0, 50, 108], [1120, 1080, 1090])} s={ip(f, [0, 50, 108], [0.98, 1.9, 2.2])}>
          <CamaraCaja t={ip(f, [14, 50], [0, 1])} />
        </Cam>
      </L>
    );
  };

  /** «la luz se enfoca antes de llegar a la retina» */
  const CorteMiopia: React.FC = () => {
    const f = useCurrentFrame();
    // sigue a los rayos: entra por la córnea y viaja hasta el punto de foco y la retina
    return (
      <L tono="rosa">
        <Cam cx={ip(f, [0, 40, 85], [440, 600, 680])} cy={1050} s={ip(f, [0, 40, 85], [1.15, 1.15, 1.35])}>
          <OjoCorte a={1} rayos={ip(f, [0, 18], [0, 1])} piel={piel} iris={iris} />
          {f > 40 && <circle cx={640} cy={1050} r={44 + Math.sin(f / 4) * 6} fill="none" stroke={INK} strokeWidth={6} strokeDasharray="12 10" opacity={pop(f, 40)} />}
          {f > 52 && <path d={`M650,1000 Q720,880 800,${1000 - 40 * pop(f, 52)}`} fill="none" stroke={INK} strokeWidth={7} strokeDasharray="14 10" opacity={pop(f, 52)} />}
        </Cam>
      </L>
    );
  };

  /** «y todo se ve borroso»: vista propia sin entrecerrar */
  const POVBorroso: React.FC = () => {
    const f = useCurrentFrame();
    return (
      <L tono="calle">
        <Cam cx={540} cy={960} s={ip(f, [0, 50], [1.0, 1.12])}><VistaPOV blur={11} a={1} /></Cam>
      </L>
    );
  };

  /** «haces la abertura más pequeña»: macro del ojo de frente */
  const Macro: React.FC = () => {
    const f = useCurrentFrame();
    return (
      <L tono="rosa">
        <Cam cx={540} cy={1060} s={ip(f, [0, 66], [1.45, 1.6])}>
          <OjoFrente x={540} y={1060} s={1} entre={ip(f, [6, 46], [0, 0.78])} piel={piel} pielS={pielS} iris={iris} />
        </Cam>
      </L>
    );
  };

  /** «solo entra la luz del centro, la que viene más derechita» */
  const CorteEntrecerrado: React.FC = () => {
    const f = useCurrentFrame();
    const a = ip(f, [6, 50], [1, 0.34]);
    return (
      <L tono="rosa">
        <Cam cx={ip(f, [0, 50, 102], [360, 380, 560])} cy={1050} s={ip(f, [0, 50, 102], [1.35, 1.3, 1.05])}>
          <OjoCorte a={a} piel={piel} iris={iris} />
          {f > 56 && <g opacity={pop(f, 56)}><circle cx={360} cy={1050} r={30} fill="none" stroke="#3fd07a" strokeWidth={8} /></g>}
        </Cam>
      </L>
    );
  };

  /** «y la mancha borrosa se encoge»: la imagen en la retina se enfoca */
  const RetinaEnfoca: React.FC = () => {
    const f = useCurrentFrame();
    const b = ip(f, [6, 46], [12, 0]);
    return (
      <L tono="rosa">
        <Cam cx={540} cy={1080} s={ip(f, [0, 67], [1.05, 1.25])} r={ip(f, [0, 67], [-4, 2])}>
          <Retina x={540} y={1080} blur={b} />
          {f > 46 && <Cifra x={760} y={760} texto="✓" s={0.7 * pop(f, 46)} />}
          {f > 46 && <Destellos x={480} y={1080} r={180} desde={46} />}
        </Cam>
      </L>
    );
  };

  return { POVImaginacion, Camara, CorteMiopia, POVBorroso, Macro, CorteEntrecerrado, RetinaEnfoca };
};
