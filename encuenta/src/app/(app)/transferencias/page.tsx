import type { Metadata } from "next";
import { ComingSoon } from "@/components/layout/coming-soon";

export const metadata: Metadata = { title: "Transferencias" };

export default function Page() {
  return (
    <ComingSoon
      title={"Transferencias"}
      subtitle={"Compara servicios de envío de dinero."}
      phase={5}
      features={["Comparación en condiciones equivalentes: tipo de cambio, comisión, cargos y monto recibido", "Solo cotizaciones de integraciones autorizadas, con fuente, fecha y hora", "Si un proveedor no tiene acceso autorizado, se marca como pendiente de integración: nunca cifras inventadas"]}
    />
  );
}
