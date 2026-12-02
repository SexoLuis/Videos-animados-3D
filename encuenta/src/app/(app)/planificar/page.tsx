import type { Metadata } from "next";
import Link from "next/link";
import { Info } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardHeader } from "@/components/ui/card";
import { Field, FormMessage, Input, Select } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { MoneyText } from "@/components/ui/money";
import { PlanEditor } from "@/components/finance/plan-editor";
import { getUserContext, loadAccounts, loadOccurrenceContext, loadPlannedItems } from "@/lib/data/finance";
import { buildOccurrences } from "@/lib/finance/occurrences";
import { PLAN_MODES, planDistribution, type PlanMode } from "@/lib/finance/planner";
import { addDays, formatShort } from "@/lib/dates";
import { formatMoney, money, parseAmount, toDecimalString } from "@/lib/money";

export const metadata: Metadata = { title: "Planificar cheque" };

const HORIZON_DAYS = 45;

export default async function PlanificarPage({ searchParams }: PageProps<"/planificar">) {
  const sp = await searchParams;
  const { profile, primary, today } = await getUserContext();
  const accounts = await loadAccounts();

  if (!accounts.length) {
    return (
      <>
        <PageHeader title="Planificar cheque" subtitle="Reparte tu dinero entre tus pagos antes de gastarlo." />
        <Card className="max-w-xl">
          <p className="text-sm text-muted">
            Primero agrega una cuenta en <Link href="/configuracion" className="font-semibold text-accent-ink hover:underline">Configuración</Link>.
          </p>
        </Card>
      </>
    );
  }

  const account =
    accounts.find((a) => a.id === sp.cuenta) ?? accounts.find((a) => a.currency === primary) ?? accounts[0];
  const currency = account.currency;
  const freeMinor = Math.max(0, account.balance_minor - account.reserved_minor - account.scheduled_out_minor);
  const mode: PlanMode = PLAN_MODES.some((m) => m.value === sp.modo) ? (sp.modo as PlanMode) : profile.planning_mode;

  let amountError: string | null = null;
  let requested = freeMinor;
  if (typeof sp.monto === "string" && sp.monto.trim()) {
    try {
      requested = parseAmount(sp.monto, currency);
    } catch (e) {
      amountError = (e as Error).message;
    }
  }
  const budgetMinor = Math.min(requested, freeMinor);

  const from = addDays(today, -60);
  const to = addDays(today, HORIZON_DAYS);
  const [items, ctx] = await Promise.all([loadPlannedItems(), loadOccurrenceContext(from, to)]);
  const occurrences = buildOccurrences(
    items.filter((i) => i.currency === currency),
    from,
    to,
    ctx,
  );
  const paydays = occurrences
    .filter((o) => o.item.direction === "ingreso" && o.dueOn > today && !o.settlement && o.state !== "omitido")
    .map((o) => o.dueOn);
  const plan = planDistribution({ budgetMinor, occurrences, paydays, mode, today });
  const nextPayday = [...paydays].sort()[0];
  const appliedTotal = Number(sp.aplicado);
  const appliedCount = Number(sp.pagos);
  const applied =
    Number.isSafeInteger(appliedTotal) && appliedTotal > 0 && Number.isInteger(appliedCount) && appliedCount > 0
      ? { total: appliedTotal, count: appliedCount }
      : null;

  return (
    <>
      <PageHeader title="Planificar cheque" subtitle="Reparte tu dinero entre tus pagos antes de gastarlo." />
      {applied ? (
        <div className="mb-5">
          <FormMessage tone="success">
            Listo: apartaste {formatMoney(money(applied.total, currency))} para {applied.count} pago{applied.count === 1 ? "" : "s"}.{" "}
            <Link href="/obligaciones" className="font-semibold underline">Ver obligaciones</Link>
          </FormMessage>
        </div>
      ) : null}
      <div className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[1fr_1.25fr]">
        <div className="flex min-w-0 flex-col gap-5">
          <Card>
            <CardHeader title="¿Qué vas a repartir?" />
            <form method="get" className="flex flex-col gap-4">
              <Field label="Cuenta" htmlFor="pl-cuenta" hint={<>Libre hoy: <MoneyText amountMinor={freeMinor} currency={currency} /></>}>
                <Select id="pl-cuenta" name="cuenta" defaultValue={account.id}>
                  {accounts.map((a) => (
                    <option key={a.id} value={a.id}>{a.name} · {a.currency}</option>
                  ))}
                </Select>
              </Field>
              <Field
                label={`Cantidad a repartir (${currency})`}
                htmlFor="pl-monto"
                error={amountError ?? undefined}
                hint="Normalmente, lo que te llegó en tu cheque. Por defecto, todo lo libre."
              >
                <Input id="pl-monto" name="monto" inputMode="decimal" defaultValue={toDecimalString(budgetMinor, currency)} autoComplete="off" />
              </Field>
              <fieldset className="flex flex-col gap-2">
                <legend className="mb-1.5 text-sm font-medium text-ink-2">¿Cómo quieres apartar?</legend>
                {PLAN_MODES.map((m) => (
                  <label key={m.value} className="flex cursor-pointer items-start gap-3 rounded-xl border border-line p-3 has-[:checked]:border-accent-ink has-[:checked]:bg-lime-soft/40">
                    <input type="radio" name="modo" value={m.value} defaultChecked={m.value === mode} className="mt-1 h-4 w-4 accent-[var(--accent-ink)]" />
                    <span>
                      <span className="block font-semibold">{m.label}</span>
                      <span className="block text-[13px] text-muted">{m.hint}</span>
                    </span>
                  </label>
                ))}
              </fieldset>
              <Button type="submit" variant="secondary" className="self-start">Calcular reparto</Button>
            </form>
          </Card>
          {requested > freeMinor ? (
            <p className="flex items-start gap-2 px-1 text-[13px] leading-relaxed text-warning">
              <Info size={15} className="mt-0.5 shrink-0" />
              Solo hay <MoneyText amountMinor={freeMinor} currency={currency} /> libres en {account.name}; se reparte eso.
            </p>
          ) : null}
          <p className="flex items-start gap-2 px-1 text-[13px] leading-relaxed text-muted">
            <Info size={15} className="mt-0.5 shrink-0" />
            {nextPayday ? (
              <span>
                Tu próximo cheque esperado llega el {formatShort(nextPayday)}. “Poco a poco” divide cada pago entre los cheques que llegan
                antes de que venza.
              </span>
            ) : (
              <span>
                No tienes cheques esperados en {currency}. Agrega tu ingreso fijo en{" "}
                <Link href="/ingresos" className="font-semibold text-accent-ink hover:underline">Ingresos</Link> para poder apartar poco a poco.
              </span>
            )}
          </p>
        </div>

        <Card>
          <CardHeader title="Propuesta" eyebrow={`Pagos de los próximos ${HORIZON_DAYS} días · por prioridad`} />
          {plan.lines.length ? (
            <>
              {plan.shortfallMinor > 0 ? (
                <p className="mb-4 rounded-xl bg-warning-bg px-4 py-3 text-sm text-warning">
                  No alcanza para todo: faltan <MoneyText amountMinor={plan.shortfallMinor} currency={currency} className="font-semibold" />.
                  Se cubrió primero lo vencido, lo de prioridad alta y lo obligatorio.
                </p>
              ) : null}
              <PlanEditor
                key={`${account.id}-${budgetMinor}-${mode}`}
                lines={plan.lines}
                accountId={account.id}
                currency={currency}
                budgetMinor={budgetMinor}
              />
            </>
          ) : (
            <p className="text-sm text-muted">
              {items.some((i) => i.direction === "pago" && i.currency === currency)
                ? `Todos tus pagos en ${currency} de los próximos ${HORIZON_DAYS} días ya están apartados o pagados.`
                : `No tienes pagos en ${currency}. Agrégalos en `}
              {items.some((i) => i.direction === "pago" && i.currency === currency) ? null : (
                <Link href="/obligaciones" className="font-semibold text-accent-ink hover:underline">Obligaciones</Link>
              )}
            </p>
          )}
        </Card>
      </div>
    </>
  );
}
