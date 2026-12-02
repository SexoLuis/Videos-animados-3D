"use client";

import { useActionState, useMemo, useState } from "react";
import { applyPlanAction } from "@/lib/actions/finance";
import type { FormState } from "@/app/(app)/configuracion/actions";
import type { PlanLine } from "@/lib/finance/planner";
import { FormMessage, Input } from "@/components/ui/field";
import { SubmitButton } from "@/components/ui/submit-button";
import { MoneyText } from "@/components/ui/money";
import { formatShort } from "@/lib/dates";
import { formatMoney, money, parseAmount, toDecimalString, type CurrencyCode } from "@/lib/money";
import { cx } from "@/components/ui/cx";

const PRIORITY_LABEL = { alta: "Prioridad alta", media: "Prioridad media", baja: "Prioridad baja" } as const;

export function PlanEditor({
  lines,
  accountId,
  currency,
  budgetMinor,
}: {
  lines: PlanLine[];
  accountId: string;
  currency: CurrencyCode;
  budgetMinor: number;
}) {
  const [state, action] = useActionState<FormState, FormData>(applyPlanAction, {});
  const [values, setValues] = useState<Record<string, string>>(() =>
    Object.fromEntries(lines.map((l) => [l.key, l.proposedMinor ? toDecimalString(l.proposedMinor, currency) : ""])),
  );

  // Suma exacta en centavos de lo que escribiste; marca errores por línea.
  const { total, errors } = useMemo(() => {
    let total = 0;
    const errors: Record<string, string> = {};
    for (const l of lines) {
      const v = values[l.key]?.trim();
      if (!v) continue;
      try {
        const n = parseAmount(v, currency);
        if (n > l.missingMinor) errors[l.key] = `Máximo ${formatMoney(money(l.missingMinor, currency))} (lo que falta).`;
        total += n;
      } catch (e) {
        errors[l.key] = (e as Error).message;
      }
    }
    return { total, errors };
  }, [values, lines, currency]);

  const left = budgetMinor - total;
  const hasErrors = Object.keys(errors).length > 0 || left < 0;
  const payload = JSON.stringify(lines.map((l) => ({ itemId: l.itemId, dueOn: l.dueOn, amount: values[l.key] ?? "" })));

  return (
    <form action={action} className="flex flex-col gap-4" noValidate>
      {state.error ? <FormMessage tone="error">{state.error}</FormMessage> : null}
      <input type="hidden" name="accountId" value={accountId} />
      <input type="hidden" name="lines" value={payload} />
      <ul className="divide-y divide-line">
        {lines.map((l) => {
          const id = `plan-${l.key.replace(/[^a-z0-9]/gi, "")}`;
          return (
            <li key={l.key} className="py-3.5 first:pt-0" data-plan-line={l.name}>
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate font-medium">{l.name}</p>
                  <p className="text-[13px] text-muted">
                    {l.overdue ? <span className="font-semibold text-danger">Vencido · </span> : null}
                    <span className="first-letter:uppercase">{formatShort(l.dueOn)}</span> · {PRIORITY_LABEL[l.priority]}
                    {l.isEssential ? "" : " · flexible"}
                  </p>
                  <p className="text-[13px] text-muted">
                    Cuesta {formatMoney(money(l.amountMinor, currency))}
                    {l.reservedMinor ? ` · ya apartado ${formatMoney(money(l.reservedMinor, currency))}` : ""}
                    {l.checksUntilDue > 1 ? ` · ${l.checksUntilDue} cheques antes de que venza` : ""}
                  </p>
                </div>
                <div className="w-32 shrink-0">
                  <label htmlFor={id} className="sr-only">Apartar para {l.name}</label>
                  <Input
                    id={id}
                    inputMode="decimal"
                    placeholder="0.00"
                    value={values[l.key] ?? ""}
                    onChange={(e) => setValues((v) => ({ ...v, [l.key]: e.target.value }))}
                    aria-invalid={!!errors[l.key] || undefined}
                    className="h-11 text-right"
                  />
                </div>
              </div>
              {errors[l.key] ? <p className="mt-1 text-right text-sm text-danger" role="alert">{errors[l.key]}</p> : null}
              {l.proposedMinor < l.targetMinor ? (
                <p className="mt-1 text-right text-xs text-warning">
                  No alcanzó: este cheque debía apartar {formatMoney(money(l.targetMinor, currency))}.
                </p>
              ) : null}
            </li>
          );
        })}
      </ul>

      <dl className="grid grid-cols-2 gap-3 rounded-2xl bg-surface-2 p-4 text-sm">
        <div>
          <dt className="text-muted">Vas a apartar</dt>
          <dd className="mt-0.5 text-lg font-bold"><MoneyText amountMinor={total} currency={currency} /></dd>
        </div>
        <div>
          <dt className="text-muted">Te queda libre</dt>
          <dd className={cx("mt-0.5 text-lg font-bold", left < 0 ? "text-danger" : "text-accent-ink")}>
            <MoneyText amountMinor={left} currency={currency} />
          </dd>
        </div>
      </dl>
      {left < 0 ? <FormMessage tone="error">Estás apartando más de lo que vas a repartir.</FormMessage> : null}
      <SubmitButton pendingLabel="Apartando…" disabled={hasErrors || total === 0} className="self-start">
        Apartar este plan
      </SubmitButton>
      <p className="text-[13px] text-muted">
        Apartar no saca dinero de tu cuenta: lo separa para cada pago y deja de contar como disponible. Puedes cambiarlo
        después en Obligaciones.
      </p>
    </form>
  );
}
