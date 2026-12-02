import { describe, expect, it } from "vitest";
import { computeSnapshot } from "@/lib/finance/snapshot";

describe("computeSnapshot", () => {
  const accounts = [
    { id: "a", currency: "USD" as const, balanceMinor: 120000 },
    { id: "b", currency: "USD" as const, balanceMinor: 30000 },
    { id: "c", currency: "MXN" as const, balanceMinor: 500000 },
    { id: "d", currency: "USD" as const, balanceMinor: 99999, isArchived: true },
  ];

  it("una reserva reduce lo disponible pero NO el total", () => {
    const [mxn, usd] = computeSnapshot(accounts, [
      { id: "r1", currency: "USD", amountMinor: 30000, status: "activa" },
    ]);
    expect(usd.total.amountMinor).toBe(150000);
    expect(usd.committed.amountMinor).toBe(30000);
    expect(usd.available.amountMinor).toBe(120000);
    expect(mxn.total.amountMinor).toBe(500000);
    expect(mxn.available.amountMinor).toBe(500000);
  });

  it("no cuenta dos veces la misma reserva", () => {
    const r = { id: "r1", currency: "USD" as const, amountMinor: 30000, status: "activa" as const };
    const [, usd] = computeSnapshot(accounts, [r, r]);
    expect(usd.committed.amountMinor).toBe(30000);
  });

  it("ignora reservas liberadas o pagadas", () => {
    const [, usd] = computeSnapshot(accounts, [
      { id: "r1", currency: "USD", amountMinor: 30000, status: "pagada" },
      { id: "r2", currency: "USD", amountMinor: 10000, status: "liberada" },
    ]);
    expect(usd.committed.amountMinor).toBe(0);
  });

  it("detecta cuando se apartó más de lo que hay", () => {
    const [, usd] = computeSnapshot(accounts, [
      { id: "r1", currency: "USD", amountMinor: 200000, status: "activa" },
    ]);
    expect(usd.overCommitted).toBe(true);
    expect(usd.available.amountMinor).toBe(-50000);
  });

  it("excluye cuentas archivadas", () => {
    const [, usd] = computeSnapshot(accounts);
    expect(usd.accountCount).toBe(2);
  });
});
