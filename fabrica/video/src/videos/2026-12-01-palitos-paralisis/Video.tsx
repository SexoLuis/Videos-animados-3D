/**
 * PRUEBA estilo «caricatura tipo palitos» — La parálisis del sueño (2026-12-01), ~37 s, vertical.
 * Cómic oscuro: el personaje de cabeza blanca despierta sin poder moverse; una sombra en la puerta… que resulta ser un abrigo.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { ip, lin, pop, shake, Video, PlanoDef } from '../../lib/base';
import { PStage, PCam, Oscuridad, Polvo, CabezaPalito, Palito, Pasillo, RecamaraOscura, CamaAcostado, Sombra, Alerta, Ondas, Humo, TINTA, hash, flicker } from '../../palitos/Palitos';
import tiempos from './tiempos.json';

export const TOTAL = 1116;
const st = { stroke: TINTA, strokeWidth: 6, strokeLinejoin: 'round' as const };
// cabeza del acostado en la recámara
const HX = 360, HY = 1180;

/** Abrigo colgado en la puerta (lo que en realidad era la «sombra») */
const Abrigo: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <circle cx={0} cy={-560} r={14} fill="#8a7040" stroke={TINTA} strokeWidth={4} />
    <path d="M-90,-540 Q0,-600 90,-540 L130,-120 L-130,-120 Z" fill="#2a2a30" {...st} />
    <path d="M0,-560 L-40,-470 L0,-300 L40,-470 Z" fill="#1a1a20" {...st} strokeWidth={4} />
    <ellipse cx={0} cy={-610} rx={70} ry={30} fill="#3a3a44" {...st} />
  </g>
);

const P1: React.FC = () => { // Despertar sin poder moverte tiene nombre: parálisis del sueño.
  const f = useCurrentFrame();
  const ojos = f > 20;
  const mira: [number, number] = [Math.sin(f / 6) * 0.9, -0.3];
  return (
    <PStage>
      <PCam cx={ip(f, [0, 140], [540, HX + 60])} cy={ip(f, [0, 140], [1000, HY - 40])} s={ip(f, [0, 140], [0.95, 1.7])}>
        <RecamaraOscura>
          <CamaAcostado hx={HX} hy={HY} expr={ojos ? 'alerta' : 'dormido'} mirada={ojos ? mira : undefined} respira={0.6} />
        </RecamaraOscura>
        <Oscuridad luces={[{ tipo: 'cono', x: 790, y: 500, ang: 128, largo: 1100, abre: 22, fuerza: 0.75 }, { tipo: 'punto', x: 790, y: 490, r: 260, fuerza: 0.8 }]} calido="#9fc0ff" />
        <Polvo x0={300} y0={500} w={500} h={800} />
        {ojos && <Alerta x={HX - 40} y={HY - 220} s={pop(f, 22) * 0.9} />}
      </PCam>
    </PStage>
  );
};

const P2: React.FC = () => { // Pasa cuando una parte del sueño REM sigue activa aunque tú ya despertaste.
  const f = useCurrentFrame();
  return (
    <PStage bg="#4361ee">
      <PCam cx={540} cy={1060} s={ip(f, [0, 150], [1.1, 1.25])}>
        {/* cabeza grande: mitad despierta (luz de luna) y mitad en el sueño (estrellas y remolinos) */}
        <g transform="translate(540,1080) scale(3.4)">
          <CabezaPalito expr="alerta" mirada={[Math.sin(f / 5), 0]} luzDesde={1} />
        </g>
        {Array.from({ length: 14 }).map((_, i) => {
          const a = (i / 14) * Math.PI * 2 + f / 60;
          const r = 380 + Math.sin(f / 10 + i) * 30;
          return <path key={i} transform={`translate(${540 + Math.cos(a) * r},${1080 + Math.sin(a) * r * 0.8}) rotate(${f * 2 + i * 20})`} d="M0,-14 L4,-4 L14,0 L4,4 L0,14 L-4,4 L-14,0 L-4,-4 Z" fill="#c8d4ff" opacity={0.7} />;
        })}
        <path d={`M140,${780 + Math.sin(f / 9) * 10} q100,-80 200,0 t200,0 t200,0 t200,0`} fill="none" stroke="#8aa0e0" strokeWidth={8} opacity={0.5} />
        <path d={`M140,${1400 + Math.cos(f / 9) * 10} q100,80 200,0 t200,0 t200,0 t200,0`} fill="none" stroke="#8aa0e0" strokeWidth={8} opacity={0.5} />
        <Oscuridad luces={[{ tipo: 'punto', x: 760, y: 980, r: 700, fuerza: 0.85 }]} opacidad={0.7} calido="#9fc0ff" />
      </PCam>
    </PStage>
  );
};

const P3: React.FC = () => { // En esa fase, tu cerebro apaga los músculos para que no actúes tus sueños... y se le olvida encenderlos.
  const f = useCurrentFrame();
  const baja = ip(f, [40, 60], [0, 1]);
  const intenta = f > 140 ? Math.abs(Math.sin(f / 4)) * 0.15 : 0;
  const lv = Math.min(1, baja) - intenta;
  const fl = flicker(f, 3);
  return (
    <PStage>
      <PCam cx={540} cy={ip(f, [0, 210], [1000, 960])} s={ip(f, [0, 210], [1.0, 1.25])}>
        <Pasillo vy={700} fluo={fl} />
        {/* caja de fusibles en la pared */}
        <g transform="translate(540,1080)">
          <rect x={-230} y={-300} width={460} height={600} rx={20} fill="#5a6270" {...st} strokeWidth={8} />
          <rect x={-200} y={-270} width={400} height={540} rx={12} fill="#2a2e36" {...st} />
          {Array.from({ length: 6 }).map((_, i) => (
            <g key={i} transform={`translate(${-130 + (i % 3) * 130},${-140 + Math.floor(i / 3) * 260})`}>
              <rect x={-40} y={-80} width={80} height={160} rx={10} fill="#14161a" {...st} strokeWidth={4} />
              <rect x={-26} y={-60 + lv * 80} width={52} height={40} rx={8} fill={lv > 0.5 ? '#6a2a2a' : '#c8d0dc'} {...st} strokeWidth={4} />
              <circle cx={0} cy={-100} r={8} fill={lv > 0.5 ? '#3a1010' : '#7eff8a'} />
            </g>
          ))}
          {f > 40 && f < 70 && Array.from({ length: 8 }).map((_, k) => <line key={k} x1={0} y1={0} x2={Math.cos(k) * (60 + (f - 40) * 6)} y2={Math.sin(k) * (60 + (f - 40) * 6)} stroke="#fff3c0" strokeWidth={5} opacity={1 - (f - 40) / 30} />)}
        </g>
        <Oscuridad luces={[{ tipo: 'cono', x: 1100, y: 1700, ang: -125, largo: 1300, abre: 18 }, { tipo: 'punto', x: 540, y: 520, r: 300 * fl, fuerza: 0.7 }]} />
        <Polvo x0={300} y0={700} w={600} h={900} />
      </PCam>
    </PStage>
  );
};

const P4: React.FC = () => { // Por eso solo puedes mover los ojos y respirar.
  const f = useCurrentFrame();
  const vaho = ((f % 40) / 40);
  return (
    <PStage>
      <PCam cx={HX + 20} cy={HY - 60} s={2.2} ruido={0.6}>
        <RecamaraOscura>
          <CamaAcostado hx={HX} hy={HY} expr="alerta" mirada={[Math.sin(f / 4) * 1.2, Math.cos(f / 7) * 0.4]} respira={1.4} sudor />
        </RecamaraOscura>
        {/* vaho al respirar */}
        <ellipse cx={HX + 90 + vaho * 60} cy={HY - 80 - vaho * 40} rx={20 + vaho * 40} ry={12 + vaho * 20} fill="#cfe0ff" opacity={(1 - vaho) * 0.35} />
        <Oscuridad luces={[{ tipo: 'cono', x: 790, y: 500, ang: 128, largo: 1100, abre: 22, fuerza: 0.75 }]} calido="#9fc0ff" />
      </PCam>
    </PStage>
  );
};

const P5: React.FC = () => { // Y en la mayoría de los episodios aparecen alucinaciones: muchos sienten una presencia en el cuarto.
  const f = useCurrentFrame();
  const aparece = lin(f, [40, 90], [0, 1]);
  const [sx, sy] = shake(f, aparece * 4, 2);
  return (
    <PStage>
      <PCam cx={ip(f, [0, 175], [520, 360])} cy={ip(f, [0, 175], [1000, 1040])} s={ip(f, [0, 175], [1.0, 1.15])}>
        <RecamaraOscura>
          <Humo x={60} y={1150} w={500} o={aparece * 0.6} />
          <g transform={`translate(${sx},${sy})`}>
            <CamaAcostado hx={HX + 300} hy={HY + 80} expr="miedo" mirada={[-1, -0.6]} respira={2} sudor />
          </g>
        </RecamaraOscura>
        <Sombra x={210} y={1160} s={1.0} o={aparece} brazos={lin(f, [100, 175], [0, 1])} />
        <Oscuridad luces={[{ tipo: 'cono', x: 790, y: 500, ang: 120, largo: 1200, abre: 22, fuerza: 0.65 }]} calido="#9fc0ff" />
        {/* copia de la sombra por encima de la luz para que "absorba" la luz, con ojos encima */}
        <Sombra x={210} y={1160} s={1.0} o={aparece * 0.85} brazos={lin(f, [100, 175], [0, 1])} />
        {aparece > 0.5 && <Ondas x={HX + 260} y={HY - 60} s={1} c="#ffb0b0" />}
      </PCam>
    </PStage>
  );
};

const P6: React.FC = () => { // No es peligroso y suele pasar rápido. Si te pasa seguido, consulta al médico.
  const f = useCurrentFrame();
  const luz = ip(f, [10, 40], [0, 1]);
  const sombra = 1 - lin(f, [10, 50], [0, 1]);
  const sienta = ip(f, [60, 90], [0, 1]);
  return (
    <PStage>
      <PCam cx={540} cy={1040} s={ip(f, [0, 165], [1.05, 1.15])}>
        <RecamaraOscura>
          <Humo x={60} y={1150} w={500} o={sombra * 0.6} />
          {sienta < 0.5 ? (
            <CamaAcostado hx={HX + 300} hy={HY + 80} expr="miedo" mirada={[-1, -0.6]} respira={1} sudor />
          ) : (
            <g>
              <CamaAcostado hx={HX + 300} hy={HY + 80} respira={0} vacia />
              <Palito x={560} y={1380} s={0.9} expr="alivio" sudor turn={0.3} />
            </g>
          )}
          {/* lámpara de buró */}
          <rect x={890} y={1180} width={160} height={300} fill="#3a2a20" {...st} />
          <path d="M910,1060 L1030,1060 L1000,980 L940,980 Z" fill={luz > 0.5 ? '#ffe8a8' : '#6a6050'} {...st} />
          <rect x={960} y={1060} width={20} height={120} fill={TINTA} />
        </RecamaraOscura>
        <Sombra x={210} y={1160} s={1.0} o={sombra} />
        <Oscuridad luces={[{ tipo: 'punto', x: 970, y: 1020, r: 900 * luz + 1, fuerza: 0.95 }, { tipo: 'cono', x: 790, y: 500, ang: 120, largo: 1100, abre: 22, fuerza: 0.6 }]} opacidad={0.8 - luz * 0.25} />
      </PCam>
    </PStage>
  );
};

const P7: React.FC = () => { // La sombra no es un fantasma: es tu cerebro, medio dormido. (+ remate)
  const f = useCurrentFrame();
  // 0-50: se revela que la «sombra» era el abrigo en la puerta · 50-130: el personaje mira el abrigo y luego a cámara · 130+: parpadean unos ojos en lo oscuro
  const revela = ip(f, [0, 40], [0, 1]);
  const ojosFinal = f > 150;
  return (
    <PStage>
      <PCam cx={ip(f, [0, 60, 176], [300, 420, 520])} cy={ip(f, [0, 176], [1000, 980])} s={ip(f, [0, 60, 176], [1.2, 1.1, 1.45])}>
        <RecamaraOscura>
          <Abrigo x={210} y={1160} />
          <Palito x={600} y={1380} s={0.9} expr={f > 80 ? 'neutral' : 'alerta'} turn={f < 80 ? -0.8 : 0} />
        </RecamaraOscura>
        <Sombra x={210} y={1160} s={1.0} o={1 - revela} />
        <Oscuridad luces={[{ tipo: 'punto', x: 970, y: 1020, r: ip(f, [120, 150], [900, 300]), fuerza: 0.9 }, { tipo: 'cono', x: 790, y: 500, ang: 120, largo: 1100, abre: 22, fuerza: 0.6 }]} opacidad={ip(f, [120, 150], [0.55, 0.85])} />
        {ojosFinal && [-26, 26].map((dx) => <ellipse key={dx} cx={120 + dx} cy={700} rx={12} ry={(f % 40) < 4 ? 1 : 7} fill="#fff3c0" />)}
      </PCam>
    </PStage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [140, P2, 'zoom'], [290, P3, 'fundido'], [500, P4, 'zoom'], [600, P5, 'fundido'], [775, P6, 'destello'], [940, P7, 'fundido'],
];
const CLAVES = ['parálisis', 'REM', 'músculos', 'encenderlos', 'ojos', 'alucinaciones', 'presencia', 'peligroso', 'médico', 'fantasma', 'dormido'];

export const Componente: React.FC = () => <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />;
