import type { Metadata } from "next";
import { Logo } from "@/components/brand/logo";
import { NewPasswordForm } from "../(auth)/auth-forms";
import { requireUser } from "@/lib/auth/session";

export const metadata: Metadata = { title: "Nueva contraseña" };

export default async function Page() {
  await requireUser(); // Solo con la sesión temporal del enlace de recuperación.
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-[400px] flex-col px-[max(16px,env(safe-area-inset-left,0px))] py-8">
      <Logo size={30} />
      <div className="flex flex-1 flex-col justify-center py-10">
        <NewPasswordForm />
      </div>
    </main>
  );
}
