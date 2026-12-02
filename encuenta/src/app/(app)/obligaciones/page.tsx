import type { Metadata } from "next";
import { ComingSoon } from "@/components/layout/coming-soon";

export const metadata: Metadata = { title: "Mis obligaciones" };

export default function Page() {
  return (
    <ComingSoon
      title={"Mis obligaciones"}
      subtitle={"Renta, servicios, envíos, préstamos y más."}
      phase={2}
      features={["Nombre, cantidad, moneda, categoría y prioridad", "Frecuencia semanal, quincenal, mensual, anual o personalizada", "Obligatoria o flexible; apartar poco a poco o pagar completa", "Estado: pendiente, parcialmente reservada, reservada o pagada", "Editar, pausar o eliminar"]}
    />
  );
}
