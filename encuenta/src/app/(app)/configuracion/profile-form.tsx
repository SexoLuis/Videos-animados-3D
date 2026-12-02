"use client";

import { useActionState } from "react";
import { updateProfileAction, type FormState } from "./actions";
import { Field, FormMessage, Input, Select } from "@/components/ui/field";
import { SubmitButton } from "@/components/ui/submit-button";
import { CURRENCIES, CURRENCY_CODES } from "@/lib/money";
import { COMMON_TIMEZONES, COUNTRIES } from "@/lib/validation/settings";
import type { ProfileRow } from "@/lib/database.types";

export function ProfileForm({ profile, email }: { profile: ProfileRow; email: string }) {
  const [state, action] = useActionState<FormState, FormData>(updateProfileAction, {});
  const tzKnown = COMMON_TIMEZONES.some((t) => t.id === profile.timezone);

  return (
    <form action={action} className="flex flex-col gap-5" noValidate>
      {state.error ? <FormMessage tone="error">{state.error}</FormMessage> : null}
      {state.ok && state.message ? <FormMessage tone="success">{state.message}</FormMessage> : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Nombre" htmlFor="fullName" error={state.fields?.fullName}>
          <Input id="fullName" name="fullName" defaultValue={profile.full_name ?? ""} maxLength={120} autoComplete="name" />
        </Field>
        <Field label="Correo" htmlFor="email" hint="Para cambiarlo, escríbenos (próximamente desde aquí).">
          <Input id="email" value={email} readOnly disabled className="opacity-70" />
        </Field>
        <Field label="País de residencia" htmlFor="countryCode" error={state.fields?.countryCode}>
          <Select id="countryCode" name="countryCode" defaultValue={profile.country_code ?? "US"}>
            {COUNTRIES.map((c) => (
              <option key={c.code} value={c.code}>{c.name}</option>
            ))}
          </Select>
        </Field>
        <Field label="Zona horaria" htmlFor="timezone" error={state.fields?.timezone} hint="Define cuándo vence cada pago en tu calendario.">
          <Select id="timezone" name="timezone" defaultValue={profile.timezone}>
            {!tzKnown ? <option value={profile.timezone}>{profile.timezone}</option> : null}
            {COMMON_TIMEZONES.map((t) => (
              <option key={t.id} value={t.id}>{t.label}</option>
            ))}
          </Select>
        </Field>
      </div>

      <fieldset className="grid gap-4 border-t border-line pt-5 sm:grid-cols-2">
        <legend className="mb-3 font-display text-[15px] font-bold">Preferencias financieras</legend>
        <Field label="Moneda principal" htmlFor="primaryCurrency" hint="Se muestra primero en tu panel.">
          <Select id="primaryCurrency" name="primaryCurrency" defaultValue={profile.primary_currency}>
            {CURRENCY_CODES.map((c) => (
              <option key={c} value={c}>{c} · {CURRENCIES[c].nameEs}</option>
            ))}
          </Select>
        </Field>
        <Field label="Cómo prefieres apartar dinero" htmlFor="planningMode" hint="El planificador lo usará como sugerencia inicial.">
          <Select id="planningMode" name="planningMode" defaultValue={profile.planning_mode}>
            <option value="mixto">Combinar según cada pago</option>
            <option value="progresivo">Apartar poco a poco en cada cheque</option>
            <option value="completo">Cubrir pagos completos cuando alcance</option>
          </Select>
        </Field>
        <Field label="Mostrar pagos próximos de los siguientes" htmlFor="upcomingWindowDays">
          <Select id="upcomingWindowDays" name="upcomingWindowDays" defaultValue={String(profile.upcoming_window_days)}>
            {[7, 14, 21, 30, 45].map((d) => (
              <option key={d} value={d}>{d} días</option>
            ))}
          </Select>
        </Field>
        <Field label="Apariencia" htmlFor="theme">
          <Select id="theme" name="theme" defaultValue={profile.theme}>
            <option value="system">Automática (según el dispositivo)</option>
            <option value="light">Clara</option>
            <option value="dark">Oscura</option>
          </Select>
        </Field>
      </fieldset>

      <SubmitButton className="self-start">Guardar cambios</SubmitButton>
    </form>
  );
}
