import type { Metadata } from "next";
import Link from "next/link";
import { AlertTriangle, ArrowRight, CalendarClock, Info, ListChecks, Plus, TrendingUp, Wallet } from "lucide-react";
import { loadDashboard, type DashboardData } from "@/lib/data/dashboard";
import { StateChip } from "@/components/finance/state-chip";
import { categoryLabel } from "@/lib/finance/categories";
import { formatShort, relativeDay } from "@/lib/dates";
import { ButtonLink } from "@/components/ui/button";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardHeader } from "@/components/ui/card";
import { MoneyText } from "@/components/ui/money";
import { FormMessage } from "@/components/ui/field";
import { AccountForm } from "@/components/finance/account-form";
import { ActivityList } from "@/components/finance/activity-list";
import type { CurrencySnapshot } from "@/lib/finance/snapshot";
import { ACCOUNT_KINDS } from "@/lib/validation/settings";
import { FX_SOURCE_LABEL, formatRate } from "@/lib/finance/fx";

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
        action={
          accounts.length ? (
            <ButtonLink href="/movimientos" size="sm" aria-label="Registrar gasto o ingreso">
              <Plus size={16} /> Registrar
            </ButtonLink>
          ) : undefined
        }
      />

      {sp.aviso === "contrasena" ? (
        <div className="mb-5">
          <FormMessage tone="success">Tu contraseña se actualizó correctamente.</FormMessage>
        </div>
      ) : null}

      {accounts.length === 0 ? (
        <Onboarding primary={primary} />
      ) : (
        <div className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[1.35fr_1fr]">
          <div className="flex min-w-0 flex-col gap-5">
            <MoneyHero snap={snapshots[0]} />
            {snapshots.length > 1 ? (
              <div className="grid gap-4 sm:grid-cols-2">
                {snapshots.slice(1).map((s) => (
                  <SecondaryCurrency key={s.currency} snap={s} />
                ))}
              </div>
            ) : null}
            {snapshots.length > 1 ? <CombinedTotal data={data} /> : null}

            <Alerts data={data} />
            <div className="grid gap-5 md:grid-cols-2">
              <UpcomingCard data={data} />
              <IncomeCard data={data} />
            </div>
            <MonthlyCard data={data} />
            <ScheduledCard data={data} />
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
                    <div className="text-right">
                      <MoneyText amountMinor={a.balance_minor} currency={a.currency} className="font-semibold" />
                      {a.reserved_minor > 0 ? (
                        <p className="text-xs text-muted">
                          apartado <MoneyText amountMinor={a.reserved_minor} currency={a.currency} />
                        </p>
                      ) : null}
                    </div>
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
      <p className="mt-2 text-sm text-hero-muted">Lo que puedes gastar sin afectar tus pagos apartados ni tus ahorros.</p>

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
          Aún no tienes dinero comprometido. Lo que apartes para un pago y los gastos con fecha futura se descuentan
          de lo disponible sin tocar tu saldo.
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

function CombinedTotal({ data }: { data: DashboardData }) {
  const c = data.combined;
  if (!c)
    return (
      <p className="flex items-start gap-2 px-1 text-[13px] leading-relaxed text-muted">
        <Info size={15} className="mt-0.5 shrink-0" />
        Mostramos USD y MXN por separado. La suma está pendiente: no hay un tipo de cambio con fuente y fecha. Puedes
        escribir uno en <Link href="/configuracion#tipo-de-cambio" className="font-semibold text-accent-ink hover:underline">Configuración</Link>.
      </p>
    );
  return (
    <Card className="rise" aria-label="Todo junto">
      <p className="text-sm font-medium text-muted">Todo junto, en {c.currency} (aprox.)</p>
      <p className="mt-1 font-display text-[26px] font-extrabold tracking-[-0.03em]" data-testid="combined-total">
        ≈ <MoneyText amountMinor={c.availableMinor} currency={c.currency} /> <span className="text-sm font-medium text-muted">disponible</span>
      </p>
      <p className="mt-1 text-[13px] text-muted">
        Total ≈ <MoneyText amountMinor={c.totalMinor} currency={c.currency} className="font-medium text-ink-2" />
      </p>
      <p className="mt-2 text-xs leading-relaxed text-muted">
        1 USD = {formatRate(c.rate.ratePpm)} MXN · {FX_SOURCE_LABEL[c.rate.source]} · {formatShort(c.rate.date)}
      </p>
    </Card>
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

function Alerts({ data }: { data: DashboardData }) {
  const { overdue, unfunded, lateIncome } = data.alerts;
  if (!overdue.length && !unfunded.length && !lateIncome.length) return null;
  return (
    <section aria-label="Avisos" className="flex flex-col gap-2">
      {overdue.length ? (
        <AlertLine tone="danger" href="/obligaciones">
          {overdue.length === 1 ? `“${overdue[0].item.name}” está vencido` : `${overdue.length} pagos vencidos`} sin registrar como pagado.
        </AlertLine>
      ) : null}
      {unfunded.length ? (
        <AlertLine tone="warning" href="/planificar">
          {unfunded.length === 1
            ? `A “${unfunded[0].item.name}” le falta dinero apartado`
            : `${unfunded.length} pagos de los próximos ${data.windowDays} días no tienen todo el dinero apartado`}
          .
        </AlertLine>
      ) : null}
      {lateIncome.length ? (
        <AlertLine tone="warning" href="/ingresos">
          {lateIncome.length === 1 ? `“${lateIncome[0].item.name}” no se ha registrado` : `${lateIncome.length} ingresos esperados no se han registrado`}
          . Si ya llegó, márcalo; no cuenta como dinero hasta entonces.
        </AlertLine>
      ) : null}
    </section>
  );
}

function AlertLine({ tone, href, children }: { tone: "danger" | "warning"; href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className={
        "flex items-start gap-2.5 rounded-2xl px-4 py-3 text-[14px] leading-snug " +
        (tone === "danger" ? "bg-danger-bg text-danger" : "bg-warning-bg text-warning")
      }
    >
      <AlertTriangle size={17} className="mt-0.5 shrink-0" />
      <span className="min-w-0 flex-1">{children}</span>
      <ArrowRight size={16} className="mt-0.5 shrink-0" />
    </Link>
  );
}

function UpcomingCard({ data }: { data: DashboardData }) {
  const list = data.upcomingPayments;
  return (
    <Card>
      <CardHeader
        title="Próximos pagos"
        eyebrow={`Próximos ${data.windowDays} días`}
        action={<Link href="/obligaciones" className="text-sm font-semibold text-accent-ink hover:underline">Ver todos</Link>}
      />
      {list.length ? (
        <ul className="space-y-3">
          {list.map((o) => (
            <li key={o.key} className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate font-medium">{o.item.name}</p>
                <p className="text-[13px] text-muted">
                  <span className="first-letter:uppercase">{formatShort(o.dueOn)}</span> · {relativeDay(o.dueOn, data.today)}
                </p>
              </div>
              <div className="flex flex-col items-end gap-1">
                <MoneyText amountMinor={o.item.amountMinor} currency={o.item.currency} className="font-semibold" />
                <StateChip state={o.state} />
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <ModuleEmpty
          icon={CalendarClock}
          text={data.hasPlannedItems ? "No tienes pagos pendientes en estos días." : "Agrega tus pagos fijos (renta, luz, envíos) para ver cuándo vencen y si ya tienes el dinero apartado."}
          href="/obligaciones"
          cta={data.hasPlannedItems ? "Ver obligaciones" : "Agregar pagos"}
        />
      )}
    </Card>
  );
}

function IncomeCard({ data }: { data: DashboardData }) {
  const next = data.expectedIncome[0];
  const last = data.lastIncome;
  return (
    <Card>
      <CardHeader
        title="Ingresos"
        action={<Link href="/ingresos" className="text-sm font-semibold text-accent-ink hover:underline">Ver</Link>}
      />
      {next || last ? (
        <div className="space-y-4">
          {next ? (
            <div>
              <p className="text-[13px] text-muted">Próximo esperado · no cuenta hasta que llegue</p>
              <p className="mt-0.5 font-medium">{next.item.name}</p>
              <p className="text-[13px] text-muted">
                <span className="first-letter:uppercase">{formatShort(next.dueOn)}</span> · {relativeDay(next.dueOn, data.today)} · aprox.{" "}
                <MoneyText amountMinor={next.item.amountMinor} currency={next.item.currency} className="font-semibold text-ink" />
              </p>
            </div>
          ) : null}
          {last ? (
            <div>
              <p className="text-[13px] text-muted">Último recibido</p>
              <p className="mt-0.5 font-medium">{last.description || categoryLabel(last.category)}</p>
              <p className="text-[13px] text-muted">
                {formatShort(last.occurred_on)} · <MoneyText amountMinor={last.amount_minor} currency={last.currency} className="font-semibold text-ink" />
              </p>
            </div>
          ) : null}
        </div>
      ) : (
        <ModuleEmpty
          icon={Wallet}
          text="Agrega tu cheque para saber cuándo llega el próximo. Los ingresos esperados nunca cuentan como dinero recibido."
          href="/ingresos"
          cta="Agregar ingreso"
        />
      )}
    </Card>
  );
}

function ScheduledCard({ data }: { data: DashboardData }) {
  if (!data.scheduled.length) return null;
  const list = [...data.scheduled].sort((a, b) => (a.occurred_on < b.occurred_on ? -1 : 1)).slice(0, 5);
  return (
    <Card>
      <CardHeader title="Movimientos programados" eyebrow="Aún no tocan tu saldo" />
      <ul className="space-y-3">
        {list.map((m) => (
          <li key={m.id} className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate font-medium">{m.description || categoryLabel(m.category)}</p>
              <p className="text-[13px] text-muted">
                Se aplica el {formatShort(m.occurred_on)} · {relativeDay(m.occurred_on, data.today)}
              </p>
            </div>
            <MoneyText amountMinor={m.amount_minor} currency={m.currency} className="font-semibold" />
          </li>
        ))}
      </ul>
      <p className="mt-4 text-[13px] leading-relaxed text-muted">
        Los gastos programados ya se restan de lo disponible para que no gastes ese dinero; los ingresos programados no
        cuentan hasta que llegue su día.
      </p>
    </Card>
  );
}

function MonthlyCard({ data }: { data: DashboardData }) {
  return (
    <Card>
      <CardHeader
        title="Resumen del mes"
        action={<Link href="/movimientos" className="text-sm font-semibold text-accent-ink hover:underline">Movimientos</Link>}
      />
      {data.monthly.length ? (
        <div className="space-y-4">
          {data.monthly.map((m) => (
            <dl key={m.currency} className="grid grid-cols-3 gap-3">
              <div>
                <dt className="text-[13px] text-muted">Entró</dt>
                <dd className="mt-0.5 font-semibold"><MoneyText amountMinor={m.income} currency={m.currency} /></dd>
              </div>
              <div>
                <dt className="text-[13px] text-muted">Salió</dt>
                <dd className="mt-0.5 font-semibold"><MoneyText amountMinor={m.spent} currency={m.currency} /></dd>
              </div>
              <div>
                <dt className="text-[13px] text-muted">Diferencia</dt>
                <dd className={"mt-0.5 font-semibold " + (m.income - m.spent < 0 ? "text-danger" : "text-accent-ink")}>
                  <MoneyText amountMinor={m.income - m.spent} currency={m.currency} />
                </dd>
              </div>
            </dl>
          ))}
        </div>
      ) : (
        <ModuleEmpty
          icon={TrendingUp}
          text="Registra tus gastos e ingresos y aquí verás cuánto entró y cuánto salió este mes."
          href="/movimientos"
          cta="Registrar un gasto"
        />
      )}
    </Card>
  );
}

function Onboarding({ primary }: { primary: "USD" | "MXN" }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[1fr_1.1fr]">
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
          {["Agrega tus cuentas y saldos", "Registra tus pagos fijos (renta, servicios, envíos)", "Aparta dinero para cada pago"].map(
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
