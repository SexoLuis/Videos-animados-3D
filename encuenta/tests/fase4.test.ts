import { describe, expect, it } from "vitest";
import { convert, formatRate, parseRateText, type FxRate } from "@/lib/finance/fx";
import { avalancheOrder, monthlyInterest, payoff } from "@/lib/finance/debt";

const rate: FxRate = { base: "USD", quote: "MXN", ratePpm: 17_123_400, date: "2026-12-02", source: "bce" };

describe("tipo de cambio", () => {
  it("lee el tipo de cambio sin floats", () => {
    expect(parseRateText("17.1234")).toBe(17_123_400);
    expect(parseRateText("18")).toBe(18_000_000);
    expect(() => parseRateText("17.12.3")).toThrow();
    expect(() => parseRateText("0")).toThrow();
    expect(formatRate(17_123_400)).toBe("17.1234");
    expect(formatRate(18_000_000)).toBe("18.00");
  });
  it("convierte USD→MXN y MXN→USD con redondeo exacto", () => {
    expect(convert(10000, "USD", "MXN", rate)).toBe(171234); // $100.00 → $1,712.34
    expect(convert(1, "USD", "MXN", rate)).toBe(17); // 0.171234 MXN → 0.17
    expect(convert(171234, "MXN", "USD", rate)).toBe(10000);
    expect(convert(-10000, "USD", "MXN", rate)).toBe(-171234);
    expect(convert(500, "USD", "USD", rate)).toBe(500);
  });
});

describe("deudas", () => {
  it("interés mensual en centavos", () => {
    expect(monthlyInterest(100000, 2400)).toBe(2000); // $1,000 al 24% anual → $20 al mes
  });
  it("calcula meses e intereses para terminar", () => {
    const p = payoff(100000, 2400, 10000, "2026-12-02");
    expect(p.status).toBe("ok");
    if (p.status === "ok") {
      expect(p.months).toBe(12); // n = −ln(1 − 0.02·1000/100) ÷ ln(1.02) ≈ 11.27 → 12 pagos
      expect(p.totalPaidMinor).toBe(100000 + p.totalInterestMinor);
      expect(p.finishOn).toBe("2027-12-02");
    }
    expect(payoff(100000, 0, 25000, "2026-12-02")).toMatchObject({ status: "ok", months: 4, totalInterestMinor: 0 });
  });
  it("avisa si el pago no cubre ni el interés", () => {
    expect(payoff(100000, 2400, 2000, "2026-12-02")).toEqual({ status: "nunca", firstMonthInterestMinor: 2000 });
    expect(payoff(0, 2400, 1, "2026-12-02")).toEqual({ status: "pagada" });
  });
  it("orden avalancha", () => {
    const o = avalancheOrder([
      { name: "A", aprBp: 1500, balanceMinor: 5 },
      { name: "B", aprBp: 2999, balanceMinor: 9 },
      { name: "C", aprBp: null, balanceMinor: 1 },
    ]);
    expect(o.map((d) => d.name)).toEqual(["B", "A", "C"]);
  });
});
