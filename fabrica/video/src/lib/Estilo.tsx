/**
 * Perillas del estilo general de los personajes (rediseño dic-2026).
 * ESTILO_ACTUAL reproduce el look de siempre. Para aprobar un cambio, se edita el valor por defecto aquí.
 */
import React, { createContext, useContext } from 'react';
import { INK, SW } from './base';

export interface Estilo {
  ink: string;            // color del contorno
  sw: number;             // grosor del contorno principal
  ojos: 'clasicos' | 'frijol' | 'brillantes';
  cabeza: number;         // escala de la cabeza respecto al cuerpo
  alto: number;           // alto del torso
  manos: 'clasicas' | 'guante';
  cel: boolean;           // sombreado de celda marcado + luz de borde
  realismo: 0 | 1 | 2;    // 0 cartoon; 1 rasgos semi-realistas; 2 además proporciones y líneas más realistas
}
export const ESTILO_ACTUAL: Estilo = { ink: INK, sw: SW, ojos: 'clasicos', cabeza: 1, alto: 430, manos: 'clasicas', cel: false, realismo: 0 };
const Ctx = createContext<Estilo>(ESTILO_ACTUAL);
export const EstiloProvider: React.FC<{ e: Partial<Estilo>; children: React.ReactNode }> = ({ e, children }) =>
  <Ctx.Provider value={{ ...ESTILO_ACTUAL, ...e }}>{children}</Ctx.Provider>;
export const useEstilo = () => useContext(Ctx);
