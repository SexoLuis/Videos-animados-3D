/** Hoja de referencia: frame = índice de escenario × 10 + toma. */
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { Plano } from './Plano';
import { ESCENARIOS } from './Escenarios';
const NOMBRES = Object.keys(ESCENARIOS);
const PEINADOS: any[] = [['puntas', 'mochila'], ['melena', 'bufanda'], ['chongo'], ['gorro', 'lentes'], ['flequillo', 'audifonos']];
export const Muestrario: React.FC = () => {
  const f = useCurrentFrame();
  const n = NOMBRES[Math.floor(f / 10) % NOMBRES.length];
  const toma = (['general', 'medio', 'hombro', 'pantalla', 'cara'] as const)[f % 10 % 5];
  return <AbsoluteFill style={{ background: '#000' }}>
    <Plano p={{ texto: '', escenario: n, toma, pose: 'senalar_arriba', expr: 'sorpresa', efecto: 'alerta', pantalla: { titulo: 'Tiburón asesino', sub: 'Tendrá anime' }, otros: [{ pose: 'manos_cabeza', expr: 'shock' }] }}
      f={f % 10 * 3 + 20} dur={60} acento="#ff5e8a" fps={30} idx={0} prota={PEINADOS[Math.floor(f / 10) % 5]} reparto={[PEINADOS[(Math.floor(f / 10) + 2) % 5]]} sem={3} />
  </AbsoluteFill>;
};
