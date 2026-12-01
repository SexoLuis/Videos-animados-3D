/**
 * PRUEBA estilo «caricatura tipo palitos» — ¿Por qué sentimos que alguien nos mira? (2026-12-01), 35 s, vertical.
 */
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { ip, lin, pop, shake, Video, PlanoDef } from '../../lib/base';
import { PStage, PCam, Oscuridad, Polvo, CabezaPalito, Palito, Pasillo, Sombra, Alerta, Ondas, TINTA, hash, flicker, puntaLinterna } from '../../palitos/Palitos';
import { Cifra } from '../../lib/Utileria';
import tiempos from './tiempos.json';

export const TOTAL = 1050;
const st = { stroke: TINTA, strokeWidth: 6, strokeLinejoin: 'round' as const };

/** Cara de cómic con los ojos pixelados (mosaico), girada `turn` */
const CaraPixel: React.FC<{ x: number; y: number; s?: number; turn?: number }> = ({ x, y, s = 1, turn = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <CabezaPalito expr="neutral" turn={turn} />
      {[-1, 1].map((sg) => (
        <g key={sg} transform={`translate(${sg * 22 + turn * 34 - 15},${-24})`}>
          {Array.from({ length: 9 }).map((_, i) => (
            <rect key={i} x={(i % 3) * 10} y={Math.floor(i / 3) * 12} width={10} height={12}
              fill={['#1a1c22', '#5a606c', '#9aa0aa', '#2a2e36'][Math.floor(hash(i + sg * 9 + Math.floor(f / 8)) * 4)]} />
          ))}
        </g>
      ))}
    </g>
  );
};

/** Viñeta de cómic (panel) con borde grueso */
const Panel: React.FC<{ x: number; y: number; w: number; h: number; children?: React.ReactNode; bg?: string }> = ({ x, y, w, h, children, bg = '#d8dce4' }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} fill={bg} {...st} strokeWidth={10} />
    <g>{children}</g>
  </g>
);

/** Cuadro en la pared con un retrato (sus ojos siguen al personaje; al final guiña) */
const Retrato: React.FC<{ x: number; y: number; s?: number; mira?: number; guino?: boolean }> = ({ x, y, s = 1, mira = 0, guino = false }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-120} y={-160} width={240} height={320} fill="#6a4a2a" {...st} strokeWidth={8} />
    <rect x={-96} y={-136} width={192} height={272} fill="#2a3440" {...st} strokeWidth={4} />
    <ellipse cx={0} cy={-10} rx={60} ry={76} fill="#c8b090" {...st} strokeWidth={4} />
    <path d="M-70,90 Q0,40 70,90 L80,136 L-80,136 Z" fill="#3a2a40" {...st} strokeWidth={4} />
    {[-22, 22].map((ex) => (
      guino && ex > 0 ? <path key={ex} d={`M${ex - 10},-20 Q${ex},-12 ${ex + 10},-20`} stroke={TINTA} strokeWidth={4} fill="none" />
        : <g key={ex}><ellipse cx={ex} cy={-20} rx={10} ry={7} fill="#f4f0e0" stroke={TINTA} strokeWidth={3} /><circle cx={ex + mira * 5} cy={-20} r={4} fill={TINTA} /></g>
    ))}
    <path d="M-16,30 Q0,36 16,30" stroke={TINTA} strokeWidth={4} fill="none" />
  </g>
);

const P1: React.FC = () => { // Si sientes que alguien te mira, tu cerebro ya decidió que sí.
  const f = useCurrentFrame();
  const camina = f < 45;
  const ph = (f / 46) % 1;
  const p = { x: 540, y: 1650, s: 1.25, phase: ph, walk: camina ? 1 : 0, aim: -110 + (camina ? Math.sin(f / 9) * 10 : 0), torch: true, mochila: true, expr: (camina ? 'neutral' : 'alerta') as any, turn: camina ? 0 : ip(f, [45, 70], [0, -0.9]), sudor: !camina };
  const [lx, ly] = puntaLinterna(p);
  return (
    <PStage>
      <PCam cx={540} cy={ip(f, [0, 118], [1180, 1080])} s={ip(f, [0, 118], [0.95, 1.2])}>
        <Pasillo vy={760} fluo={flicker(f, 1)} />
        <Palito {...p} />
        <Oscuridad luces={[{ tipo: 'cono', x: lx, y: ly, ang: p.aim, largo: 1100, abre: 16 }, { tipo: 'punto', x: 540, y: 380, r: 260 * flicker(f, 1), fuerza: 0.6 }, { tipo: 'punto', x: 540, y: 1650 - 1.25 * 260, r: 420, fuerza: 0.55 }]} />
        <Polvo x0={300} y0={300} w={500} h={900} />
        {!camina && <Alerta x={540 - 30} y={1650 - 1.25 * 430} s={pop(f, 46)} />}
      </PCam>
    </PStage>
  );
};

const P2: React.FC = () => { // Un estudio de dos mil trece lo comprobó: cuando no se ve bien hacia dónde mira alguien, asumimos que nos mira a nosotros.
  const f = useCurrentFrame();
  return (
    <PStage bg="#ffd166">
      <PCam cx={540} cy={1060} s={ip(f, [0, 212], [1.0, 1.08])} ruido={0.5}>
        <rect x={-200} y={-200} width={1480} height={2400} fill="#ffd166" />
        {[[110, 520], [560, 520], [110, 1000], [560, 1000]].map(([x, y], i) => (
          <g key={i} opacity={pop(f, i * 8)}>
            <Panel x={x} y={y} w={410} h={440}>
              <CaraPixel x={x + 205} y={y + 220} s={1.6} turn={[-0.7, 0.6, 0.4, -0.5][i]} />
            </Panel>
          </g>
        ))}
        {f > 0 && <Cifra x={540} y={1640} texto="2013" s={0.8 * pop(f, 0)} />}
        {f > 110 && (
          <g>
            <Palito x={900} y={1700} s={0.6} expr="alerta" turn={-0.5} armUp={0} sudor />
            <Ondas x={860} y={1420} s={0.8} />
          </g>
        )}
      </PCam>
    </PStage>
  );
};

const P3: React.FC = () => { // Pixelaron los ojos de varias caras, y aunque estaban giradas, los participantes juraban que los veían de frente.
  const f = useCurrentFrame();
  const giro = ip(f, [10, 80], [0, 0.9]);
  return (
    <PStage bg="#06d6a0">
      <PCam cx={540} cy={1000} s={ip(f, [0, 205], [1.0, 1.15])}>
        <rect x={-200} y={-200} width={1480} height={2400} fill="#06d6a0" />
        <Panel x={90} y={480} w={900} h={760}>
          <CaraPixel x={540} y={860} s={3.4} turn={giro} />
        </Panel>
        {/* el participante, sudando: "me mira a mí" */}
        <Palito x={300} y={1720} s={0.85} expr="miedo" turn={0.5} armUp={f > 110 ? 1 : 0} sudor />
        <Ondas x={340} y={1300} s={1} />
        {f > 110 && <Alerta x={300} y={1260} s={pop(f, 110)} />}
      </PCam>
    </PStage>
  );
};

const P4: React.FC = () => { // ¿Por qué? Porque ignorar una mirada podía salir caro: podía ser una amenaza.
  const f = useCurrentFrame();
  const ph = (f / 46) % 1;
  const p = { x: 380, y: 1640, s: 0.9, phase: ph, walk: f < 80 ? 1 : 0, aim: -40, torch: true, mochila: true, expr: (f < 80 ? 'neutral' : 'miedo') as any, turn: f < 80 ? 0.4 : 0.9, sudor: f >= 80 };
  const [lx, ly] = puntaLinterna(p);
  return (
    <PStage bg="#7b2cbf">
      <PCam cx={ip(f, [0, 165], [440, 560])} cy={1340} s={ip(f, [0, 165], [1.3, 1.45])}>
        <rect x={-300} y={-300} width={1700} height={2400} fill="#7b2cbf" />
        <circle cx={820} cy={420} r={50} fill="#f4f0d8" />
        {/* árboles y arbustos en silueta */}
        {Array.from({ length: 6 }).map((_, i) => (
          <g key={i}>
            <rect x={-100 + i * 240} y={300} width={50} height={1400} fill="#1b4332" />
            {[0, 1, 2].map((k) => <path key={k} d={`M${-75 + i * 240},${500 + k * 200} l${(k % 2 ? 1 : -1) * 140},-80`} stroke="#1b4332" strokeWidth={18} strokeLinecap="round" />)}
          </g>
        ))}
        {Array.from({ length: 5 }).map((_, i) => <ellipse key={'b' + i} cx={100 + i * 230} cy={1560} rx={180} ry={110} fill="#2d6a4f" />)}
        <rect x={-300} y={1640} width={1700} height={600} fill="#40916c" />
        <Palito {...p} />
        <Oscuridad luces={[{ tipo: 'cono', x: lx, y: ly, ang: p.aim, largo: 1000, abre: 16 }, { tipo: 'punto', x: 820, y: 420, r: 260, fuerza: 0.6 }, { tipo: 'punto', x: 380, y: 1400, r: 380, fuerza: 0.5 }]} calido="#ffd690" />
        {/* ojos en los arbustos, encima de la oscuridad */}
        {[[860, 1500], [1000, 1460], [700, 1520]].map(([x, y], i) => f > 30 + i * 20 && (
          <g key={i}>{[-16, 16].map((dx) => <ellipse key={dx} cx={x + dx} cy={y} rx={9} ry={(f + i * 13) % 50 < 4 ? 1 : 6} fill="#fff3a0" />)}</g>
        ))}
      </PCam>
    </PStage>
  );
};

const P5: React.FC = () => { // Así que tu cerebro prefiere equivocarse a lo seguro.
  const f = useCurrentFrame();
  const sirena = f % 20 < 10;
  return (
    <PStage bg="#ef476f">
      <PCam cx={540} cy={1050} s={ip(f, [0, 95], [1.05, 1.15])}>
        <g transform="translate(540,1150) scale(3.2)"><CabezaPalito expr="alerta" sudor mirada={[Math.sin(f / 4), 0]} /></g>
        {/* sirena sobre la cabeza */}
        <g transform="translate(540,830)">
          <rect x={-60} y={-10} width={120} height={30} rx={8} fill="#2a2e36" {...st} />
          <path d="M-46,-10 Q-46,-90 0,-90 Q46,-90 46,-10 Z" fill={sirena ? '#ff4a3a' : '#7a2a24'} {...st} />
          {sirena && [-1, 1].map((sg) => <path key={sg} d={`M0,-50 L${sg * 400},-200 L${sg * 400},100 Z`} fill="#ff4a3a" opacity={0.18} />)}
        </g>
        {/* cosas inofensivas que disparan la alarma: un gato y un abrigo */}
        <g transform="translate(200,1650)">
          <path d="M-60,0 Q-60,-80 0,-80 Q60,-80 60,0 Z" fill="#000" />
          <path d="M-40,-80 L-30,-120 L-10,-84 M40,-80 L30,-120 L10,-84" fill="#000" />
          {[-16, 16].map((dx) => <ellipse key={dx} cx={dx} cy={-50} rx={6} ry={4} fill="#fff3a0" />)}
        </g>
        <path d="M880,1300 Q940,1260 1000,1300 L1030,1700 L850,1700 Z" fill="#000" />
      </PCam>
    </PStage>
  );
};

const P6: React.FC = () => { // Esa sensación en la nuca no es un sexto sentido... es un detector paranoico. (+ remate)
  const f = useCurrentFrame();
  // 0-80 camina y siente la nuca · 80-140 voltea al cuadro (nada) · 140-200 alivio y mira a cámara · 200+ el retrato le guiña
  const voltea = f > 80;
  const ph = (f / 46) % 1;
  const p = { x: 660, y: 1650, s: 1.1, phase: ph, walk: f < 80 ? 1 : 0, aim: voltea ? -160 : -100, torch: true, mochila: true,
    expr: (f < 80 ? 'alerta' : f < 140 ? 'miedo' : 'alivio') as any, turn: voltea && f < 140 ? -1 : f >= 140 ? 0 : 0.2, sudor: f < 140 };
  const [lx, ly] = puntaLinterna(p);
  return (
    <PStage>
      <PCam cx={ip(f, [0, 140, 255], [540, 480, 520])} cy={ip(f, [0, 255], [1150, 1080])} s={ip(f, [0, 140, 255], [1.0, 1.05, 1.3])}>
        <Pasillo vy={760} fluo={flicker(f, 5)} />
        <Retrato x={230} y={900} s={1.1} mira={voltea ? 1 : 0.6} guino={f > 210 && f < 235} />
        <Palito {...p} />
        <Oscuridad luces={[{ tipo: 'cono', x: lx, y: ly, ang: p.aim, largo: 1100, abre: 18 }, { tipo: 'punto', x: 540, y: 380, r: 260 * flicker(f, 5), fuerza: 0.6 }, { tipo: 'punto', x: 660, y: 1650 - 1.1 * 260, r: 400, fuerza: 0.5 }]} />
        <Polvo x0={200} y0={400} w={700} h={1000} />
        {f < 80 && <Alerta x={660 - 20} y={1650 - 1.1 * 430} s={0.8} o={0.5 + 0.5 * Math.sin(f / 4)} />}
      </PCam>
    </PStage>
  );
};

const PLANOS: PlanoDef[] = [
  [0, P1], [118, P2, 'destello'], [330, P3, 'zoom'], [535, P4, 'fundido'], [700, P5, 'zoom'], [795, P6, 'fundido'],
];
const CLAVES = ['mira', 'decidió', 'trece', 'nosotros', 'pixelaron', 'frente', 'amenaza', 'seguro', 'sexto', 'paranoico'];

export const Componente: React.FC = () => <Video planos={PLANOS} total={TOTAL} palabras={tiempos.palabras} claves={CLAVES} />;
