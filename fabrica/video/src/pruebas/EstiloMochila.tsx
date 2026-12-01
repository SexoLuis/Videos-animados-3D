/**
 * PRUEBA de estilo (referencia del usuario, 1-dic-2026): personaje blanco de cabeza redonda, trazo fino,
 * sobre fondo de paisaje pintado tipo anime con profundidad de campo (fondo desenfocado con CSS blur).
 */
import React from 'react';
import { AbsoluteFill, registerRoot, Composition, useCurrentFrame } from 'remotion';

const K = '#141414';
const rnd = (i: number) => { const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); };

const Nube: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {[[0, 0, 90], [-110, 30, 70], [110, 25, 75], [-200, 60, 50], [200, 60, 55], [50, -50, 70], [-60, -30, 60]].map(([cx, cy, r], i) => (
      <circle key={i} cx={cx} cy={cy} r={r} fill="#ffffff" />
    ))}
    <ellipse cx={0} cy={80} rx={250} ry={30} fill="#d6e8f6" />
    {[[-110, 60, 50], [100, 62, 50]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill="#e4eef8" />)}
  </g>
);

const Hoja: React.FC<{ x: number; y: number; r: number; s: number; c: string }> = ({ x, y, r, s, c }) => (
  <path transform={`translate(${x},${y}) rotate(${r}) scale(${s})`} d="M0,0 C14,-10 34,-10 52,0 C34,10 14,10 0,0 Z M52,0 l10,0" fill={c} stroke={c} strokeWidth={1} />
);

/** Fondo pintado (va desenfocado) */
const Fondo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="cielo" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2f8fe0" /><stop offset="0.55" stopColor="#7cc4f4" /><stop offset="1" stopColor="#cfeafc" />
        </linearGradient>
        <radialGradient id="sol" cx="0.15" cy="0.08" r="0.6"><stop offset="0" stopColor="#ffffff" stopOpacity="0.95" /><stop offset="1" stopColor="#ffffff" stopOpacity="0" /></radialGradient>
        <linearGradient id="mar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a9be0" /><stop offset="1" stopColor="#1f5fb0" /></linearGradient>
        <linearGradient id="roca" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#a87a52" /><stop offset="1" stopColor="#d8a878" /></linearGradient>
      </defs>
      <rect width={1080} height={1300} fill="url(#cielo)" />
      <rect width={1080} height={1300} fill="url(#sol)" />
      <Nube x={120 + f * 0.15} y={380} s={1.1} />
      <Nube x={820 - f * 0.1} y={760} s={1.3} />
      <Nube x={340} y={980} s={0.7} />
      <Nube x={980} y={1120} s={0.6} />
      {/* montes lejanos */}
      <path d="M-20,1190 Q120,1080 260,1110 Q380,1140 470,1200 L470,1230 L-20,1230 Z" fill="#6f9a86" />
      <path d="M-20,1210 Q160,1150 300,1170 Q420,1190 520,1230 L-20,1240 Z" fill="#4f8a62" />
      <rect y={1222} width={1080} height={420} fill="url(#mar)" />
      {Array.from({ length: 40 }).map((_, i) => <rect key={i} x={rnd(i) * 1080} y={1240 + rnd(i + 3) * 380} width={20 + rnd(i + 5) * 60} height={3} fill="#cfe8ff" opacity={0.5} />)}
      {/* carretera con curva y valla */}
      <path d="M-40,1400 Q300,1300 700,1330 Q1000,1350 1120,1420 L1120,1920 L-40,1920 Z" fill="#8a8a8e" />
      <path d="M-40,1450 Q300,1360 700,1390 Q1000,1410 1120,1480 L1120,1920 L-40,1920 Z" fill="#5c5c62" />
      <path d="M200,1600 Q420,1450 760,1460" fill="none" stroke="#f4f4f4" strokeWidth={30} opacity={0.85} />
      <path d="M-40,1360 Q320,1280 700,1300 Q1000,1316 1120,1380" fill="none" stroke="#c8c8cc" strokeWidth={18} />
      {Array.from({ length: 9 }).map((_, i) => { const x = -20 + i * 140; return <rect key={i} x={x} y={1300 + Math.abs(x - 500) * 0.06} width={14} height={90} fill="#b8b8bc" />; })}
      {/* acantilado con musgo */}
      <path d="M-20,700 Q60,720 120,900 Q190,1100 260,1420 L320,1700 L-20,1760 Z" fill="url(#roca)" />
      {Array.from({ length: 30 }).map((_, i) => <path key={'g' + i} d={`M${rnd(i + 9) * 200},${760 + rnd(i + 11) * 900} l${30 + rnd(i) * 60},${-10 - rnd(i + 2) * 30} l${-10},${60 + rnd(i + 3) * 60} Z`} fill='#8a5e3a' opacity={0.5} />)}
      {Array.from({ length: 140 }).map((_, i) => <Hoja key={'m' + i} x={rnd(i) * 230 + (rnd(i + 1) * 900 > 500 ? 30 : 0)} y={720 + rnd(i + 1) * 950} r={rnd(i + 2) * 360} s={0.6 + rnd(i + 4)} c={['#4f9a3a', '#7ac44a', '#3a7a2e', '#9ad84a'][i % 4]} />)}
      {/* matorrales del frente */}
      {Array.from({ length: 70 }).map((_, i) => <Hoja key={i} x={rnd(i + 20) * 1080} y={1720 + rnd(i + 30) * 220} r={rnd(i) * 360} s={0.9 + rnd(i + 7)} c={i % 3 ? '#2a3a22' : '#4a6a2a'} />)}
    </svg>
  );
};

/** Ramas del primer plano (nítidas, con hojas negras de sombra y hojas iluminadas) */
const Ramas: React.FC = () => {
  const f = useCurrentFrame();
  const hojas = Array.from({ length: 240 }).map((_, i) => {
    const t = rnd(i + 100);
    const x = 200 + t * 900 + (rnd(i + 200) - 0.5) * 160;
    const y = -20 + Math.pow(t, 1.6) * 520 * rnd(i + 300) + (x > 900 ? rnd(i + 400) * 380 : 0);
    const sombra = rnd(i + 500) < 0.38;
    const c = sombra ? '#111511' : ['#8fbf2a', '#5f9a26', '#3f7a22', '#b8d84a'][Math.floor(rnd(i + 600) * 4)];
    return { x, y, r: rnd(i + 700) * 360 + Math.sin(f / 20 + i) * 4, s: 1.2 + rnd(i + 800) * 1.4, c, sombra };
  });
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
      {hojas.filter((h) => h.sombra).map((h, i) => <Hoja key={'s' + i} {...h} />)}
      {hojas.filter((h) => !h.sombra).map((h, i) => <Hoja key={'l' + i} {...h} />)}
    </svg>
  );
};

/** El personaje: cabeza blanca redonda, trazo fino, sombra gris suave, mochila de viaje */
const Viajero: React.FC = () => {
  const f = useCurrentFrame();
  const resp = Math.sin(f / 14) * 4;
  const parp = (f % 90) < 4 ? 0.15 : 1;
  const L = { stroke: K, strokeWidth: 3.5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
      <g transform={`translate(540,${1330 + resp}) scale(1.2)`}>
        {/* saco de dormir enrollado y mochila */}
        <path d="M-200,40 Q-210,-10 -150,-20 L150,-20 Q210,-10 200,40 Q200,80 150,90 L-150,90 Q-200,80 -200,40 Z" fill="#2c3f78" {...L} />
        <path d="M-196,36 q16,-24 34,0 q-12,22 -28,6" fill="none" stroke="#1a2650" strokeWidth={4} />
        <path d="M-120,10 Q0,-6 120,10" fill="none" stroke="#3e55a0" strokeWidth={8} opacity={0.7} />
        <path d="M-130,60 L-150,460 Q0,480 150,460 L130,60 Z" fill="#7a4428" {...L} />
        {/* torso */}
        <path d="M-130,90 Q-128,44 -80,36 L80,36 Q128,44 130,90 L118,520 L-118,520 Z" fill="#f4f4f4" {...L} />
        <path d="M70,40 Q128,44 130,90 L118,520 L80,520 Q96,300 70,40 Z" fill="#d6d6d6" />
        <path d="M130,90 Q160,300 150,500 L116,500" fill="#e2e2e2" {...L} />
        
        <path d="M-40,60 L-14,66 M14,66 L40,60" fill="none" stroke={K} strokeWidth={2.5} />
        {/* cuello */}
        <path d="M-22,-10 L-24,40 Q0,50 24,40 L22,-10 Z" fill="#e8e8e8" {...L} />
        {/* tirantes con red */}
        {[-1, 1].map((sg) => (
          <g key={sg}>
            <path d={`M${sg * 90},40 Q${sg * 120},50 ${sg * 112},120 L${sg * 100},300 Q${sg * 90},330 ${sg * 70},320 L${sg * 62},140 Q${sg * 60},70 ${sg * 90},40 Z`} fill="#8e8e92" {...L} />
            <path d={`M${sg * 98},240 L${sg * 70},250 L${sg * 72},320 L${sg * 98},310 Z`} fill="#c8c8cc" {...L} strokeWidth={2.5} />
            {[0, 1, 2, 3].map((k) => <path key={k} d={`M${sg * 98},${252 + k * 16} L${sg * 72},${262 + k * 16}`} stroke={K} strokeWidth={1.2} />)}
          </g>
        ))}
        {/* brazo que agarra el tirante */}
        <path d="M-128,96 Q-160,140 -150,300 Q-146,380 -120,330 Q-112,260 -100,210 L-70,160 L-96,130 Z" fill="#f4f4f4" {...L} />
        <path d="M-92,150 Q-60,120 -50,150 Q-46,200 -70,230 Q-100,250 -112,210 Z" fill="#f4f4f4" {...L} />
        <path d="M-70,150 Q-58,166 -60,196" fill="none" stroke={K} strokeWidth={2.5} />
        {/* cabeza */}
        <g transform={`translate(0,-170) rotate(${Math.sin(f / 30) * 2})`}>
          <circle r={170} fill="#ffffff" />
          <path d="M-170,0 A170,170 0 0 0 60,160 Q-120,140 -150,-60 Q-160,-30 -170,0 Z" fill="#dcdcdc" opacity={0.9} />
          <circle r={170} fill="none" {...L} />
          <path d="M-60,-150 Q-40,0 -50,150" fill="none" stroke="#c8c8c8" strokeWidth={1.5} />
          <path d="M-160,20 Q0,30 160,10" fill="none" stroke="#c8c8c8" strokeWidth={1.5} />
          <ellipse cx={-110} cy={20} rx={12} ry={28 * parp} fill={K} />
          <ellipse cx={40} cy={18} rx={12} ry={28 * parp} fill={K} />
          {/* mechón */}
          <path d={`M60,-150 Q110,-230 160,-200 Q130,-190 140,-170 Q200,-160 180,-60 Q150,-120 110,-120 Q120,-150 60,-150 Z`} fill="#ffffff" {...L} transform={`rotate(${Math.sin(f / 12) * 3},100,-150)`} />
          <path d="M120,-150 Q150,-120 160,-90" fill="none" stroke="#d0d0d0" strokeWidth={6} />
        </g>
      </g>
    </svg>
  );
};

const Escena: React.FC = () => (
  <AbsoluteFill style={{ background: '#7cc4f4' }}>
    <AbsoluteFill style={{ filter: 'blur(5px)', transform: 'scale(1.03)' }}><Fondo /></AbsoluteFill>
    <Viajero />
    <Ramas />
    <div style={{ position: 'absolute', bottom: 150, width: '100%', textAlign: 'center', fontFamily: 'Poppins, sans-serif', fontWeight: 800, fontSize: 40,
      color: 'rgba(255,255,255,.92)', WebkitTextStroke: '1.5px rgba(0,0,0,.55)', textShadow: '0 2px 8px rgba(0,0,0,.5)' }}>@CortoYCurioso</div>
  </AbsoluteFill>
);

registerRoot(() => <Composition id="Video" component={Escena} durationInFrames={90} fps={30} width={1080} height={1920} />);
