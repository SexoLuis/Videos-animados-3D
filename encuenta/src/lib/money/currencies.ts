/**
 * Registro de monedas soportadas. Debe coincidir con la tabla public.currencies.
 * Para agregar una moneda: insertar la fila en la base de datos y añadirla aquí.
 */
export const CURRENCIES = {
  USD: { code: "USD", nameEs: "Dólar estadounidense", short: "USD", decimals: 2, formatLocale: "es-US" },
  MXN: { code: "MXN", nameEs: "Peso mexicano", short: "MXN", decimals: 2, formatLocale: "es-MX" },
} as const;

export type CurrencyCode = keyof typeof CURRENCIES;

export const CURRENCY_CODES = Object.keys(CURRENCIES) as CurrencyCode[];

export function isCurrencyCode(value: unknown): value is CurrencyCode {
  return typeof value === "string" && Object.prototype.hasOwnProperty.call(CURRENCIES, value);
}

export function currencyDecimals(code: CurrencyCode): number {
  return CURRENCIES[code].decimals;
}
