import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/legal-page";

export const metadata: Metadata = { title: "Aviso de privacidad" };

export default function Page() {
  return (
    <LegalPage title="Aviso de privacidad" updated="2 de diciembre de 2026">
      <section>
        <h2>Qué datos guardamos</h2>
        <ul>
          <li>Tu correo, tu nombre y tus preferencias (moneda, zona horaria).</li>
          <li>Lo que tú escribes: cuentas y saldos, ingresos, gastos, pagos programados, deudas, metas de ahorro, tipos de cambio y cotizaciones de envío.</li>
          <li>Una bitácora de cambios para que veas tu actividad.</li>
        </ul>
        <p className="mt-2">EnCuenta no se conecta a tu banco y no pide números de tarjeta ni contraseñas bancarias.</p>
      </section>
      <section>
        <h2>Para qué los usamos</h2>
        <p>Solo para mostrarte tu dinero, tus pagos y tus cálculos. No vendemos tus datos ni los usamos para publicidad.</p>
      </section>
      <section>
        <h2>Quién los procesa</h2>
        <ul>
          <li>Supabase: base de datos e inicio de sesión. Cada usuario solo puede ver sus propios datos.</li>
          <li>Netlify: hospedaje de la aplicación.</li>
          <li>Para el tipo de cambio consultamos fuentes públicas (Banco de México o Banco Central Europeo) sin enviar datos tuyos.</li>
          <li>Si se activa la conexión con Wise, se envía solo la cantidad a cotizar.</li>
        </ul>
      </section>
      <section>
        <h2>Tus derechos</h2>
        <ul>
          <li>Descargar todos tus datos: Configuración → Tus datos → Descargar mis datos.</li>
          <li>Corregirlos: puedes editar o borrar cualquier registro.</li>
          <li>Eliminar tu cuenta: Configuración → Tus datos → Eliminar mi cuenta. Se borra todo de inmediato.</li>
        </ul>
      </section>
      <section>
        <h2>Seguridad</h2>
        <p>La conexión va cifrada (HTTPS) y los datos están separados por usuario en la base de datos. Ningún sistema es 100% seguro; usa una contraseña única.</p>
      </section>
    </LegalPage>
  );
}
