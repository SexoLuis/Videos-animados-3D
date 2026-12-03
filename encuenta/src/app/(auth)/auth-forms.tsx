"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import {
  requestResetAction,
  signInAction,
  signUpAction,
  updatePasswordAction,
  type AuthState,
} from "./actions";
import { Field, FormMessage, Input } from "@/components/ui/field";
import { SubmitButton } from "@/components/ui/submit-button";

const initial: AuthState = {};

function PasswordInput({ id, autoComplete, invalid }: { id: string; autoComplete: string; invalid?: boolean }) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <Input
        id={id}
        name={id}
        type={show ? "text" : "password"}
        autoComplete={autoComplete}
        required
        maxLength={72}
        aria-invalid={invalid || undefined}
        aria-describedby={invalid ? `${id}-error` : undefined}
        className="pr-12"
      />
      <button
        type="button"
        onClick={() => setShow((s) => !s)}
        className="absolute right-1.5 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-lg text-muted hover:text-ink"
        aria-label={show ? "Ocultar contraseña" : "Mostrar contraseña"}
      >
        {show ? <EyeOff size={18} /> : <Eye size={18} />}
      </button>
    </div>
  );
}

function Heading({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="mb-7">
      <h1 className="font-display text-[28px] font-bold tracking-[-0.025em] text-ink">{title}</h1>
      <p className="mt-1.5 text-[15px] text-muted">{subtitle}</p>
    </div>
  );
}

export function SignInForm({ next, linkError }: { next?: string; linkError?: boolean }) {
  const [state, action] = useActionState(signInAction, initial);
  return (
    <>
      <Heading title="Hola de nuevo" subtitle="Ingresa para ver cómo va tu dinero." />
      <form action={action} className="flex flex-col gap-4" noValidate>
        {linkError ? <FormMessage tone="error">El enlace no es válido o ya expiró. Solicita uno nuevo.</FormMessage> : null}
        {state.error ? <FormMessage tone="error">{state.error}</FormMessage> : null}
        <input type="hidden" name="next" value={next ?? ""} />
        <Field label="Correo electrónico" htmlFor="email" error={state.fields?.email}>
          <Input id="email" name="email" type="email" inputMode="email" autoComplete="email" required defaultValue={state.values?.email} aria-invalid={!!state.fields?.email || undefined} />
        </Field>
        <Field label="Contraseña" htmlFor="password" error={state.fields?.password}>
          <PasswordInput id="password" autoComplete="current-password" invalid={!!state.fields?.password} />
        </Field>
        <Link href="/recuperar" className="-mt-1 self-end text-sm font-medium text-accent-ink hover:underline">
          ¿Olvidaste tu contraseña?
        </Link>
        <SubmitButton pendingLabel="Ingresando…" size="lg" className="mt-1 w-full">Ingresar</SubmitButton>
      </form>
      <p className="mt-6 text-center text-sm text-muted">
        ¿Aún no tienes cuenta?{" "}
        <Link href="/registro" className="font-semibold text-ink hover:underline">Crear cuenta</Link>
      </p>
    </>
  );
}

export function SignUpForm() {
  const [state, action] = useActionState(signUpAction, initial);
  if (state.success) {
    return (
      <>
        <Heading title="Revisa tu correo" subtitle="Ya casi está lista tu cuenta." />
        <FormMessage tone="success">{state.success}</FormMessage>
        <p className="mt-6 text-sm text-muted">
          ¿Ya la activaste? <Link href="/ingresar" className="font-semibold text-ink hover:underline">Ingresar</Link>
        </p>
      </>
    );
  }
  return (
    <>
      <Heading title="Crea tu cuenta" subtitle="Organiza tus ingresos, pagos y ahorros en un solo lugar." />
      <form action={action} className="flex flex-col gap-4" noValidate>
        {state.error ? <FormMessage tone="error">{state.error}</FormMessage> : null}
        <Field label="Nombre" htmlFor="fullName" error={state.fields?.fullName}>
          <Input id="fullName" name="fullName" autoComplete="name" required maxLength={120} defaultValue={state.values?.fullName} aria-invalid={!!state.fields?.fullName || undefined} />
        </Field>
        <Field label="Correo electrónico" htmlFor="email" error={state.fields?.email}>
          <Input id="email" name="email" type="email" inputMode="email" autoComplete="email" required defaultValue={state.values?.email} aria-invalid={!!state.fields?.email || undefined} />
        </Field>
        <Field label="Contraseña" htmlFor="password" error={state.fields?.password} hint="Mínimo 10 caracteres, con letras y números.">
          <PasswordInput id="password" autoComplete="new-password" invalid={!!state.fields?.password} />
        </Field>
        <Field label="Confirmar contraseña" htmlFor="confirm" error={state.fields?.confirm}>
          <PasswordInput id="confirm" autoComplete="new-password" invalid={!!state.fields?.confirm} />
        </Field>
        <SubmitButton pendingLabel="Creando cuenta…" size="lg" className="mt-2 w-full">Crear cuenta</SubmitButton>
        <p className="text-center text-xs text-muted">
          Al crear tu cuenta aceptas los <Link href="/terminos" className="underline">términos</Link> y el{" "}
          <Link href="/privacidad" className="underline">aviso de privacidad</Link>.
        </p>
      </form>
      <p className="mt-6 text-center text-sm text-muted">
        ¿Ya tienes cuenta? <Link href="/ingresar" className="font-semibold text-ink hover:underline">Ingresar</Link>
      </p>
    </>
  );
}

export function ResetRequestForm() {
  const [state, action] = useActionState(requestResetAction, initial);
  return (
    <>
      <Heading title="Recupera tu acceso" subtitle="Te enviaremos un enlace para crear una contraseña nueva." />
      <form action={action} className="flex flex-col gap-4" noValidate>
        {state.error ? <FormMessage tone="error">{state.error}</FormMessage> : null}
        {state.success ? <FormMessage tone="success">{state.success}</FormMessage> : null}
        <Field label="Correo electrónico" htmlFor="email" error={state.fields?.email}>
          <Input id="email" name="email" type="email" inputMode="email" autoComplete="email" required defaultValue={state.values?.email} />
        </Field>
        <SubmitButton pendingLabel="Enviando…" size="lg" className="w-full">Enviar enlace</SubmitButton>
      </form>
      <p className="mt-6 text-center text-sm text-muted">
        <Link href="/ingresar" className="font-semibold text-ink hover:underline">Volver a ingresar</Link>
      </p>
    </>
  );
}

export function NewPasswordForm() {
  const [state, action] = useActionState(updatePasswordAction, initial);
  return (
    <>
      <Heading title="Nueva contraseña" subtitle="Elige una contraseña que no uses en otros sitios." />
      <form action={action} className="flex flex-col gap-4" noValidate>
        {state.error ? <FormMessage tone="error">{state.error}</FormMessage> : null}
        <Field label="Contraseña nueva" htmlFor="password" error={state.fields?.password} hint="Mínimo 10 caracteres, con letras y números.">
          <PasswordInput id="password" autoComplete="new-password" invalid={!!state.fields?.password} />
        </Field>
        <Field label="Confirmar contraseña" htmlFor="confirm" error={state.fields?.confirm}>
          <PasswordInput id="confirm" autoComplete="new-password" invalid={!!state.fields?.confirm} />
        </Field>
        <SubmitButton pendingLabel="Guardando…" size="lg" className="w-full">Guardar contraseña</SubmitButton>
      </form>
    </>
  );
}
