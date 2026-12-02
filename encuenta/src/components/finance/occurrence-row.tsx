"use client";

import { useActionState, useState } from "react";
import { ArrowDownLeft, ArrowUpRight } from "lucide-react";
import { reserveAction, releaseReservationAction, settleAction, skipOccurrenceAction } from "@/lib/actions/finance";
import type { FormState } from "@/app/(app)/configuracion/actions";
import type { Occurrence } from "@/lib/finance/occurrences";
import { MoneyText } from "@/components/ui/money";
import { Field, FormMessage, Input, Select } from "@/components/ui/field";
import { SubmitButton } from "@/components/ui/submit-button";
import { Button } from "@/components/ui/button";
import { formatShort, relativeDay } from "@/lib/dates";
import { formatMoney, money, toDecimalString } from "@/lib/money";
import { StateChip } from "./state-chip";
import type { AccountOption } from "./types";

type Mode = null | "apartar" | "registrar";

export function OccurrenceRow({
  occ,
  accounts,
  today,
  showName = true,
}: {
  occ: Occurrence;
  accounts: AccountOption[];
  today: string;
  showName?: boolean;
}) {
  const [mode, setMode] = useState<Mode>(null);
  const { item } = occ;
  const pago = item.direction === "pago";
  const options = accounts.filter((a) => a.currency === item.currency);
  const open = !occ.settlement && occ.state !== "omitido";
  const id = `${item.id.slice(0, 8)}-${occ.dueOn}`;
  const pct = pago && item.amountMinor > 0 ? Math.min(100, Math.round((occ.reservedMinor / item.amountMinor) * 100)) : 0;

  return (
    <li className="py-3.5 first:pt-0 last:pb-0" data-occurrence={id}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3">
          <span
            className={
              "mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl " +
              (pago ? "bg-surface-2 text-ink-2" : "bg-lime-soft text-graphite")
            }
            aria-hidden
          >
            {pago ? <ArrowUpRight size={17} /> : <ArrowDownLeft size={17} />}
          </span>
          <div className="min-w-0">
            {showName ? <p className="truncate font-medium">{item.name}</p> : null}
            <p className="text-[13px] text-muted">
              <span className="first-letter:uppercase">{formatShort(occ.dueOn)}</span> · {relativeDay(occ.dueOn, today)}
            </p>
          </div>
        </div>
        <div className="flex flex-col items-end gap-1">
          <MoneyText amountMinor={occ.settlement?.amountMinor ?? item.amountMinor} currency={item.currency} className="font-semibold" />
          <StateChip state={occ.state} />
        </div>
      </div>

      {pago && open && occ.reservedMinor > 0 ? (
        <div className="mt-2.5 pl-12">
          <div className="h-1.5 overflow-hidden rounded-full bg-surface-2" aria-hidden>
            <div className="h-full rounded-full bg-accent" style={{ width: `${pct}%` }} />
          </div>
          <p className="mt-1 text-xs text-muted">
            Apartado {formatMoney(money(occ.reservedMinor, item.currency))}
            {occ.missingMinor > 0 ? ` · faltan ${formatMoney(money(occ.missingMinor, item.currency))}` : ""}
          </p>
        </div>
      ) : null}

      {open ? (
        <div className="mt-2.5 flex flex-wrap gap-2 pl-12">
          {pago ? (
            <Button type="button" size="sm" variant={mode === "apartar" ? "primary" : "secondary"} onClick={() => setMode(mode === "apartar" ? null : "apartar")} aria-expanded={mode === "apartar"}>
              {occ.reservedMinor > 0 ? "Cambiar apartado" : "Apartar"}
            </Button>
          ) : null}
          <Button type="button" size="sm" variant={mode === "registrar" ? "primary" : "secondary"} onClick={() => setMode(mode === "registrar" ? null : "registrar")} aria-expanded={mode === "registrar"}>
            {pago ? "Ya lo pagué" : "Ya llegó"}
          </Button>
          <form action={skipOccurrenceAction}>
            <input type="hidden" name="itemId" value={item.id} />
            <input type="hidden" name="dueOn" value={occ.dueOn} />
            <Button type="submit" size="sm" variant="ghost">Omitir esta vez</Button>
          </form>
        </div>
      ) : occ.state === "omitido" ? (
        <form action={skipOccurrenceAction} className="mt-2 pl-12">
          <input type="hidden" name="itemId" value={item.id} />
          <input type="hidden" name="dueOn" value={occ.dueOn} />
          <input type="hidden" name="undo" value="true" />
          <button type="submit" className="text-sm font-semibold text-accent-ink hover:underline">Deshacer omisión</button>
        </form>
      ) : null}

      {mode === "apartar" ? (
        <ReserveForm occ={occ} options={options} onDone={() => setMode(null)} id={id} />
      ) : mode === "registrar" ? (
        <SettleForm occ={occ} options={options} today={today} onDone={() => setMode(null)} id={id} />
      ) : null}
    </li>
  );
}

function ReserveForm({ occ, options, onDone, id }: { occ: Occurrence; options: AccountOption[]; onDone: () => void; id: string }) {
  const { item } = occ;
  const [state, action] = useActionState<FormState, FormData>(async (prev, fd) => {
    const r = await reserveAction(prev, fd);
    if (r.ok) onDone();
    return r;
  }, {});
  const defaultAccount = occ.reservation?.accountId ?? item.accountId ?? options[0]?.id ?? "";
  const [accountId, setAccountId] = useState(defaultAccount);
  const acc = options.find((a) => a.id === accountId);
  // Lo libre en la cuenta elegida, sumando lo que este mismo pago ya tiene apartado ahí.
  const free = acc ? acc.freeMinor + (occ.reservation?.accountId === acc.id ? occ.reservedMinor : 0) : 0;
  const suggested = Math.max(0, Math.min(item.amountMinor, free));

  if (!options.length) {
    return <p className="mt-3 rounded-xl bg-surface-2 p-3 pl-12 text-sm text-muted">No tienes cuentas en {item.currency} para apartar este pago.</p>;
  }

  return (
    <form action={action} className="mt-3 flex flex-col gap-3 rounded-xl bg-surface-2 p-3.5 sm:ml-12" noValidate>
      {state.error ? <FormMessage tone="error">{state.error}</FormMessage> : null}
      <input type="hidden" name="itemId" value={item.id} />
      <input type="hidden" name="dueOn" value={occ.dueOn} />
      <p className="text-[13px] leading-relaxed text-muted">
        Apartar no saca el dinero de tu cuenta: lo separa para este pago y deja de contar como disponible.
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="De la cuenta" htmlFor={`r-acc-${id}`} hint={acc ? `Libre: ${formatMoney(money(free, item.currency))}` : undefined}>
          <Select id={`r-acc-${id}`} name="accountId" value={accountId} onChange={(e) => setAccountId(e.target.value)}>
            {options.map((a) => (
              <option key={a.id} value={a.id}>{a.name}</option>
            ))}
          </Select>
        </Field>
        <Field label={`Cantidad a apartar (${item.currency})`} htmlFor={`r-amt-${id}`} error={state.fields?.amount}>
          <Input
            id={`r-amt-${id}`}
            name="amount"
            inputMode="decimal"
            key={accountId}
            defaultValue={toDecimalString(occ.reservedMinor > 0 ? Math.max(occ.reservedMinor, suggested) : suggested, item.currency)}
            autoComplete="off"
          />
        </Field>
      </div>
      <div className="flex flex-wrap gap-2">
        <SubmitButton size="sm" pendingLabel="Apartando…">Apartar</SubmitButton>
        {occ.reservedMinor > 0 ? (
          <Button type="submit" size="sm" variant="ghost" formAction={releaseReservationAction} formNoValidate>
            Quitar lo apartado
          </Button>
        ) : null}
      </div>
    </form>
  );
}

function SettleForm({
  occ,
  options,
  today,
  onDone,
  id,
}: {
  occ: Occurrence;
  options: AccountOption[];
  today: string;
  onDone: () => void;
  id: string;
}) {
  const { item } = occ;
  const pago = item.direction === "pago";
  const [state, action] = useActionState<FormState, FormData>(async (prev, fd) => {
    const r = await settleAction(prev, fd);
    if (r.ok) onDone();
    return r;
  }, {});
  const defaultAccount = occ.reservation?.accountId ?? item.accountId ?? options[0]?.id ?? "";

  if (!options.length) {
    return <p className="mt-3 rounded-xl bg-surface-2 p-3 text-sm text-muted sm:ml-12">No tienes cuentas en {item.currency}. Agrega una en Configuración.</p>;
  }

  return (
    <form action={action} className="mt-3 flex flex-col gap-3 rounded-xl bg-surface-2 p-3.5 sm:ml-12" noValidate>
      {state.error ? <FormMessage tone="error">{state.error}</FormMessage> : null}
      <input type="hidden" name="itemId" value={item.id} />
      <input type="hidden" name="dueOn" value={occ.dueOn} />
      <p className="text-[13px] leading-relaxed text-muted">
        {pago
          ? "Se registra como gasto y baja el saldo de la cuenta. Si tenías dinero apartado, deja de contarse aparte (no se descuenta dos veces)."
          : "Se registra como ingreso y sube el saldo de la cuenta. Escribe lo que realmente llegó."}
      </p>
      <div className="grid gap-3 sm:grid-cols-3">
        <Field label={pago ? "Pagaste desde" : "Entró a"} htmlFor={`s-acc-${id}`} error={state.fields?.accountId}>
          <Select id={`s-acc-${id}`} name="accountId" defaultValue={defaultAccount}>
            {options.map((a) => (
              <option key={a.id} value={a.id}>{a.name}</option>
            ))}
          </Select>
        </Field>
        <Field label={`Cantidad (${item.currency})`} htmlFor={`s-amt-${id}`} error={state.fields?.amount}>
          <Input id={`s-amt-${id}`} name="amount" inputMode="decimal" defaultValue={toDecimalString(item.amountMinor, item.currency)} autoComplete="off" />
        </Field>
        <Field label="Fecha" htmlFor={`s-date-${id}`} error={state.fields?.occurredOn}>
          <Input id={`s-date-${id}`} name="occurredOn" type="date" defaultValue={today} />
        </Field>
      </div>
      <SubmitButton size="sm" className="self-start" pendingLabel="Guardando…">
        {pago ? "Registrar pago" : "Registrar ingreso"}
      </SubmitButton>
    </form>
  );
}
