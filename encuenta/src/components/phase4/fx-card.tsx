"use client";

import { useActionState } from "react";
import { addManualRateAction, setFxSourceAction } from "@/lib/actions/phase4";
import type { FormState } from "@/app/(app)/configuracion/actions";
import { Card, CardHeader } from "@/components/ui/card";
import { Field, FormMessage, Input } from "@/components/ui/field";
import { SubmitButton } from "@/components/ui/submit-button";
import { FX_SOURCE_LABEL, formatRate, type FxRate } from "@/lib/finance/fx";
import { formatShort } from "@/lib/dates";

function RateLine({ label, rate }: { label: string; rate: FxRate | null }) {
  return (
    <div className="flex items-start justify-between gap-3 py-2">
      <p className="text-sm text-muted">{label}</p>
      {rate ? (
        <p className="text-right text-sm">
          <span className="num font-semibold text-ink">1 USD = {formatRate(rate.ratePpm)} MXN</span>
          <span className="block text-xs text-muted">{FX_SOURCE_LABEL[rate.source]} · {formatShort(rate.date)}</span>
        </p>
      ) : (
        <p className="text-sm text-muted">Pendiente</p>
      )}
    </div>
  );
}

export function FxCard({
  autoRate,
  manualRate,
  source,
  hasToken,
  today,
}: {
  autoRate: FxRate | null;
  manualRate: FxRate | null;
  source: "auto" | "manual";
  hasToken: boolean;
  today: string;
}) {
  const [state, action] = useActionState<FormState, FormData>(addManualRateAction, {});
  return (
    <Card id="tipo-de-cambio">
      <CardHeader title="Tipo de cambio" eyebrow="Para sumar dólares y pesos" />
      <div className="divide-y divide-line">
        <RateLine label="Automático" rate={autoRate} />
        <RateLine label="El tuyo" rate={manualRate} />
      </div>
      <form action={setFxSourceAction} className="mt-3 flex flex-wrap items-center gap-2">
        <p className="mr-auto text-sm text-ink-2">
          Usando: <b>{source === "manual" ? "el tuyo" : "automático"}</b>
        </p>
        <input type="hidden" name="source" value={source === "manual" ? "auto" : "manual"} />
        {source === "manual" || manualRate ? (
          <SubmitButton size="sm" variant="secondary" pendingLabel="…">
            {source === "manual" ? "Usar automático" : "Usar el mío"}
          </SubmitButton>
        ) : null}
      </form>

      <form action={action} className="mt-4 flex flex-col gap-3 rounded-xl border border-line p-4" noValidate>
        {state.error ? <FormMessage tone="error">{state.error}</FormMessage> : null}
        {state.ok && state.message ? <FormMessage tone="success">{state.message}</FormMessage> : null}
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Pesos por 1 dólar" htmlFor="fx-rate" error={state.fields?.rate} hint="Ej.: el que te dio tu banco o casa de cambio.">
            <Input id="fx-rate" name="rate" inputMode="decimal" placeholder="17.25" autoComplete="off" />
          </Field>
          <Field label="Fecha" htmlFor="fx-date" error={state.fields?.rateOn}>
            <Input id="fx-date" name="rateOn" type="date" defaultValue={today} />
          </Field>
          <Field label="¿De dónde lo sacaste? (opcional)" htmlFor="fx-note" className="sm:col-span-2">
            <Input id="fx-note" name="note" maxLength={80} autoComplete="off" />
          </Field>
        </div>
        <SubmitButton size="sm" pendingLabel="Guardando…" className="self-start">Guardar mi tipo de cambio</SubmitButton>
      </form>
      <p className="mt-3 text-xs leading-relaxed text-muted">
        {hasToken
          ? "El automático viene del Banco de México (FIX); si no responde, del Banco Central Europeo."
          : "El automático viene del Banco Central Europeo. Es solo de referencia: no es el precio al que te cambian."}
      </p>
    </Card>
  );
}
