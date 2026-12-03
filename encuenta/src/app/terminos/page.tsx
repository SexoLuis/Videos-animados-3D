import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/legal-page";

export const metadata: Metadata = { title: "Términos de uso" };

export default function Page() {
  return (
    <LegalPage title="Términos de uso" updated="2 de diciembre de 2026">
      <section>
        <h2>Qué es EnCuenta</h2>
        <p>
          Una herramienta para organizar tu dinero personal en dólares y pesos. No es un banco, no guarda ni mueve tu dinero y no es asesoría financiera,
          fiscal ni legal.
        </p>
      </section>
      <section>
        <h2>Tus números</h2>
        <ul>
          <li>Los cálculos se hacen con lo que tú registras. Si un dato está mal, el resultado también.</li>
          <li>Las fechas de pago de deudas e intereses son estimaciones; tu banco puede calcular distinto.</li>
          <li>El tipo de cambio es de referencia y siempre indica su fuente y fecha. No es el precio al que te cambian.</li>
          <li>Las cotizaciones de envío son las que tú copias o las que da un servicio conectado. Confirma siempre en el servicio antes de enviar.</li>
        </ul>
      </section>
      <section>
        <h2>Tu cuenta</h2>
        <ul>
          <li>Eres responsable de cuidar tu contraseña.</li>
          <li>Puedes dejar de usar EnCuenta y eliminar tu cuenta cuando quieras desde Configuración.</li>
        </ul>
      </section>
      <section>
        <h2>Cambios</h2>
        <p>Si cambian estos términos, actualizaremos la fecha de arriba.</p>
      </section>
    </LegalPage>
  );
}
