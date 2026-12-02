import type { Metadata } from "next";
import { ComingSoon } from "@/components/layout/coming-soon";

export const metadata: Metadata = { title: "Deudas" };

export default function Page() {
  return (
    <ComingSoon
      title={"Deudas"}
      subtitle={"Lo que debes y cómo avanzas."}
      phase={4}
      features={["Saldo total, pendiente, pago mínimo, vencimiento e interés", "Registro de abonos e historial de pagos", "Simulación de pagos adicionales"]}
    />
  );
}
