export const EXPENSE_CATEGORIES = [
  { value: "vivienda", label: "Vivienda y renta" },
  { value: "servicios", label: "Luz, agua, gas, internet" },
  { value: "telefono", label: "Teléfono" },
  { value: "comida", label: "Comida y súper" },
  { value: "transporte", label: "Transporte y gasolina" },
  { value: "envios", label: "Envíos a familia" },
  { value: "deudas", label: "Tarjetas y préstamos" },
  { value: "salud", label: "Salud" },
  { value: "seguros", label: "Seguros" },
  { value: "educacion", label: "Educación" },
  { value: "hijos", label: "Hijos" },
  { value: "suscripciones", label: "Suscripciones" },
  { value: "entretenimiento", label: "Salidas y entretenimiento" },
  { value: "ropa", label: "Ropa y personal" },
  { value: "otro_gasto", label: "Otro gasto" },
] as const;

export const INCOME_CATEGORIES = [
  { value: "sueldo", label: "Sueldo o cheque" },
  { value: "negocio", label: "Negocio propio" },
  { value: "extra", label: "Trabajo extra o propinas" },
  { value: "reembolso", label: "Reembolso" },
  { value: "regalo", label: "Regalo o apoyo" },
  { value: "otro_ingreso", label: "Otro ingreso" },
] as const;

export const ALL_CATEGORIES = [...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES, { value: "ajuste", label: "Ajuste de saldo" }];

export function categoryLabel(value: string): string {
  return ALL_CATEGORIES.find((c) => c.value === value)?.label ?? value;
}

export const EXPENSE_VALUES = EXPENSE_CATEGORIES.map((c) => c.value) as string[];
export const INCOME_VALUES = INCOME_CATEGORIES.map((c) => c.value) as string[];
