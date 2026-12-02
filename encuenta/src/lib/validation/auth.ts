import { z } from "zod";

const email = z.string().trim().toLowerCase().email("Escribe un correo válido.").max(254);

export const passwordSchema = z
  .string()
  .min(10, "Usa al menos 10 caracteres.")
  .max(72, "Máximo 72 caracteres.")
  .regex(/[A-Za-zÁÉÍÓÚÑáéíóúñ]/, "Incluye al menos una letra.")
  .regex(/\d/, "Incluye al menos un número.");

export const signInSchema = z.object({
  email,
  password: z.string().min(1, "Escribe tu contraseña.").max(72),
});

export const signUpSchema = z
  .object({
    fullName: z.string().trim().min(1, "¿Cómo te llamas?").max(120),
    email,
    password: passwordSchema,
    confirm: z.string(),
  })
  .refine((d) => d.password === d.confirm, { path: ["confirm"], message: "Las contraseñas no coinciden." });

export const resetRequestSchema = z.object({ email });

export const newPasswordSchema = z
  .object({ password: passwordSchema, confirm: z.string() })
  .refine((d) => d.password === d.confirm, { path: ["confirm"], message: "Las contraseñas no coinciden." });

export type FieldErrors = Partial<Record<string, string>>;

export function fieldErrors(error: z.ZodError): FieldErrors {
  const out: FieldErrors = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}
