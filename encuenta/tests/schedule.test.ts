import { describe, expect, it } from "vitest";
import { occurrencesBetween, nextOccurrence } from "@/lib/finance/schedule";
import { buildOccurrences, type PlannedItem } from "@/lib/finance/occurrences";
import { addMonthsClamped, isISODate, todayIn, relativeDay } from "@/lib/dates";

describe("fechas", () => {
  it("valida fechas reales", () => {
    expect(isISODate("2026-02-29")).toBe(false);
    expect(isISODate("2028-02-29")).toBe(true);
    expect(isISODate("2026-13-01")).toBe(false);
  });
  it("suma meses sin pasarse del último día", () => {
    expect(addMonthsClamped("2026-01-31", 1)).toBe("2026-02-28");
    expect(addMonthsClamped("2026-12-15", 1)).toBe("2027-01-15");
  });
  it("hoy según la zona horaria", () => {
    const instant = new Date("2026-12-03T04:30:00Z");
    expect(todayIn("America/Chicago", instant)).toBe("2026-12-02");
    expect(todayIn("Europe/Madrid", instant)).toBe("2026-12-03");
  });
  it("texto relativo", () => {
    expect(relativeDay("2026-12-03", "2026-12-02")).toBe("mañana");
    expect(relativeDay("2026-11-30", "2026-12-02")).toBe("hace 2 días");
  });
});

describe("frecuencias", () => {
  it("mensual el día 31 cae en el último día de meses cortos y regresa al 31", () => {
    expect(occurrencesBetween({ frequency: "mensual", startOn: "2026-01-31" }, "2026-01-01", "2026-04-30")).toEqual([
      "2026-01-31",
      "2026-02-28",
      "2026-03-31",
      "2026-04-30",
    ]);
  });
  it("mensual empezando lejos en el pasado no se desfasa", () => {
    expect(occurrencesBetween({ frequency: "mensual", startOn: "2020-05-31" }, "2026-06-01", "2026-07-31")).toEqual([
      "2026-06-30",
      "2026-07-31",
    ]);
  });
  it("cada 2 semanas mantiene el mismo día de la semana", () => {
    expect(occurrencesBetween({ frequency: "cada_2_semanas", startOn: "2026-11-27" }, "2026-12-01", "2027-01-10")).toEqual([
      "2026-12-11",
      "2026-12-25",
      "2027-01-08",
    ]);
  });
  it("quincenal: 15 y último día, respetando la fecha de inicio", () => {
    expect(occurrencesBetween({ frequency: "quincenal", startOn: "2026-12-20" }, "2026-12-01", "2027-02-28")).toEqual([
      "2026-12-31",
      "2027-01-15",
      "2027-01-31",
      "2027-02-15",
      "2027-02-28",
    ]);
  });
  it("semanal, anual, única y fecha final", () => {
    expect(occurrencesBetween({ frequency: "semanal", startOn: "2026-12-01", endOn: "2026-12-20" }, "2026-12-01", "2026-12-31")).toEqual([
      "2026-12-01",
      "2026-12-08",
      "2026-12-15",
    ]);
    expect(occurrencesBetween({ frequency: "anual", startOn: "2024-02-29" }, "2026-01-01", "2028-12-31")).toEqual([
      "2026-02-28",
      "2027-02-28",
      "2028-02-29",
    ]);
    expect(occurrencesBetween({ frequency: "unica", startOn: "2026-12-10" }, "2026-12-11", "2026-12-31")).toEqual([]);
    expect(nextOccurrence({ frequency: "unica", startOn: "2026-12-10" }, "2026-12-01")).toBe("2026-12-10");
  });
});

describe("estado de cada pago", () => {
  const renta: PlannedItem = {
    id: "r",
    direction: "pago",
    name: "Renta",
    category: "vivienda",
    amountMinor: 80000,
    currency: "USD",
    frequency: "mensual",
    startOn: "2026-11-01",
    endOn: null,
    accountId: null,
    priority: "alta",
    isEssential: true,
    isActive: true,
    notes: null,
  };
  const cheque: PlannedItem = { ...renta, id: "c", direction: "ingreso", name: "Cheque", frequency: "cada_2_semanas", startOn: "2026-11-27" };

  it("pagado, vencido, parcial, apartado y omitido", () => {
    const occ = buildOccurrences([renta], "2026-10-01", "2027-02-28", {
      today: "2026-12-15",
      settlements: [{ id: "t", itemId: "r", dueOn: "2026-11-01", amountMinor: 80000, occurredOn: "2026-11-01", accountId: "a" }],
      reservations: [
        { id: "x", itemId: "r", dueOn: "2027-01-01", amountMinor: 30000, accountId: "a" },
        { id: "y", itemId: "r", dueOn: "2027-02-01", amountMinor: 80000, accountId: "a" },
        // Reserva de un pago ya registrado: no debe contar.
        { id: "z", itemId: "r", dueOn: "2026-11-01", amountMinor: 80000, accountId: "a" },
      ],
      skips: [],
    });
    expect(occ.map((o) => [o.dueOn, o.state, o.missingMinor])).toEqual([
      ["2026-11-01", "pagado", 0],
      ["2026-12-01", "vencido", 80000],
      ["2027-01-01", "parcial", 50000],
      ["2027-02-01", "apartado", 0],
    ]);
    expect(occ[0].reservedMinor).toBe(0);
  });

  it("ingresos esperados no cuentan como recibidos", () => {
    const occ = buildOccurrences([cheque], "2026-12-01", "2026-12-31", {
      today: "2026-12-15",
      settlements: [{ id: "t", itemId: "c", dueOn: "2026-12-11", amountMinor: 1, occurredOn: "2026-12-11", accountId: "a" }],
      reservations: [],
      skips: [{ itemId: "c", dueOn: "2026-12-25" }],
    });
    expect(occ.map((o) => o.state)).toEqual(["recibido", "omitido"]);
  });

  it("los pagos pausados no aparecen", () => {
    expect(buildOccurrences([{ ...renta, isActive: false }], "2026-12-01", "2026-12-31", { today: "2026-12-01", settlements: [], reservations: [], skips: [] })).toEqual([]);
  });
});
