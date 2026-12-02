import type { Metadata } from "next";
import { ComingSoon } from "@/components/layout/coming-soon";

export const metadata: Metadata = { title: "Simulador" };

export default function Page() {
  return (
    <ComingSoon
      title={"Simulador"}
      subtitle={"Prueba escenarios sin tocar tus datos."}
      phase={3}
      features={["¿Y si mi próximo cheque es menor?", "¿Y si tengo un gasto inesperado?", "¿Puedo adelantar el pago de una deuda?", "Nada cambia hasta que confirmes"]}
    />
  );
}
