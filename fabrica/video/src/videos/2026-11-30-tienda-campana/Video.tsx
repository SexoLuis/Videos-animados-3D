/**
 * La «tienda de campaña» de la mañana (2026-11-30) — 35 s
 * Protagonista: El Godín (duerme hasta con corbata). Secundarios: Vale (su pareja), Don Chema.
 * Metáfora sin nada explícito: el cerebro apaga al guardia «noradrenalina» y un glóbulo rojo plomero revisa la tubería.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage, Cam, ip, lin, pop, shake, rnd, INK, SW, Video, PlanoDef } from '../../lib/base';
import { Persona, CabezaPersona, REPARTO } from '../../lib/Reparto';
import { Cerebro } from '../../lib/Cuerpo';
import { Hormona, Cifra, BurbujaSueno, CamaPareja, Zzz } from '../../lib/Utileria';
import tiempos from './tiempos.json';

export const TOTAL = 1080;
const P = { stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const };
const GODIN = REPARTO.oficinista, VALE = REPARTO.deportista, CHEMA = REPARTO.abuelo;

/** Glóbulo rojo plomero: disco rojo con gorra azul, ojitos y llave inglesa */
const Plomero: React.FC<{ x: number; y: number; s?: number; pulgar?: boolean; susto?: boolean; golpea?: number }> = ({ x, y, s = 1, pulgar = false, susto = false, golpea = 0 }) => {
  const f = useCurrentFrame();
  const g = Math.sin(f / 3) * 25 * golpea;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={0} cy={0} rx={90} ry={78} fill="#e8453a" {...P} />
      <ellipse cx={0} cy={6} rx={46} ry={34} fill="#c8352a" />
      <ellipse cx={-36} cy={-40} rx={20} ry={10} fill="#fff" opacity={0.4} />
      <g transform="translate(0,-20)">
        {[-24, 24].map((ex) => (
          <g key={ex}>
            <ellipse cx={ex} cy={0} rx={15} ry={susto ? 22 : 18} fill="#fff" {...P} strokeWidth={4} />
            <circle cx={ex} cy={susto ? -2 : 4} r={susto ? 6 : 8} fill={INK} />
          </g>
        ))}
      </g>
      <path d={susto ? 'M-12,24 Q0,12 12,24 Q0,34 -12,24 Z' : 'M-20,18 Q0,36 20,18'} fill={susto ? '#7a2030' : 'none'} stroke={INK} strokeWidth={5} strokeLinecap="round" />
      <path d="M-70,-56 Q-70,-110 0,-110 Q70,-110 70,-56 Z" fill="#3f7fe0" {...P} />
      <path d="M40,-58 L110,-52 L104,-40 L40,-44 Z" fill="#3f7fe0" {...P} strokeWidth={4} />
      {/* llave inglesa */}
      <g transform={`translate(-100,10) rotate(${-30 + g})`}>
        <rect x={-10} y={-10} width={20} height={110} rx={8} fill="#c8ccd8" {...P} strokeWidth={4} />
        <path d="M-26,-10 L-26,-46 L-8,-46 L-8,-26 L8,-26 L8,-46 L26,-46 L26,-10 Z" fill="#c8ccd8" {...P} strokeWidth={4} />
      </g>
      {pulgar && (
        <g transform="translate(100,-10)">
          <circle r={24} fill="#e8453a" {...P} strokeWidth={4} />
          <rect x={-8} y={-56} width={18} height={40} rx={9} fill="#e8453a" {...P} strokeWidth={4} />
        </g>
      )}
    </g>
  );
};

/** Despertador de campanas que tiembla cuando suena */
const Despertador: React.FC<{ x: number; y: number; s?: number; suena?: boolean }> = ({ x, y, s = 1, suena = false }) => {
  const f = useCurrentFrame();
  const [sx, sy] = suena ? shake(f, 8, 4) : [0, 0];
  return (
    <g transform={`translate(${x + sx},${y + sy}) scale(${s}) rotate(${suena ? Math.sin(f * 1.7) * 8 : 0})`}>
      {[-1, 1].map((k) => <circle key={k} cx={k * 70} cy={-100} r={40} fill="#ffd23f" {...P} />)}
      <rect x={-8} y={-150} width={16} height={40} fill={INK} />
      <circle r={110} fill="#e8453a" {...P} />
      <circle r={86} fill="#fff6e6" {...P} strokeWidth={4} />
      <line x1={0} y1={0} x2={0} y2={-56} stroke={INK} strokeWidth={10} strokeLinecap="round" />
      <line x1={0} y1={0} x2={40} y2={14} stroke={INK} strokeWidth={8} strokeLinecap="round" />
      {[-1, 1].map((k) => <rect key={'p' + k} x={k * 60 - 10} y={96} width={20} height={34} rx={8} fill={INK} />)}
      {suena && [0, 1, 2].map((k) => <path key={'v' + k} d={`M${150 + k * 26},${-60 - k * 10} q20,30 0,60`} fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.5 + 0.5 * Math.sin(f + k)} />)}
    </g>
  );
};

/** Tubería que baja desde el cerebro, con válvula y glóbulos deslizándose */
const Tuberia: React.FC<{ abierta: number }> = ({ abierta }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <path d="M540,760 L540,1100 Q540,1200 640,1200 L760,1200 Q860,1200 860,1300 L860,1800" fill="none" stroke={INK} strokeWidth={130} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M540,760 L540,1100 Q540,1200 640,1200 L760,1200 Q860,1200 860,1300 L860,1800" fill="none" stroke="#8a90a8" strokeWidth={112} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M520,760 L520,1100" stroke="#fff" strokeOpacity={0.3} strokeWidth={14} />
      {abierta > 0.05 && Array.from({ length: 8 }).map((_, k) => {
        const p = ((f * 1.8 * abierta + k * 12.5) % 100) / 100;
        const L1 = 340, L2 = 220, L3 = 500, tot = L1 + L2 + L3;
        const d = p * tot;
        const [x, y] = d < L1 ? [540, 760 + d] : d < L1 + L2 ? [540 + (d - L1) * (320 / L2), 1200] : [860, 1200 + (d - L1 - L2)];
        return (
          <g key={k} transform={`translate(${x},${y})`} opacity={abierta}>
            <ellipse rx={36} ry={30} fill="#e8453a" {...P} strokeWidth={4} />
            <ellipse rx={16} ry={12} fill="#c8352a" />
            <circle cx={-10} cy={-8} r={5} fill="#fff" /><circle cx={10} cy={-8} r={5} fill="#fff" />
          </g>
        );
      })}
      {/* válvula */}
      <g transform={`translate(540,950) rotate(${abierta * 270})`}>
        <circle r={70} fill="none" stroke={INK} strokeWidth={26} />
        <circle r={70} fill="none" stroke="#e8453a" strokeWidth={16} />
        <line x1={-70} y1={0} x2={70} y2={0} stroke={INK} strokeWidth={14} /><line x1={0} y1={-70} x2={0} y2={70} stroke={INK} strokeWidth={14} />
        <circle r={20} fill="#c8ccd8" {...P} strokeWidth={4} />
      </g>
    </g>
  );
};

/** Pareja en la cama: Godín a la izquierda (duerme con corbata), Vale a la derecha */
const Cama: React.FC<{ g: any; v: any; gInc?: number; vInc?: number; gBrazos?: any; encima?: React.ReactNode; hora?: number; vale?: boolean }> = ({ g, v, gInc = 0, vInc = 0, gBrazos, encima, hora = 2, vale = true }) => (
  <CamaPareja hora={hora} cobija="#3f8f8a"
    personas={<>
      {vale && <Persona r={VALE} x={720} y={1090} s={0.8} cabeza={v} inclina={vInc} brazoI={{ e: [-210, 220], m: [-140, 300] }} brazoD={{ e: [210, 220], m: [140, 300] }} />}
      <Persona r={GODIN} x={380} y={1080} s={0.82} cabeza={g} inclina={gInc} brazoI={gBrazos?.i ?? { e: [-230, 220], m: [-150, 300] }} brazoD={gBrazos?.d ?? { e: [230, 220], m: [150, 300] }} />
    </>}
    encima={encima} />
);

// =============== planos ===============
const P1: React.FC = () => { // La "tienda de campaña" de la mañana no viene de un sueño picante.
  const f = useCurrentFrame();
  const burbuja = pop(f, 10);
  const tacha = lin(f, [62, 78], [0, 1]);
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={ip(f, [0, 125], [480, 520])} cy={ip(f, [0, 125], [960, 880])} s={ip(f, [0, 125], [1.15, 1.3])}>
        <Cama g={{ boca: 'sonrisa', dormido: true }} gInc={-8} v={{ boca: 'sonrisa', dormido: true }} vInc={-10}
          encima={<>
            <Zzz x={420} y={700} />
            <g opacity={burbuja}>
              <BurbujaSueno x={620} y={560} s={0.8 * burbuja} desdeX={430} desdeY={780}>
                {f < 62 ? (
                  <g transform="rotate(-10)">
                    {/* chile picante */}
                    <path d="M-80,-20 C-40,-70 60,-60 90,20 C100,60 60,70 30,40 C0,10 -40,10 -80,-20 Z" fill="#e8453a" {...P} />
                    <path d="M-80,-20 C-100,-40 -110,-60 -90,-80" fill="none" stroke="#3a8a2a" strokeWidth={12} strokeLinecap="round" />
                  </g>
                ) : (
                  <g>
                    {/* lo que de verdad sueña: una hoja de cálculo aburrida */}
                    <rect x={-110} y={-80} width={220} height={160} rx={10} fill="#e8f4e8" {...P} />
                    {[0, 1, 2, 3].map((r) => <line key={r} x1={-110} x2={110} y1={-40 + r * 40} y2={-40 + r * 40} stroke="#7ab07a" strokeWidth={4} />)}
                    {[0, 1].map((c) => <line key={c} x1={-40 + c * 80} x2={-40 + c * 80} y1={-80} y2={80} stroke="#7ab07a" strokeWidth={4} />)}
                  </g>
                )}
                {f >= 62 && f < 95 && (
                  <g opacity={1 - tacha * 0.6}>
                    <path d="M-80,-20 C-40,-70 60,-60 90,20 C100,60 60,70 30,40 C0,10 -40,10 -80,-20 Z" fill="#e8453a" {...P} transform="translate(0,0) scale(0.6)" />
                  </g>
                )}
                <g opacity={tacha}>
                  <line x1={-120} y1={-100} x2={120} y2={100} stroke="#e8453a" strokeWidth={18} strokeLinecap="round" opacity={f < 95 ? 1 : 0} />
                </g>
              </BurbujaSueno>
            </g>
          </>} />
      </Cam>
    </Stage>
  );
};

const P2: React.FC = () => { // Pasa durante el sueño REM, la fase de los sueños, de tres a cinco veces cada noche.
  const f = useCurrentFrame();
  const mov = Math.sin(f * 1.3) * 18;
  const n = f < 146 ? 0 : f < 162 ? 3 : f < 178 ? 4 : 5;
  return (
    <Stage fondo="noche">
      <Cam cx={540} cy={ip(f, [0, 100], [1000, 1100])} s={ip(f, [0, 100], [1.4, 1.0])}>
        <g transform="translate(540,1120) scale(1.6)">
          <CabezaPersona r={GODIN} boca="sonrisa" dormido />
          {/* ojos moviéndose bajo los párpados (REM) */}
          {[-54, 54].map((ex) => <ellipse key={ex} cx={ex + mov} cy={-36} rx={16} ry={10} fill={GODIN.pielS} opacity={0.7} />)}
        </g>
        {/* luna que cruza el cielo */}
        <g transform={`translate(${ip(f, [0, 175], [160, 920])},${860 - Math.sin(lin(f, [0, 175], [0, Math.PI])) * 90})`}>
          <circle r={60} fill="#fff2c0" {...P} /><circle cx={24} cy={-14} r={52} fill="#2a3a66" />
        </g>
        {n > 0 && <Cifra x={540} y={1600} texto={String(n)} s={0.9 * pop(f, n === 3 ? 146 : n === 4 ? 162 : 178)} />}
      </Cam>
    </Stage>
  );
};

const P3: React.FC = () => { // En esa fase, el cerebro apaga un freno químico, la noradrenalina, y la sangre fluye libre hacia abajo.
  const f = useCurrentFrame();
  const apaga = ip(f, [40, 60], [0, 1]);
  const abierta = ip(f, [140, 170], [0, 1]);
  return (
    <Stage fondo="ciruela">
      <Cam cx={ip(f, [0, 130, 205], [540, 600, 700])} cy={ip(f, [0, 130, 205], [930, 1020, 1100])} s={ip(f, [0, 130, 205], [1.0, 0.92, 0.95])}>
        <Tuberia abierta={abierta} />
        <g transform="translate(540,640) scale(0.7)"><Cerebro ojos={apaga > 0.5 ? 'feliz' : 'normal'} boca="sonrisa" audifonos mira={[1, 0.5]} /></g>
        {/* guardia noradrenalina: con casco, se va a dormir */}
        <Hormona x={760 + apaga * 120} y={ip(f, [60, 90], [960, 1080])} s={0.7} c="#e8453a" acc="casco" ojos={apaga > 0.5 ? 'cerrados' : 'enojo'} boca={apaga > 0.5 ? 'o' : 'plana'}
          rot={apaga * 70} brazos={apaga > 0.5 ? [40, -40] : [-80, 80]} />
        {apaga > 0.6 && <Zzz x={880} y={940} s={0.8} />}
        {/* barrera que se levanta */}
        <g transform={`translate(420,960) rotate(${-apaga * 80})`}>
          <rect x={0} y={-16} width={260} height={32} rx={12} fill="#fff" {...P} />
          {[40, 120, 200].map((x) => <rect key={x} x={x} y={-16} width={36} height={32} fill="#e8453a" />)}
        </g>
      </Cam>
    </Stage>
  );
};

const P4: React.FC = () => { // Es como una revisión de mantenimiento automática, sueñes lo que sueñes.
  const f = useCurrentFrame();
  const sueño = Math.floor(f / 30) % 3;
  return (
    <Stage fondo="ciruela">
      <Cam cx={600} cy={1150} s={ip(f, [0, 145], [1.1, 1.0])}>
        <Tuberia abierta={1} />
        <Plomero x={ip(f, [0, 30], [1200, 680])} y={1060} s={0.8} golpea={1} />
        {[0, 1, 2].map((k) => {
          const a = pop(f, 30 + k * 25);
          return <g key={k} transform={`translate(${240},${980 + k * 150}) scale(${a})`}>
            <rect x={-40} y={-40} width={80} height={80} rx={14} fill="#fff" {...P} />
            <path d="M-22,0 L-6,18 L26,-20" fill="none" stroke="#3a9a3a" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
          </g>;
        })}
        {/* sueñes lo que sueñes: burbuja que cambia */}
        <BurbujaSueno x={330} y={800} s={0.55} desdeX={540} desdeY={900}>
          {sueño === 0 && <g><ellipse rx={90} ry={50} fill="#6ec8ff" {...P} /><path d="M80,0 L130,-40 L130,40 Z" fill="#6ec8ff" {...P} /><circle cx={-40} cy={-10} r={8} fill={INK} /></g>}
          {sueño === 1 && <g><circle r={70} fill="#ffb04a" {...P} /><path d="M-60,-40 L-40,-100 L-10,-60 M60,-40 L40,-100 L10,-60" fill="#ffb04a" {...P} /><circle cx={-24} cy={-10} r={8} fill={INK} /><circle cx={24} cy={-10} r={8} fill={INK} /></g>}
          {sueño === 2 && <g><rect x={-90} y={-60} width={180} height={120} rx={10} fill="#e8f4e8" {...P} />{[0, 1, 2].map((r) => <line key={r} x1={-90} x2={90} y1={-20 + r * 30} y2={-20 + r * 30} stroke="#7ab07a" strokeWidth={4} />)}</g>}
        </BurbujaSueno>
      </Cam>
    </Stage>
  );
};

const P5: React.FC = () => { // Por eso pasa a los veinte años y a los ochenta.
  const f = useCurrentFrame();
  return (
    <Stage fondo="noche">
      <Cam cx={540} cy={1000} s={ip(f, [0, 95], [0.95, 1.05])}>
        {[0, 1].map((k) => {
          const x = k ? 790 : 290;
          const r = k ? CHEMA : GODIN;
          return (
            <g key={k} opacity={pop(f, k ? 55 : 0)}>
              <rect x={x - 230} y={1180} width={460} height={420} rx={30} fill="#3f6fae" {...P} />
              <rect x={x - 230} y={1180} width={460} height={60} rx={20} fill="#f4f1ea" {...P} strokeWidth={5} />
              <Persona r={r} x={x} y={1080} s={0.62} cabeza={{ boca: 'sonrisa', dormido: true }} inclina={k ? 8 : -8} />
              <Plomero x={x + 150} y={1420} s={0.5} pulgar />
              <Cifra x={x} y={780} texto={k ? '80' : '20'} s={0.75} />
            </g>
          );
        })}
      </Cam>
    </Stage>
  );
};

const P6: React.FC = () => { // Y al despertar, la alarma te agarra justo en plena revisión.
  const f = useCurrentFrame();
  const suena = f > 30;
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={ip(f, [0, 60, 125], [800, 540, 600])} cy={ip(f, [0, 60, 125], [1000, 920, 1050])} s={ip(f, [0, 60, 125], [1.4, 1.2, 1.1])}>
        <Cama hora={0.3} g={suena ? { boca: 'o', cejas: 'arriba', mira: [1, -0.3] } : { boca: 'sonrisa', dormido: true }} gInc={0}
          v={{ boca: 'sonrisa', dormido: true }} vInc={-10}
          encima={<>
            <Despertador x={920} y={1000} s={0.6} suena={suena} />
            {f > 70 && <Plomero x={480} y={1330} s={0.55} susto />}
            {f > 70 && <path d="M520,1190 L520,1230 M520,1250 L520,1256" stroke="#ffd23f" strokeWidth={14} strokeLinecap="round" />}
          </>} />
      </Cam>
    </Stage>
  );
};

const P7: React.FC = () => { // Así que no es lo que tu pareja piensa: es tu plomería haciendo pruebas. (+ remate)
  const f = useCurrentFrame();
  const camara = f > 120;
  return (
    <Stage fondo="noche" bokeh={false}>
      <Cam cx={ip(f, [0, 120, 180], [580, 560, 420])} cy={ip(f, [0, 180], [930, 860])} s={ip(f, [0, 120, 180], [1.15, 1.15, 1.5])}>
        <Cama hora={0.4}
          g={{ boca: camara ? 'culpable' : 'ondulada', cejas: camara ? 'preocupado' : 'arriba', rubor: 1, sudor: camara ? 0 : 1, mira: camara ? [0, 0] : [1, 0] }}
          v={{ boca: 'culpable', cejas: 'picaro', mira: [-1, 0.4] }}
          gBrazos={{ i: { e: [-160, 200], m: [-40, 260], mano: 'puño' }, d: { e: [160, 200], m: [40, 260], mano: 'puño' } }}
          encima={<>
            {/* almohada abrazada */}
            <g transform="translate(380,1290)">
              <path d="M-150,-60 Q-155,-100 -100,-96 L100,-96 Q155,-100 150,-60 L152,50 Q155,96 100,92 L-100,92 Q-155,96 -152,50 Z" fill="#f0f0f6" {...P} />
            </g>
            <Plomero x={ip(f, [40, 60], [560, 560])} y={ip(f, [40, 60], [1500, 1240])} s={0.55 * pop(f, 40)} pulgar />
          </>} />
      </Cam>
    </Stage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [130, P2, 'zoom'], [350, P3, 'empuje'], [560, P4, 'barrido'], [695, P5, 'iris'], [790, P6, 'destello'], [905, P7, 'barrido'],
];
const CLAVES = ['erección', 'picante', 'REM', 'cinco', 'freno', 'noradrenalina', 'abajo', 'mantenimiento', 'ochenta', 'alarma', 'plomería'];

export const Componente: React.FC = () => <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />;
