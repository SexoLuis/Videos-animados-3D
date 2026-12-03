import { describe, expect, it } from "vitest";
import { formatDelta, parseBanxicoSeries, parseFrankfurterSeries, rateChange, summarize } from "@/lib/finance/fx-history";

describe("historial del tipo de cambio", () => {
  it("lee el formato del BCE", () => {
    const t = '{"amount":1.0,"base":"USD","start_date":"2026-11-30","end_date":"2026-12-02","rates":{"2026-12-02":{"MXN":17.2},"2026-11-30":{"MXN":17.0512},"2026-12-01":{"MXN":17.1}}}';
    expect(parseFrankfurterSeries(t)).toEqual([
      { date: "2026-11-30", ratePpm: 17_051_200 },
      { date: "2026-12-01", ratePpm: 17_100_000 },
      { date: "2026-12-02", ratePpm: 17_200_000 },
    ]);
  });
  it("lee el formato de Banxico y salta días sin dato", () => {
    const t = '{"bmx":{"series":[{"datos":[{"fecha":"01/12/2026","dato":"17.1000"},{"fecha":"02/12/2026","dato":"N/E"},{"fecha":"03/12/2026","dato":"17.0500"}]}]}}';
    expect(parseBanxicoSeries(t).map((p) => p.ratePpm)).toEqual([17_100_000, 17_050_000]);
  });
  it("calcula subidas y bajadas exactas", () => {
    const c = rateChange({ date: "2026-12-01", ratePpm: 17_000_000 }, { date: "2026-12-02", ratePpm: 17_170_000 });
    expect(c).toMatchObject({ deltaPpm: 170_000, bp: 100, direction: "sube" });
    expect(rateChange({ date: "a", ratePpm: 17_170_000 }, { date: "b", ratePpm: 17_000_000 }).bp).toBe(-99);
    expect(formatDelta(170_000)).toBe("+0.1700");
    expect(formatDelta(-5_000)).toBe("−0.0050");
  });
  it("resume el periodo", () => {
    const s = summarize([
      { date: "2026-11-30", ratePpm: 17_300_000 },
      { date: "2026-12-01", ratePpm: 17_000_000 },
      { date: "2026-12-02", ratePpm: 17_100_000 },
    ])!;
    expect(s.day.direction).toBe("sube");
    expect(s.period.direction).toBe("baja");
    expect(s.min.ratePpm).toBe(17_000_000);
    expect(s.max.ratePpm).toBe(17_300_000);
    expect(summarize([{ date: "2026-12-02", ratePpm: 1 }])).toBeNull();
  });
});

import { formatRate4 } from "@/lib/finance/fx";
describe("formato del tipo de cambio", () => {
  it("4 decimales fijos", () => {
    expect(formatRate4(17_203_000)).toBe("17.2030");
    expect(formatRate4(17_123_450)).toBe("17.1235");
    expect(formatRate4(17_000_000)).toBe("17.0000");
  });
});
