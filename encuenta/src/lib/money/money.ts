import { CURRENCIES, type CurrencyCode, currencyDecimals } from "./currencies";

/**
 * Dinero exacto: la cantidad se guarda en UNIDADES MÍNIMAS enteras (centavos).
 * Nunca se usa aritmética de punto flotante sobre cantidades monetarias.
 * Todas las cantidades deben ser enteros seguros (Number.isSafeInteger),
 * lo que cubre hasta ±90 billones de dólares en centavos.
 */
export type Money = Readonly<{ amountMinor: number; currency: CurrencyCode }>;

export class CurrencyMismatchError extends Error {
  constructor(a: CurrencyCode, b: CurrencyCode) {
    super(`No se pueden combinar ${a} y ${b} sin un tipo de cambio explícito.`);
    this.name = "CurrencyMismatchError";
  }
}

export class InvalidAmountError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "InvalidAmountError";
  }
}

function assertSafe(n: number): number {
  if (!Number.isSafeInteger(n)) {
    throw new InvalidAmountError("Cantidad fuera del rango permitido.");
  }
  return n;
}

export function money(amountMinor: number, currency: CurrencyCode): Money {
  return { amountMinor: assertSafe(amountMinor), currency };
}

export function zero(currency: CurrencyCode): Money {
  return money(0, currency);
}

function sameCurrency(a: Money, b: Money) {
  if (a.currency !== b.currency) throw new CurrencyMismatchError(a.currency, b.currency);
}

export function add(a: Money, b: Money): Money {
  sameCurrency(a, b);
  return money(assertSafe(a.amountMinor + b.amountMinor), a.currency);
}

export function subtract(a: Money, b: Money): Money {
  sameCurrency(a, b);
  return money(assertSafe(a.amountMinor - b.amountMinor), a.currency);
}

export function isNegative(m: Money) {
  return m.amountMinor < 0;
}

export function min(a: Money, b: Money): Money {
  sameCurrency(a, b);
  return a.amountMinor <= b.amountMinor ? a : b;
}

/**
 * Convierte texto escrito por una persona ("1,250.5", "$1250", "1250.50")
 * en unidades mínimas SIN pasar por float. Acepta punto decimal y comas
 * como separador de miles. Rechaza más decimales de los que admite la moneda.
 */
export function parseAmount(input: string, currency: CurrencyCode, opts: { allowNegative?: boolean } = {}): number {
  const decimals = currencyDecimals(currency);
  let s = input.trim().replace(/\s/g, "").replace(/^\$/, "").replace(/(USD|MXN)$/i, "");
  let negative = false;
  if (s.startsWith("-")) {
    negative = true;
    s = s.slice(1).replace(/^\$/, "");
  }
  if (negative && !opts.allowNegative) throw new InvalidAmountError("La cantidad no puede ser negativa.");
  if (!/^(\d{1,3}(,\d{3})+|\d+)(\.\d*)?$|^\.\d+$/.test(s)) {
    throw new InvalidAmountError("Escribe una cantidad válida, por ejemplo 1250.50");
  }
  s = s.replace(/,/g, "");
  const [intPart = "0", fracRaw = ""] = s.split(".");
  if (fracRaw.length > decimals) {
    throw new InvalidAmountError(`Máximo ${decimals} decimales para ${currency}.`);
  }
  const frac = fracRaw.padEnd(decimals, "0");
  const digits = (intPart.replace(/^0+(?=\d)/, "") || "0") + frac;
  if (digits.length > 15) throw new InvalidAmountError("Cantidad demasiado grande.");
  const value = Number(digits);
  return assertSafe(negative ? -value : value);
}

/** Representación decimal exacta para inputs (sin separadores de miles). */
export function toDecimalString(amountMinor: number, currency: CurrencyCode): string {
  const decimals = currencyDecimals(currency);
  const neg = amountMinor < 0;
  const abs = Math.abs(assertSafe(amountMinor)).toString().padStart(decimals + 1, "0");
  const int = abs.slice(0, abs.length - decimals);
  const frac = decimals ? "." + abs.slice(-decimals) : "";
  return (neg ? "-" : "") + int + frac;
}

/**
 * Formatea para mostrar. Siempre indica la moneda (USD/MXN) porque ambas usan "$".
 * Intl recibe una cadena decimal exacta, no un float derivado por división.
 */
export function formatMoney(
  m: Money,
  opts: { showCode?: boolean; signDisplay?: "auto" | "always" | "exceptZero" } = {},
): string {
  const { showCode = true, signDisplay = "auto" } = opts;
  const info = CURRENCIES[m.currency];
  const nf = new Intl.NumberFormat(info.formatLocale, {
    style: "decimal",
    minimumFractionDigits: info.decimals,
    maximumFractionDigits: info.decimals,
    signDisplay,
  });
  // Intl.NumberFormat.format acepta cadenas decimales exactas (ES2023).
  const formatted = nf.format(toDecimalString(m.amountMinor, m.currency) as unknown as number);
  const withSymbol = formatted.replace(/^([+\-−]?)/, "$1$");
  return showCode ? `${withSymbol} ${info.short}` : withSymbol;
}

/**
 * Reparte una cantidad en n partes enteras lo más iguales posible.
 * La suma de las partes es SIEMPRE exactamente igual al total;
 * los centavos sobrantes van a las primeras partes.
 * Ej.: 1000 en 3 → [334, 333, 333]
 */
export function splitEvenly(totalMinor: number, parts: number): number[] {
  assertSafe(totalMinor);
  if (!Number.isInteger(parts) || parts <= 0) throw new InvalidAmountError("Número de partes inválido.");
  const sign = totalMinor < 0 ? -1 : 1;
  const abs = Math.abs(totalMinor);
  const base = Math.floor(abs / parts);
  const remainder = abs - base * parts;
  return Array.from({ length: parts }, (_, i) => sign * (base + (i < remainder ? 1 : 0)));
}

/** Suma por moneda sin mezclar nunca monedas distintas. */
export function sumByCurrency(items: readonly Money[]): Map<CurrencyCode, Money> {
  const out = new Map<CurrencyCode, Money>();
  for (const item of items) {
    const prev = out.get(item.currency) ?? zero(item.currency);
    out.set(item.currency, add(prev, item));
  }
  return out;
}
