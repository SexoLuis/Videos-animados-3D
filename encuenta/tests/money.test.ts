import { describe, expect, it } from "vitest";
import {
  CurrencyMismatchError,
  add,
  formatMoney,
  money,
  parseAmount,
  splitEvenly,
  subtract,
  sumByCurrency,
  toDecimalString,
} from "@/lib/money";

describe("parseAmount", () => {
  it("convierte texto a centavos sin errores de punto flotante", () => {
    expect(parseAmount("0.1", "USD") + parseAmount("0.2", "USD")).toBe(30);
    expect(parseAmount("1,250.5", "USD")).toBe(125050);
    expect(parseAmount("$1200", "USD")).toBe(120000);
    expect(parseAmount("19.99", "MXN")).toBe(1999);
    expect(parseAmount(".5", "USD")).toBe(50);
    expect(parseAmount("0", "USD")).toBe(0);
    expect(parseAmount("1234567.89", "USD")).toBe(123456789);
  });
  it("rechaza entradas inválidas", () => {
    expect(() => parseAmount("1.234", "USD")).toThrow(/decimales/);
    expect(() => parseAmount("abc", "USD")).toThrow();
    expect(() => parseAmount("1,25.00", "USD")).toThrow();
    expect(() => parseAmount("-5", "USD")).toThrow(/negativa/);
    expect(() => parseAmount("", "USD")).toThrow();
    expect(() => parseAmount("1e5", "USD")).toThrow();
  });
  it("acepta negativos solo si se permite", () => {
    expect(parseAmount("-12.30", "USD", { allowNegative: true })).toBe(-1230);
  });
});

describe("aritmética", () => {
  it("suma y resta exactas", () => {
    expect(add(money(10, "USD"), money(20, "USD")).amountMinor).toBe(30);
    expect(subtract(money(10, "USD"), money(25, "USD")).amountMinor).toBe(-15);
  });
  it("nunca mezcla monedas", () => {
    expect(() => add(money(1, "USD"), money(1, "MXN"))).toThrow(CurrencyMismatchError);
  });
  it("sumByCurrency separa USD y MXN", () => {
    const totals = sumByCurrency([money(100, "USD"), money(500, "MXN"), money(50, "USD")]);
    expect(totals.get("USD")?.amountMinor).toBe(150);
    expect(totals.get("MXN")?.amountMinor).toBe(500);
  });
});

describe("splitEvenly", () => {
  it("reparte sin perder centavos", () => {
    expect(splitEvenly(1000, 3)).toEqual([334, 333, 333]);
    expect(splitEvenly(60000, 2)).toEqual([30000, 30000]);
    const parts = splitEvenly(100001, 7);
    expect(parts.reduce((a, b) => a + b, 0)).toBe(100001);
  });
});

describe("formato", () => {
  it("muestra siempre la moneda", () => {
    expect(formatMoney(money(125050, "USD"))).toBe("$1,250.50 USD");
    expect(formatMoney(money(-1230, "MXN"))).toMatch(/^-\$12\.30 MXN$/);
    expect(toDecimalString(5, "USD")).toBe("0.05");
    expect(toDecimalString(-5, "USD")).toBe("-0.05");
  });
});
