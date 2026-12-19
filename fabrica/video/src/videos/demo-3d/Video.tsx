/** Demo 3D (19-dic-2026): personaje caricatura en 3D con sombreado toon y contorno, y viaje dentro de un vaso sanguíneo. three.js + @remotion/three. */
import React, { useMemo } from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { MarcaDeAgua } from '../../lib/base';

export const TOTAL = 300;
const CORTE = 150;
const cl = (f: number, a: number[], b: number[], ease = Easing.inOut(Easing.cubic)) => interpolate(f, a, b, { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease });

const useGradiente = () => useMemo(() => {
  const d = new Uint8Array([90, 90, 90, 255, 170, 170, 170, 255, 255, 255, 255, 255]);
  const t = new THREE.DataTexture(d, 3, 1, THREE.RGBAFormat);
  t.minFilter = THREE.NearestFilter; t.magFilter = THREE.NearestFilter; t.needsUpdate = true;
  return t;
}, []);

/** Pieza toon con contorno (casco invertido) */
const T: React.FC<{ children: React.ReactElement; color: string; p?: [number, number, number]; r?: [number, number, number]; s?: [number, number, number]; borde?: number; grad: THREE.Texture; sombra?: boolean }> =
  ({ children, color, p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1], borde = 0.09, grad, sombra = true }) => (
    <group position={p} rotation={r} scale={s}>
      <mesh castShadow={sombra} receiveShadow>{children}<meshToonMaterial color={color} gradientMap={grad} /></mesh>
      {borde > 0 && <mesh scale={1 + borde}>{children}<meshBasicMaterial color="#1a1218" side={THREE.BackSide} /></mesh>}
    </group>
  );

const Diego3D: React.FC<{ f: number; grad: THREE.Texture }> = ({ f, grad }) => {
  // salto con anticipación y rebote
  const t = f - 62, dur = 22;
  let y = 0, sq = 0;
  if (t > -8 && t < 0) sq = -0.25 * Math.sin(((t + 8) / 8) * Math.PI / 2);
  else if (t >= 0 && t <= dur) { const u = t / dur; y = 1.3 * 4 * u * (1 - u); sq = 0.18 * (1 - 2 * u); }
  else if (t > dur && t < dur + 20) { const k = t - dur; sq = -0.25 * Math.exp(-k / 5) * Math.cos(k * 0.6); }
  const resp = Math.sin(f / 14);
  const saludo = Math.sin(f / 3.4);
  const PIEL = '#f0b48a', CHAM = '#3f7fe0', PELO = '#5a3218';
  return (
    <group position={[0, y, 0]} scale={[1 - sq * 0.6, 1 + sq, 1 - sq * 0.6]} rotation={[0, Math.sin(f / 40) * 0.15, 0]}>
      {/* piernas y tenis */}
      {[-1, 1].map((sg) => <group key={sg}>
        <T grad={grad} color="#2a3550" p={[sg * 0.27, 0.62, 0]}><capsuleGeometry args={[0.22, 0.6, 8, 16]} /></T>
        <T grad={grad} color="#f4f4f6" p={[sg * 0.27, 0.12, 0.1]} s={[1, 0.6, 1.5]}><sphereGeometry args={[0.26, 24, 16]} /></T>
      </group>)}
      {/* torso con chamarra y playera */}
      <group position={[0, 1.65, 0]} scale={[1, 1 + resp * 0.02, 1]}>
        <T grad={grad} color={CHAM}><capsuleGeometry args={[0.58, 0.7, 12, 24]} /></T>
        <T grad={grad} color="#f4f1ea" p={[0, 0.05, 0.5]} s={[1, 1, 0.4]} borde={0.04}><capsuleGeometry args={[0.24, 0.55, 8, 16]} /></T>
        <T grad={grad} color="#ff5a5a" p={[0, 0.05, 0.61]} s={[1, 1, 0.3]} borde={0.08}><sphereGeometry args={[0.13, 20, 16]} /></T>
      </group>
      {/* brazo izquierdo (abajo) */}
      <group position={[-0.68, 2.05, 0]} rotation={[0, 0, -0.25 + Math.sin(f / 14) * 0.04]}>
        <T grad={grad} color={CHAM} p={[0, -0.42, 0]}><capsuleGeometry args={[0.17, 0.6, 8, 16]} /></T>
        <T grad={grad} color={PIEL} p={[0, -0.92, 0]}><sphereGeometry args={[0.2, 20, 16]} /></T>
      </group>
      {/* brazo derecho saludando */}
      <group position={[0.68, 2.05, 0]} rotation={[0, 0, 2.5 + saludo * 0.35]}>
        <T grad={grad} color={CHAM} p={[0, -0.42, 0]}><capsuleGeometry args={[0.17, 0.6, 8, 16]} /></T>
        <T grad={grad} color={PIEL} p={[0, -0.92, 0]}><sphereGeometry args={[0.22, 20, 16]} /></T>
      </group>
      {/* cabeza */}
      <group position={[0, 2.85, 0]} rotation={[Math.sin(f / 18) * 0.05, 0, Math.sin(f / 22) * 0.08]}>
        <T grad={grad} color={PIEL}><sphereGeometry args={[0.66, 40, 32]} /></T>
        {[-1, 1].map((sg) => <group key={sg}>
          <T grad={grad} color={PIEL} p={[sg * 0.66, 0, 0]} s={[0.6, 1, 1]}><sphereGeometry args={[0.16, 16, 12]} /></T>
          {/* ojos grandes */}
          <T grad={grad} color="#ffffff" p={[sg * 0.24, 0.08, 0.54]} s={[1, 1.2, 0.6]} borde={0.1}><sphereGeometry args={[0.17, 24, 16]} /></T>
          <mesh position={[sg * 0.24 + Math.sin(f / 30) * 0.02, 0.07, 0.66]}><sphereGeometry args={[0.085, 16, 12]} /><meshBasicMaterial color="#2a1a10" /></mesh>
          <mesh position={[sg * 0.24 - 0.03, 0.11, 0.73]}><sphereGeometry args={[0.03, 8, 8]} /><meshBasicMaterial color="#ffffff" /></mesh>
          {/* cejas y cachetes */}
          <T grad={grad} color={PELO} p={[sg * 0.25, 0.36 + (f > 62 && f < 90 ? 0.06 : 0), 0.56]} r={[0, 0, sg * -0.2]} borde={0}><capsuleGeometry args={[0.04, 0.16, 4, 8]} /></T>
          <mesh position={[sg * 0.38, -0.16, 0.5]} scale={[1, 0.6, 0.3]}><sphereGeometry args={[0.11, 16, 12]} /><meshBasicMaterial color="#ff8a8a" transparent opacity={0.8} /></mesh>
          {/* greñas a los lados */}
          {[0, 1, 2].map((k) => <T key={k} grad={grad} color={PELO} p={[sg * (0.56 + k * 0.02), 0.25 - k * 0.12, -0.1 - k * 0.12]} r={[0, 0, sg * -(1.9 + k * 0.2)]}><coneGeometry args={[0.12, 0.34, 10]} /></T>)}
        </group>)}
        <T grad={grad} color="#e0966a" p={[0, -0.08, 0.66]} borde={0.08}><sphereGeometry args={[0.075, 16, 12]} /></T>
        {/* boca: sonrisa o "o" de sorpresa durante el salto */}
        {f > 60 && f < 92
          ? <T grad={grad} color="#7a2030" p={[0, -0.32, 0.6]} s={[1, 1.2, 0.4]} borde={0.12}><sphereGeometry args={[0.08, 16, 12]} /></T>
          : <mesh position={[0, -0.26, 0.6]} rotation={[0.25, 0, Math.PI]}><torusGeometry args={[0.15, 0.028, 8, 24, Math.PI]} /><meshBasicMaterial color="#5a1a20" /></mesh>}
        {/* gorra */}
        <T grad={grad} color="#2f6ae0" p={[0, 0.12, 0]}><sphereGeometry args={[0.7, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2]} /></T>
        <T grad={grad} color="#2f6ae0" p={[0, 0.16, 0.6]} r={[0.25, 0, 0]} s={[1, 1, 0.75]}><cylinderGeometry args={[0.5, 0.5, 0.06, 32, 1, false, -Math.PI / 2, Math.PI]} /></T>
        <T grad={grad} color="#ff5a5a" p={[0, 0.5, 0.52]} r={[-0.75, 0, 0]} borde={0.1}><cylinderGeometry args={[0.13, 0.13, 0.03, 24]} /></T>
        <T grad={grad} color="#2f6ae0" p={[0, 0.82, 0]} borde={0.1}><sphereGeometry args={[0.07, 12, 8]} /></T>
      </group>
    </group>
  );
};

/** Glóbulo rojo bicóncavo (perfil de Evans-Fung) */
const useGlobulo = () => useMemo(() => {
  const pts: THREE.Vector2[] = [];
  const h = (r: number) => Math.sqrt(Math.max(0, 1 - r * r)) * (0.207 + 2.003 * r * r - 1.123 * r ** 4) / 2;
  for (let i = 0; i <= 24; i++) { const r = i / 24; pts.push(new THREE.Vector2(r, h(r) + 0.02)); }
  for (let i = 24; i >= 0; i--) { const r = i / 24; pts.push(new THREE.Vector2(r, -h(r) - 0.02)); }
  return new THREE.LatheGeometry(pts.reverse(), 40);
}, []);

const rnd = (i: number) => { const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); };

const Sangre: React.FC<{ f: number; grad: THREE.Texture }> = ({ f, grad }) => {
  const geo = useGlobulo();
  const z0 = f * 0.35; // avance de la cámara
  return (
    <group>
      <ambientLight intensity={0.5} color="#ff9a9a" />
      <pointLight position={[0, 1, -z0 + 2]} intensity={60} distance={30} color="#ffd0c0" />
      <directionalLight position={[3, 5, 4]} intensity={1.2} />
      {/* pared del vaso */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -60]}>
        <cylinderGeometry args={[5, 5, 160, 48, 40, true]} />
        <meshToonMaterial color="#c8303a" gradientMap={grad} side={THREE.BackSide} />
      </mesh>
      {/* anillos de la pared para sentir velocidad */}
      {Array.from({ length: 26 }).map((_, i) => <mesh key={i} position={[0, 0, -i * 5]}><torusGeometry args={[4.9, 0.12, 8, 48]} /><meshToonMaterial color="#9a1a28" gradientMap={grad} /></mesh>)}
      {/* glóbulos rojos que pasan girando */}
      {Array.from({ length: 70 }).map((_, i) => {
        const a = rnd(i) * Math.PI * 2, rr = 0.6 + rnd(i + 3) * 3.4;
        const z = -((rnd(i + 7) * 120 + f * (0.15 + rnd(i + 9) * 0.25)) % 120) + 8 - z0 * 0;
        return (
          <group key={i} position={[Math.cos(a) * rr, Math.sin(a) * rr, z - z0 * 0.2]} rotation={[f / 25 + i, f / 31 + i * 2, 0]} scale={0.75}>
            <mesh geometry={geo}><meshToonMaterial color="#e8303a" gradientMap={grad} /></mesh>
            <mesh geometry={geo} scale={1.06}><meshBasicMaterial color="#2a0408" side={THREE.BackSide} /></mesh>
          </group>
        );
      })}
      {/* glóbulo blanco con carita que saluda al final */}
      <group position={[1.3, -0.6, -z0 - 10 + cl(f, [80, 150], [0, 3])]} rotation={[0, -0.4, Math.sin(f / 8) * 0.1]}>
        {Array.from({ length: 14 }).map((_, k) => { const ph = k * 2.39996, yy = 1 - (k / 13) * 2, rr = Math.sqrt(1 - yy * yy);
          return <T key={k} grad={grad} color="#f4f0ff" p={[Math.cos(ph) * rr * 0.9, yy * 0.9, Math.sin(ph) * rr * 0.9]} borde={0.05}><sphereGeometry args={[0.45, 20, 16]} /></T>; })}
        <T grad={grad} color="#f4f0ff" borde={0.04}><sphereGeometry args={[1.0, 32, 24]} /></T>
        {[-1, 1].map((sg) => <group key={sg}>
          <T grad={grad} color="#ffffff" p={[sg * 0.3, 0.15, 0.92]} s={[1, 1.25, 0.5]} borde={0.12}><sphereGeometry args={[0.2, 20, 16]} /></T>
          <mesh position={[sg * 0.3, 0.13, 1.03]}><sphereGeometry args={[0.1, 12, 10]} /><meshBasicMaterial color="#1a1218" /></mesh>
          <mesh position={[sg * 0.3 - 0.04, 0.18, 1.1]}><sphereGeometry args={[0.035, 8, 8]} /><meshBasicMaterial color="#fff" /></mesh>
        </group>)}
        <mesh position={[0, -0.22, 0.97]} rotation={[0.2, 0, Math.PI]}><torusGeometry args={[0.18, 0.035, 8, 24, Math.PI]} /><meshBasicMaterial color="#5a1a40" /></mesh>
      </group>
    </group>
  );
};

const Camara: React.FC<{ f: number }> = ({ f }) => {
  const { camera } = useThree();
  if (f < CORTE) {
    const a = cl(f, [0, 120], [-0.7, 0.55]);
    const R = cl(f, [0, 110, CORTE], [10.5, 8.5, 2.2], Easing.inOut(Easing.quad));
    const lookY = cl(f, [110, CORTE], [2.7, 2.6]);
    const lookX = cl(f, [110, CORTE], [0, 0.4]);
    camera.position.set(Math.sin(a) * R + lookX, 2.4 + cl(f, [0, 120], [1.2, 0.2]), Math.cos(a) * R);
    camera.lookAt(lookX, lookY, 0);
  } else {
    const g = f - CORTE;
    const z0 = g * 0.35;
    camera.position.set(Math.sin(g / 30) * 0.6, Math.cos(g / 37) * 0.4, -z0 + 4);
    camera.lookAt(Math.sin(g / 30) * 0.3, 0, -z0 - 10);
    camera.rotation.z += Math.sin(g / 45) * 0.08;
  }
  (camera as THREE.PerspectiveCamera).fov = 50;
  camera.updateProjectionMatrix();
  return null;
};

const Escena: React.FC = () => {
  const f = useCurrentFrame();
  const grad = useGradiente();
  return (
    <>
      <Camara f={f} />
      <color attach="background" args={[f < CORTE ? '#7ab8ff' : '#3a0610']} />
      <fog attach="fog" args={f < CORTE ? ['#9ac8ff', 14, 40] : ['#4a0812', 6, 34]} />
      {f < CORTE ? (
        <group>
          <hemisphereLight args={['#ffffff', '#ffb070', 0.9]} />
          <directionalLight position={[4, 8, 6]} intensity={2.2} castShadow shadow-mapSize={[2048, 2048]} shadow-camera-left={-6} shadow-camera-right={6} shadow-camera-top={6} shadow-camera-bottom={-6} />
          <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><circleGeometry args={[30, 64]} /><meshToonMaterial color="#ffc85a" gradientMap={grad} /></mesh>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]} receiveShadow><ringGeometry args={[2.4, 2.6, 64]} /><meshBasicMaterial color="#ff9a3a" /></mesh>
          {/* decorado: moléculas flotando */}
          {Array.from({ length: 9 }).map((_, i) => {
            const a = (i / 9) * Math.PI * 2 + 0.3, R = 6 + rnd(i) * 3;
            const c = ['#ff5aa0', '#5ad8a0', '#ffd23f', '#a07aff'][i % 4];
            return <group key={i} position={[Math.cos(a) * R, 2.5 + rnd(i + 2) * 3 + Math.sin(f / 20 + i) * 0.3, Math.sin(a) * R - 2]} rotation={[f / 50 + i, f / 40, 0]}>
              <T grad={grad} color={c}><sphereGeometry args={[0.45, 24, 16]} /></T>
              <T grad={grad} color="#ffffff" p={[0.6, 0.3, 0]}><sphereGeometry args={[0.25, 16, 12]} /></T>
              <T grad={grad} color="#ffffff" p={[-0.5, 0.4, 0.2]}><sphereGeometry args={[0.22, 16, 12]} /></T>
            </group>;
          })}
          <Diego3D f={f} grad={grad} />
        </group>
      ) : <Sangre f={f - CORTE} grad={grad} />}
    </>
  );
};

const Titulo: React.FC<{ t: string; o: number }> = ({ t, o }) => (
  <div style={{ position: 'absolute', top: 230, width: '100%', textAlign: 'center', opacity: o }}>
    <span style={{ display: 'inline-block', padding: '6px 26px', fontFamily: 'Poppins, sans-serif', fontWeight: 900, fontSize: 84, color: '#120c16', background: '#a6ff3c',
      border: '6px solid #120c16', borderRadius: 18, boxShadow: '0 8px 0 #120c16', transform: 'rotate(-2deg)' }}>{t}</span>
  </div>
);

export const Componente: React.FC = () => {
  const f = useCurrentFrame();
  const flash = Math.max(0, 1 - Math.abs(f - CORTE) / 6);
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <ThreeCanvas width={1080} height={1920} shadows linear={false} gl={{ antialias: true }}>
        <Escena />
      </ThreeCanvas>
      <Titulo t="¡AHORA EN 3D!" o={cl(f, [8, 16, 130, 142], [0, 1, 1, 0])} />
      <Titulo t="DENTRO DE TU SANGRE" o={cl(f, [CORTE + 15, CORTE + 25, 285, 295], [0, 1, 1, 0])} />
      <AbsoluteFill style={{ background: '#fff', opacity: flash }} />
      <MarcaDeAgua />
    </AbsoluteFill>
  );
};
