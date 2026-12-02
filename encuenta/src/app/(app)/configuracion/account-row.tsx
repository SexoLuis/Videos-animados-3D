"use client";

import { useActionState, useState } from "react";
import { Archive, Pencil, Wallet } from "lucide-react";
import { archiveAccountAction, updateBalanceAction, type FormState } from "./actions";
import { MoneyText } from "@/components/ui/money";
import { Input } from "@/components/ui/field";
import { SubmitButton } from "@/components/ui/submit-button";
import { Button } from "@/components/ui/button";
import { toDecimalString, type CurrencyCode } from "@/lib/money";

type Props = { id: string; name: string; kindLabel: string; currency: CurrencyCode; balanceMinor: number; reservedMinor?: number; scheduledOutMinor?: number; goalsMinor?: number };

export function AccountRow({ id, name, kindLabel, currency, balanceMinor, reservedMinor = 0, scheduledOutMinor = 0, goalsMinor = 0 }: Props) {
  const [editing, setEditing] = useState(false);
  const [confirmArchive, setConfirmArchive] = useState(false);
  const [state, action] = useActionState<FormState, FormData>(async (prev, fd) => {
    const result = await updateBalanceAction(prev, fd);
    if (result.ok) setEditing(false);
    return result;
  }, {});

  return (
    <li className="py-4 first:pt-0 last:pb-0">
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-surface-2 text-ink-2">
            <Wallet size={18} />
          </span>
          <div className="min-w-0">
            <p className="truncate font-medium">{name}</p>
            <p className="text-xs text-muted">
              {kindLabel} · {currency}
              {reservedMinor > 0 ? (
                <>
                  {" · apartado "}
                  <MoneyText amountMinor={reservedMinor} currency={currency} />
                </>
              ) : null}
              {scheduledOutMinor > 0 ? (
                <>
                  {" · programado "}
                  <MoneyText amountMinor={scheduledOutMinor} currency={currency} />
                </>
              ) : null}
              {goalsMinor > 0 ? (
                <>
                  {" · ahorros "}
                  <MoneyText amountMinor={goalsMinor} currency={currency} />
                </>
              ) : null}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <MoneyText amountMinor={balanceMinor} currency={currency} className="mr-2 font-semibold" />
          <button
            type="button"
            onClick={() => setEditing((e) => !e)}
            className="grid h-9 w-9 place-items-center rounded-lg text-muted hover:bg-surface-2 hover:text-ink"
            aria-label={`Ajustar saldo de ${name}`}
            aria-expanded={editing}
          >
            <Pencil size={16} />
          </button>
          <button
            type="button"
            onClick={() => setConfirmArchive(true)}
            className="grid h-9 w-9 place-items-center rounded-lg text-muted hover:bg-surface-2 hover:text-ink"
            aria-label={`Archivar ${name}`}
          >
            <Archive size={16} />
          </button>
        </div>
      </div>

      {editing ? (
        <form action={action} className="mt-3 flex flex-wrap items-start gap-2 rounded-xl bg-surface-2 p-3" noValidate>
          <input type="hidden" name="id" value={id} />
          <input type="hidden" name="currency" value={currency} />
          <div className="min-w-0 flex-1">
            <label htmlFor={`bal-${id}`} className="sr-only">Nuevo saldo</label>
            <Input id={`bal-${id}`} name="balance" inputMode="decimal" defaultValue={toDecimalString(balanceMinor, currency)} aria-invalid={!!state.fields?.balance || undefined} />
            {state.fields?.balance || state.error ? (
              <p className="mt-1 text-sm text-danger" role="alert">{state.fields?.balance ?? state.error}</p>
            ) : (
              <p className="mt-1 text-xs text-muted">Escribe lo que hay hoy en la cuenta (sin contar gastos programados a futuro). La diferencia se guarda como ajuste.</p>
            )}
          </div>
          <SubmitButton size="md">Guardar</SubmitButton>
        </form>
      ) : null}

      {confirmArchive ? (
        <form action={archiveAccountAction} className="mt-3 flex flex-wrap items-center gap-2 rounded-xl bg-warning-bg p-3 text-sm">
          <input type="hidden" name="id" value={id} />
          <p className="min-w-0 flex-1 text-ink">¿Archivar “{name}”? Su saldo dejará de contar en tu dinero total.</p>
          <Button type="button" variant="ghost" size="sm" onClick={() => setConfirmArchive(false)}>Cancelar</Button>
          <SubmitButton size="sm" variant="danger" pendingLabel="Archivando…">Archivar</SubmitButton>
        </form>
      ) : null}
    </li>
  );
}
