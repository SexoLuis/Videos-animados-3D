import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarClock, Info, ListChecks, TrendingUp, Wallet } from "lucide-react";
import { loadDashboard } from "@/lib/data/dashboard";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardHeader, PhaseBadge } from "@/components/ui/card";
import { MoneyText } from "@/components/ui/money";
import { FormMessage } from "@/components/ui/field";
import { AccountForm } from "@/components/finance/account-form";
import { ActivityList } from "@/components/finance/activity-list";
import type { CurrencySnapshot } from "@/lib/finance/snapshot";
import { ACCOUNT_KINDS } from "@/lib/validation/settings";

export const metadata: Metadata = { title: "Inicio" };

export default async function InicioPage({ searchParams }: PageProps<"/inicio">) {
  const sp = await searchParams;
  const data = await loadDashboard();
  const { profile, snapshots, accounts, activity, primary } = data;
  const firstName = profile.full_name?.split(" ")[0];
  const today = new Intl.DateTimeFormat("es-MX", {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: profile.timezone,
  }).format(new Date());

  return (
    <>
      <PageHeader
        title={firstName ? `Hola, ${firstName}` : "Hola"}
        subtitle={<span className="block first-letter:uppercase">{today}</span>}
      />

      {sp.aviso === "contrasena" ? (
        <div className="mb-5">
          <FormMessage tone="success">Tu contraseña se actualizó correctamente.</FormMessage>
        </div>
      ) : null}

      {accounts.length === 0 ? (
        <Onboarding primary={primary} />
      ) : (
        <div className="grid gap-5 lg:grid-cols-[1.35fr_1fr]">
          <div className="flex min-w-0 flex-col gap-5">
            <MoneyHero snap={snapshots[0]} />
            {snapshots.length > 1 ? (
              <div className="grid gap-4 sm:grid-cols-2">
                {snapshots.slice(1).map((s) => (
                  <SecondaryCurrency key={s.currency} snap={s} />
                ))}
              </div>
            ) : null}
            {snapshots.length > 1 ? (
              <p className="flex items-start gap-2 px-1 text-[13px] leading-relaxed text-muted">
                <Info size={15} className="mt-0.5 shrink-0" />
                Mostramos USD y MXN por separado. No sumamos monedas distintas sin un tipo de cambio identificado; el
                total combinado con fuente y fecha llega en la Fase 4.
              </p>
            ) : null}

            <div className="grid gap-5 md:grid-cols-2">
              <UpcomingCard />
              <IncomeCard />
            </div>
            <MonthlyCard />
          </div>

          <div className="flex min-w-0 flex-col gap-5">
            <Card>
              <CardHeader
                title="Tus cuentas"
                action={
                  <Link href="/configuracion#cuentas" className="text-sm font-semibold text-accent-ink hover:underline">
                    Administrar
                  </Link>
                }
              />
              <ul className="divide-y divide-line">
                {accounts.map((a) => (
                  <li key={a.id} className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-surface-2 text-ink-2">
                        <Wallet size={18} />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate font-medium">{a.name}</p>
                        <p className="text-xs text-muted">{ACCOUNT_KINDS.find((k) => k.value === a.kind)?.label}</p>
                      </div>
                    </div>
                    <MoneyText amountMinor={a.opening_balance_minor} currency={a.currency} className="font-semibold" />
                  </li>
                ))}
              </ul>
            </Card>
            <Card>
              <CardHeader title="Actividad reciente" />
              <ActivityList items={activity} timezone={profile.timezone} />
            </Card>
          </div>
        </div>
      )}
    </>
  );
}

function MoneyHero({ snap }: { snap: CurrencySnapshot }) {
  const total = snap.total.amountMinor;
  const committed = snap.committed.amountMinor;
  const committedPct = total > 0 ? Math.min(100, Math.round((committed / total) * 100)) : 0;

  return (
    <section className="rise relative overflow-hidden rounded-[1.75rem] bg-hero p-6 text-hero-ink shadow-card sm:p-7" aria-label={`Resumen en ${snap.currency}`}>
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-medium text-hero-muted">Disponible para gastar</p>
        <span className="rounded-full bg-white/10 px-2.5 py-1 text-xs font-semibold tracking-[0.04em]">{snap.currency}</span>
      </div>
      <p className="mt-2 font-display text-[44px] font-extrabold leading-none tracking-[-0.035em] text-lime sm:text-[54px]">
        <MoneyText amountMinor={snap.available.amountMinor} currency={snap.currency} codeClassName="text-hero-ink" />
      </p>
      <p className="mt-2 text-sm text-hero-muted">Lo que puedes gastar sin afectar tus pagos apartados.</p>

      <div className="mt-6" aria-hidden>
        <div className="flex h-3 overflow-hidden rounded-full bg-white/10">
          <div className="bar-grow h-full bg-[#56625f]" style={{ width: `${committedPct}%` }} />
          <div className="bar-grow h-full flex-1 bg-lime" style={{ animationDelay: "120ms" }} />
        </div>
      </div>

      <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-white/10 pt-5">
        <div>
          <dt className="flex items-center gap-2 text-[13px] text-hero-muted">
            <span className="h-2.5 w-2.5 rounded-full bg-[#e8f0dc]" /> Dinero total
          </dt>
          <dd className="mt-1 text-xl font-bold">
            <MoneyText amountMinor={snap.total.amountMinor} currency={snap.currency} />
          </dd>
        </div>
        <div>
          <dt className="flex items-center gap-2 text-[13px] text-hero-muted">
            <span className="h-2.5 w-2.5 rounded-full bg-[#56625f] ring-1 ring-white/30" /> Comprometido
          </dt>
          <dd className="mt-1 text-xl font-bold">
            <MoneyText amountMinor={snap.committed.amountMinor} currency={snap.currency} />
          </dd>
        </div>
      </dl>
      {committed === 0 ? (
        <p className="mt-4 rounded-xl bg-white/[0.06] px-3.5 py-2.5 text-[13px] leading-relaxed text-hero-muted">
          Aún no tienes dinero apartado. Cuando registres obligaciones (Fase 2), lo comprometido se descontará de lo
          disponible sin tocar tu saldo.
        </p>
      ) : null}
      {snap.overCommitted ? (
        <p className="mt-4 rounded-xl bg-[#3a1f1b] px-3.5 py-2.5 text-[13px] text-[#ffb4a8]">
          Tienes más dinero apartado del que hay en tus cuentas. Revisa tus reservas.
        </p>
      ) : null}
    </section>
  );
}

function SecondaryCurrency({ snap }: { snap: CurrencySnapshot }) {
  return (
    <Card className="rise">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-muted">Disponible</p>
        <span className="rounded-full bg-surface-2 px-2.5 py-1 text-xs font-semibold">{snap.currency}</span>
      </div>
      <p className="mt-2 font-display text-[28px] font-extrabold tracking-[-0.03em]">
        <MoneyText amountMinor={snap.available.amountMinor} currency={snap.currency} />
      </p>
      <p className="mt-1 text-[13px] text-muted">
        Total <MoneyText amountMinor={snap.total.amountMinor} currency={snap.currency} className="font-medium text-ink-2" /> ·
        comprometido <MoneyText amountMinor={snap.committed.amountMinor} currency={snap.currency} className="font-medium text-ink-2" />
      </p>
    </Card>
  );
}

function ModuleEmpty({ icon: Icon, text, href, cta }: { icon: typeof ListChecks; text: string; href: string; cta: string }) {
  return (
    <div className="flex flex-col items-start gap-3">
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-lime-soft text-graphite">
        <Icon size={19} />
      </span>
      <p className="text-[14.5px] leading-relaxed text-muted">{text}</p>
      <Link href={href} className="inline-flex items-center gap-1 text-sm font-semibold text-accent-ink hover:underline">
        {cta} <ArrowRight size={15} />
      </Link>
    </div>
  );
}

function UpcomingCard() {
  return (
    <Card>
      <CardHeader title="Próximos pagos" action={<PhaseBadge phase={2} />} />
      <ModuleEmpty
        icon={CalendarClock}
        text="Aquí verás lo que vence pronto y si ya tienes el dinero apartado para cada pago."
        href="/obligaciones"
        cta="Ver obligaciones"
      />
    </Card>
  );
}

function IncomeCard() {
  return (
    <Card>
      <CardHeader title="Ingresos" action={<PhaseBadge phase={2} />} />
      <ModuleEmpty
        icon={Wallet}
        text="Tus últimos cheques y la fecha estimada del próximo. Los ingresos estimados nunca cuentan como dinero recibido."
        href="/ingresos"
        cta="Ver ingresos"
      />
    </Card>
  );
}

function MonthlyCard() {
  return (
    <Card>
      <CardHeader title="Resumen del mes" action={<PhaseBadge phase={2} />} />
      <ModuleEmpty
        icon={TrendingUp}
        text="Ingresos, gastos, ahorro y la evolución de tu dinero mes a mes, en cuanto registres movimientos."
        href="/ingresos"
        cta="Empezar a registrar"
      />
    </Card>
  );
}

function Onboarding({ primary }: { primary: "USD" | "MXN" }) {
  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_1.1fr]">
      <section className="rise rounded-[1.75rem] bg-hero p-7 text-hero-ink shadow-card">
        <p className="text-sm font-medium text-lime">Primer paso</p>
        <h2 className="mt-2 font-display text-[28px] font-bold leading-tight tracking-[-0.025em]">
          ¿Dónde está tu dinero hoy?
        </h2>
        <p className="mt-3 text-[15px] leading-relaxed text-hero-muted">
          Agrega tus cuentas con su saldo actual: banco, efectivo o billetera digital. Con eso calculamos tu dinero
          total. Después registrarás tus pagos para saber cuánto está comprometido y cuánto queda disponible.
        </p>
        <ol className="mt-6 space-y-3 text-[14.5px]">
          {["Agrega tus cuentas y saldos", "Registra tus obligaciones (renta, servicios, envíos)", "Reparte tu próximo cheque"].map(
            (s, i) => (
              <li key={s} className="flex items-center gap-3">
                <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-[13px] font-bold ${i === 0 ? "bg-lime text-graphite" : "bg-white/10 text-hero-muted"}`}>
                  {i + 1}
                </span>
                <span className={i === 0 ? "text-hero-ink" : "text-hero-muted"}>{s}</span>
              </li>
            ),
          )}
        </ol>
      </section>
      <Card>
        <CardHeader title="Agrega tu primera cuenta" />
        <AccountForm defaultCurrency={primary} />
      </Card>
    </div>
  );
}
