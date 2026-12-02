import { describe, expect, it } from "vitest";
import { costVsReference, effectiveRatePpm, formatBp, isStale, rankQuotes, type Quote } from "@/lib/finance/remittance";
import type { FxRate } from "@/lib/finance/fx";

const ref: FxRate = { base: "USD", quote: "MXN", ratePpm: 17_500_000, date: "2026-12-02", source: "manual" };
const q = (id: string, pay: number, receive: number, at = "2026-12-02T10:00:00Z"): Quote => ({
  id, provider: id, source: "manual", payMinor: pay, feeMinor: null, receiveMinor: receive, quotedAt: at,
});

describe("comparador de envíos", () => {
  it("pesos por dólar exactos", () => {
    expect(effectiveRatePpm({ payMinor: 50000, receiveMinor: 860000 })).toBe(17_200_000);
    expect(effectiveRatePpm({ payMinor: 30000, receiveMinor: 100000 })).toBe(3_333_333);
  });
  it("costo contra el tipo de referencia", () => {
    // 500 USD a 17.50 = 8,750 MXN; llegan 8,600 → cuesta 150 MXN (1.71%) ≈ 8.57 USD.
    const c = costVsReference({ payMinor: 50000, receiveMinor: 860000 }, ref);
    expect(c.idealMinor).toBe(875000);
    expect(c.costMxnMinor).toBe(15000);
    expect(c.costBp).toBe(171);
    expect(c.costUsdMinor).toBe(857);
    expect(formatBp(c.costBp)).toBe("1.71%");
  });
  it("ordena por más pesos por dólar", () => {
    const r = rankQuotes([q("a", 50000, 860000), q("b", 50000, 870000), q("c", 20000, 340000)]);
    expect(r.map((x) => x.id)).toEqual(["b", "a", "c"]);
  });
  it("marca cotizaciones viejas", () => {
    const now = new Date("2026-12-03T11:00:00Z");
    expect(isStale("2026-12-02T10:00:00Z", now)).toBe(true);
    expect(isStale("2026-12-03T10:00:00Z", now)).toBe(false);
  });
});
