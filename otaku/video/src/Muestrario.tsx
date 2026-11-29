/** Hoja de referencia: un escenario por fotograma (frame = índice) con el personaje. */
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { Plano } from './Plano';
import { ESCENARIOS } from './Escenarios';
const NOMBRES = Object.keys(ESCENARIOS);
export const Muestrario: React.FC = () => {
  const f = useCurrentFrame();
  const n = NOMBRES[Math.floor(f / 10) % NOMBRES.length];
  const toma = (['general', 'medio', 'hombro', 'pantalla', 'cara'] as const)[f % 10 % 5];
  return <AbsoluteFill style={{ background: '#000' }}>
    <Plano p={{ texto: '', escenario: n, toma, pose: 'senalar_arriba', expr: 'sorpresa', efecto: 'alerta', pantalla: { titulo: 'Tiburón asesino', sub: 'Tendrá anime' }, otros: f % 2 ? [{ pose: 'manos_cabeza', expr: 'shock' }] : [] }}
      f={f % 10 * 3 + 20} dur={60} acento="#ff5e8a" fps={30} idx={0} prota={['mochila']} sem={3} />
  </AbsoluteFill>;
};
