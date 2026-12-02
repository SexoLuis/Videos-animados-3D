import type { Metadata } from "next";
import { ComingSoon } from "@/components/layout/coming-soon";

export const metadata: Metadata = { title: "Ahorros" };

export default function Page() {
  return (
    <ComingSoon
      title={"Ahorros"}
      subtitle={"Tus metas y tu progreso."}
      phase={4}
      features={["Fondo de emergencia, auto, viajes, vivienda, inversión o metas propias", "Cantidad objetivo, ahorrado, fecha objetivo y progreso", "El ahorro se distingue de los gastos"]}
    />
  );
}
