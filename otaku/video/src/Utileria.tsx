/** Objetos dibujados en líneas blancas con un acento de color. Todos centrados en (0,0) y de ~300 px de ancho. */
import React from 'react';
import { BLANCO } from './Palito';

export const FUENTE_TITULO = 'Bangers, Poppins, sans-serif';
export const FUENTE = 'Poppins, sans-serif';

const L = { stroke: BLANCO, strokeWidth: 9, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, fill: 'none' };

/** Texto que se reduce solo para caber en un ancho dado. */
export const TextoAjustado: React.FC<{ x: number; y: number; ancho: number; alto?: number; texto: string; tam?: number; color?: string; fuente?: string; peso?: number; anchor?: 'middle' | 'start' }> =
  ({ x, y, ancho, alto, texto, tam = 56, color = BLANCO, fuente = FUENTE_TITULO, peso = 400, anchor = 'middle' }) => {
    const lineas = partir(texto, Math.max(8, Math.floor(ancho / (tam * 0.5))));
    const larga = Math.max(...lineas.map((l) => l.length), 1);
    const t = Math.min(tam, (ancho / (larga * 0.52)), alto ? alto / (lineas.length * 0.98) : 1e9);
    return (
      <text x={x} y={y - ((lineas.length - 1) * t * 0.98) / 2} textAnchor={anchor} dominantBaseline="middle" fontFamily={fuente} fontWeight={peso} fontSize={t} fill={color} letterSpacing={1}>
        {lineas.map((l, i) => <tspan key={i} x={x} dy={i ? t * 0.98 : 0}>{l}</tspan>)}
      </text>
    );
  };
export const partir = (t: string, max: number) => {
  const out: string[] = []; let cur = '';
  for (const w of (t || '').split(/\s+/)) { if ((cur + ' ' + w).trim().length > max && cur) { out.push(cur); cur = w; } else cur = (cur + ' ' + w).trim(); }
  if (cur) out.push(cur);
  return out.slice(0, 3);
};

