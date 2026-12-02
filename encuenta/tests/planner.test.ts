import { describe, expect, it } from "vitest";
import { planDistribution } from "@/lib/finance/planner";
import { buildOccurrences, type PlannedItem } from "@/lib/finance/occurrences";
import { applyPercent, project } from "@/lib/finance/projection";

const base: PlannedItem = {
  id: "x",
  direction: "pago",
  name: "x",
  category: "vivienda",
  amountMinor: 0,
  currency: "USD",
  frequency: "unica",
  startOn: "2026-12-01",
  endOn: null,
  accountId: null,
  priority: "media",
  isEssential: true,
  isActive: true,
  notes: null,
};
const item = (p: Partial<PlannedItem>): PlannedItem => ({ ...base, ...p });
const ctx = { today: "2026-12-02", settlements: [], reservations: [], skips: [] };

describe("planificador de cheque", () => {
  const items = [
    item({ id: "renta", name: "Renta", amountMinor: 80000, startOn: "2026-12-30", priority: "alta" }),
    item({ id: "luz", name: "Luz", amountMinor: 9000, startOn: "2026-12-10" }),
    item({ id: "cine", name: "Cine", amountMinor: 3001, startOn: "2026-12-29", isEssential: false, priority: "baja" }),
  ];
  const occ = buildOccurrences(items, "2026-12-01", "2027-01-05", ctx);
  const paydays = ["2026-12-16", "2026-12-30"]; // cheques cada 2 semanas

  it("completo: aparta todo, por prioridad", () => {
    const p = planDistribution({ budgetMinor: 100000, occurrences: occ, paydays, mode: "completo", today: "2026-12-02" });
    expect(p.lines.map((l) => [l.name, l.proposedMinor])).toEqual([["Renta", 80000], ["Luz", 9000], ["Cine", 3001]]);
    expect(p.leftoverMinor).toBe(7999);
    expect(p.shortfallMinor).toBe(0);
  });

  it("progresivo: divide entre los cheques que llegan antes del vencimiento", () => {
    const p = planDistribution({ budgetMinor: 100000, occurrences: occ, paydays, mode: "progresivo", today: "2026-12-02" });
    // Renta vence 30 dic: cheques de hoy y del 16 (el del 30 llega el mismo día, no cuenta) → 2 partes.
    // Luz vence 10 dic: solo este cheque → completa. Cine: 2 partes, el centavo sobrante va primero.
    expect(p.lines.map((l) => [l.name, l.checksUntilDue, l.proposedMinor])).toEqual([
      ["Renta", 2, 40000],
      ["Luz", 1, 9000],
      ["Cine", 2, 1501],
    ]);
  });

  it("mixto: obligatorios completos, flexibles poco a poco", () => {
    const p = planDistribution({ budgetMinor: 100000, occurrences: occ, paydays, mode: "mixto", today: "2026-12-02" });
    expect(p.lines.map((l) => l.proposedMinor)).toEqual([80000, 9000, 1501]);
  });

  it("si no alcanza, se cubre primero lo más importante y se reporta lo que falta", () => {
    const p = planDistribution({ budgetMinor: 85000, occurrences: occ, paydays, mode: "completo", today: "2026-12-02" });
    expect(p.lines.map((l) => l.proposedMinor)).toEqual([80000, 5000, 0]);
    expect(p.shortfallMinor).toBe(4000 + 3001);
    expect(p.allocatedMinor + p.leftoverMinor).toBe(85000);
  });

  it("vencidos van primero y lo ya apartado se respeta", () => {
    const o = buildOccurrences([item({ id: "v", name: "Vencido", amountMinor: 5000, startOn: "2026-11-28", priority: "baja" }), ...items], "2026-11-01", "2027-01-05", {
      ...ctx,
      reservations: [{ id: "r", itemId: "renta", dueOn: "2026-12-30", amountMinor: 30000, accountId: "a" }],
    });
    const p = planDistribution({ budgetMinor: 1_000_000, occurrences: o, paydays, mode: "completo", today: "2026-12-02" });
    expect(p.lines[0].name).toBe("Vencido");
    expect(p.lines.find((l) => l.name === "Renta")!.proposedMinor).toBe(50000);
  });
});

describe("proyección", () => {
  it("encuentra el punto más bajo y el primer día en negativo", () => {
    const pr = project("USD", 50000, "2026-12-02", [
      { date: "2026-12-05", currency: "USD", amountMinor: -80000, label: "Renta", source: "pago" },
      { date: "2026-12-05", currency: "USD", amountMinor: 60000, label: "Cheque", source: "ingreso" },
      { date: "2026-12-10", currency: "USD", amountMinor: -40000, label: "Carro", source: "simulado" },
      { date: "2026-12-10", currency: "MXN", amountMinor: -999999, label: "Otra moneda", source: "pago" },
    ]);
    expect(pr.steps.map((s) => s.balanceMinor)).toEqual([110000, 30000, -10000]);
    expect(pr.lowest).toEqual({ balanceMinor: -10000, date: "2026-12-10" });
    expect(pr.firstNegative?.label).toBe("Carro");
    expect(pr.endMinor).toBe(-10000);
  });
  it("porcentajes sin floats", () => {
    expect(applyPercent(60001, -20)).toBe(48000);
    expect(applyPercent(100, 15)).toBe(115);
  });
});
