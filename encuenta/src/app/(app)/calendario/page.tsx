import type { Metadata } from "next";
import { ComingSoon } from "@/components/layout/coming-soon";

export const metadata: Metadata = { title: "Calendario" };

export default function Page() {
  return (
    <ComingSoon
      title={"Calendario"}
      subtitle={"Qué vence y cuándo."}
      phase={2}
      features={["Vista mensual de pagos e ingresos esperados", "Estado de reserva de cada pago", "Según tu zona horaria"]}
    />
  );
}
