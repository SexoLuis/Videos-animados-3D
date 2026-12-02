import type { Metadata } from "next";
import { ComingSoon } from "@/components/layout/coming-soon";

export const metadata: Metadata = { title: "Mis ingresos" };

export default function Page() {
  return (
    <ComingSoon
      title={"Mis ingresos"}
      subtitle={"Cheques recibidos y próximos ingresos."}
      phase={2}
      features={["Registrar cheques e ingresos con fuente, fecha y moneda", "Frecuencia de pago y próxima fecha estimada", "Los ingresos estimados nunca se cuentan como dinero recibido", "Historial de ingresos por mes"]}
    />
  );
}
