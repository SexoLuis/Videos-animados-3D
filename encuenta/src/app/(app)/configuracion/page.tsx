import type { Metadata } from "next";
import { Bell, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardHeader } from "@/components/ui/card";
import { AccountForm } from "@/components/finance/account-form";
import { ProfileForm } from "./profile-form";
import { AccountRow } from "./account-row";
import { getProfile, requireUser } from "@/lib/auth/session";
import { isCurrencyCode } from "@/lib/money";
import { getUserContext, loadAccounts } from "@/lib/data/finance";
import { hasBanxicoToken, loadAutoRate, loadManualRate } from "@/lib/data/fx";
import { FxCard } from "@/components/phase4/fx-card";
import { DataCard } from "@/components/phase6/danger-zone";
import { ACCOUNT_KINDS } from "@/lib/validation/settings";
import { signOutAction } from "../../(auth)/actions";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "Configuración" };

export default async function ConfiguracionPage() {
  const { user } = await requireUser();
  const profile = await getProfile();
  const [accounts, autoRate, manualRate] = await Promise.all([loadAccounts(), loadAutoRate(), loadManualRate()]);
  const { today } = await getUserContext();
  const primary = isCurrencyCode(profile.primary_currency) ? profile.primary_currency : "USD";

  return (
    <>
      <PageHeader title="Configuración" subtitle="Tu perfil, tus cuentas y tus preferencias." />
      <div className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[1.25fr_1fr]">
        <div className="flex min-w-0 flex-col gap-5">
          <Card>
            <CardHeader title="Perfil" />
            <ProfileForm profile={profile} email={user.email ?? ""} />
          </Card>
          <FxCard
            autoRate={autoRate}
            manualRate={manualRate}
            source={profile.fx_source === "manual" ? "manual" : "auto"}
            hasToken={hasBanxicoToken()}
            today={today}
          />
          <Card>
            <CardHeader title="Avisos" />
            <p className="flex items-start gap-3 text-[14.5px] leading-relaxed text-muted">
              <Bell size={18} className="mt-0.5 shrink-0" />
              En Inicio verás avisos de pagos vencidos, pagos próximos sin dinero apartado e ingresos que no han
              llegado. Las notificaciones al teléfono aún no están disponibles.
            </p>
          </Card>
        </div>
        <div className="flex min-w-0 flex-col gap-5">
          <Card id="cuentas">
            <CardHeader title="Tus cuentas" eyebrow="Dinero total" />
            {accounts?.length ? (
              <ul className="mb-6 divide-y divide-line">
                {accounts.map((a) => (
                  <AccountRow
                    key={a.id}
                    id={a.id}
                    name={a.name}
                    kindLabel={ACCOUNT_KINDS.find((k) => k.value === a.kind)?.label ?? "Cuenta"}
                    currency={a.currency}
                    balanceMinor={a.balance_minor}
                    reservedMinor={a.reserved_minor}
                    scheduledOutMinor={a.scheduled_out_minor}
                    goalsMinor={a.goals_minor}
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
          <DataCard />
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
