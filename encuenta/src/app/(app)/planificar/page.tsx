import type { Metadata } from "next";
import { ComingSoon } from "@/components/layout/coming-soon";

export const metadata: Metadata = { title: "Planificar cheque" };

export default function Page() {
  return (
    <ComingSoon
      title={"Planificar cheque"}
      subtitle={"Reparte cada ingreso entre tus obligaciones."}
      phase={3}
      features={["Propuesta automática según fechas, prioridades y reservas existentes", "Apartar progresivamente o cubrir pagos completos, o combinar ambos", "Indica qué queda cubierto, parcialmente cubierto o pendiente", "Modificas las cantidades antes de confirmar; nada cambia sin tu autorización"]}
    />
  );
}
