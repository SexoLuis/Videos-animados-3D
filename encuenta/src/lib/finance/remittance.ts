import { convert, type FxRate } from "./fx";

/**
 * Comparador de envíos. Todo con enteros (centavos y ppm), sin floats.
 * Una cotización es lo que el proveedor te mostró: cuánto pagas en total
 * y cuánto recibe tu familia. No se estima ni se inventa nada.
 */
export type Quote = {
  id: string;
  provider: string;
  source: "manual" | "wise_api";
  payMinor: number; // USD, total que pagas (incluye comisión)
  feeMinor: number | null; // USD, si el proveedor la muestra aparte
  receiveMinor: number; // MXN que llegan
  quotedAt: string; // ISO con hora
  note?: string | null;
};

export const PROVIDERS = [
  { id: "wise", name: "Wise", integration: "wise_api" as const },
  { id: "remitly", name: "Remitly", integration: null },
  { id: "western_union", name: "Western Union", integration: null },
  { id: "xoom", name: "Xoom", integration: null },
  { id: "moneygram", name: "MoneyGram", integration: null },
  { id: "ria", name: "Ria", integration: null },
];

/** Pesos que llegan por cada dólar que pagas, × 1,000,000 (redondeo a la mitad hacia arriba). */
export function effectiveRatePpm(q: Pick<Quote, "payMinor" | "receiveMinor">): number {
  const n = BigInt(q.receiveMinor) * 1_000_000n;
  const d = BigInt(q.payMinor);
  return Number((n * 2n + d) / (2n * d));
}

/**
 * Cuánto te cuesta en total frente al tipo de cambio de referencia:
 * lo que llegaría con el tipo de referencia sin comisiones, menos lo que llega de verdad.
 * Incluye comisión + margen escondido en el tipo de cambio.
 */
export function costVsReference(q: Pick<Quote, "payMinor" | "receiveMinor">, ref: FxRate) {
  const ideal = convert(q.payMinor, "USD", "MXN", ref);
  const costMxn = ideal - q.receiveMinor;
  // Porcentaje en puntos base (1% = 100), redondeo a la mitad hacia arriba.
  const bp = ideal > 0 ? Number((BigInt(costMxn) * 20000n + BigInt(ideal)) / (2n * BigInt(ideal))) : 0;
  return { idealMinor: ideal, costMxnMinor: costMxn, costBp: bp, costUsdMinor: convert(costMxn, "MXN", "USD", ref) };
}

/** Mejor primero: más pesos por dólar. Empate: la más reciente. */
export function rankQuotes<T extends Quote>(quotes: T[]): T[] {
  return [...quotes].sort((a, b) => effectiveRatePpm(b) - effectiveRatePpm(a) || b.quotedAt.localeCompare(a.quotedAt));
}

/** Una cotización de más de 24 horas ya no sirve para decidir. */
export function isStale(quotedAt: string, now: Date): boolean {
  return now.getTime() - new Date(quotedAt).getTime() > 24 * 60 * 60 * 1000;
}

export function formatBp(bp: number): string {
  const sign = bp < 0 ? "−" : "";
  const a = Math.abs(bp);
  return `${sign}${Math.floor(a / 100)}.${String(a % 100).padStart(2, "0")}%`;
}
