import type { Metadata } from "next";
import { Bell, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardHeader, PhaseBadge } from "@/components/ui/card";
import { AccountForm } from "@/components/finance/account-form";
import { ProfileForm } from "./profile-form";
import { AccountRow } from "./account-row";
import { getProfile, requireUser } from "@/lib/auth/session";
import { isCurrencyCode } from "@/lib/money";
import { ACCOUNT_KINDS } from "@/lib/validation/settings";
import { signOutAction } from "../../(auth)/actions";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "Configuración" };

export default async function ConfiguracionPage() {
  const { supabase, user } = await requireUser();
  const profile = await getProfile();
  const { data: accounts } = await supabase
    .from("financial_accounts")
    .select("*")
    .eq("is_archived", false)
    .order("created_at");
  const primary = isCurrencyCode(profile.primary_currency) ? profile.primary_currency : "USD";

  return (
    <>
      <PageHeader title="Configuración" subtitle="Tu perfil, tus cuentas y tus preferencias." />
      <div className="grid gap-5 lg:grid-cols-[1.25fr_1fr]">
        <div className="flex min-w-0 flex-col gap-5">
          <Card>
            <CardHeader title="Perfil" />
            <ProfileForm profile={profile} email={user.email ?? ""} />
          </Card>
          <Card>
            <CardHeader title="Notificaciones" action={<PhaseBadge phase={2} />} />
            <p className="flex items-start gap-3 text-[14.5px] leading-relaxed text-muted">
              <Bell size={18} className="mt-0.5 shrink-0" />
              Avisos de vencimientos, pagos sin reserva suficiente, metas e ingresos registrados. Podrás elegir cuáles
              recibir cuando lleguen las obligaciones.
            </p>
          </Card>
        </div>
        <div className="flex min-w-0 flex-col gap-5">
          <Card id="cuentas">
            <CardHeader title="Tus cuentas" eyebrow="Dinero total" />
            {accounts?.length ? (
              <ul className="mb-6 divide-y divide-line">
                {accounts.filter((a) => isCurrencyCode(a.currency)).map((a) => (
                  <AccountRow
                    key={a.id}
                    id={a.id}
                    name={a.name}
                    kindLabel={ACCOUNT_KINDS.find((k) => k.value === a.kind)?.label ?? "Cuenta"}
                    currency={a.currency as "USD" | "MXN"}
                    balanceMinor={a.opening_balance_minor}
                  />
                ))}
              </ul>
            ) : (
              <p className="mb-5 text-sm text-muted">Aún no tienes cuentas registradas.</p>
            )}
            <details className="group rounded-xl border border-line p-4" open={!accounts?.length}>
              <summary className="cursor-pointer list-none font-semibold text-ink marker:hidden">
                <span className="group-open:hidden">+ Agregar otra cuenta</span>
                <span className="hidden group-open:inline">Nueva cuenta</span>
              </summary>
              <div className="mt-4">
                <AccountForm defaultCurrency={primary} compact />
              </div>
            </details>
          </Card>
          <Card>
            <CardHeader title="Seguridad" />
            <p className="mb-4 flex items-start gap-3 text-[14.5px] leading-relaxed text-muted">
              <ShieldCheck size={18} className="mt-0.5 shrink-0 text-accent-ink" />
              Tus datos están aislados por usuario en la base de datos. Nadie más puede consultarlos ni modificarlos.
            </p>
            <form action={signOutAction}>
              <Button type="submit" variant="secondary">Cerrar sesión</Button>
            </form>
          </Card>
        </div>
      </div>
    </>
  );
}
