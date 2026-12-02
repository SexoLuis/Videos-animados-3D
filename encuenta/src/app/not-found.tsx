import { ButtonLink } from "@/components/ui/button";
import { LogoMark } from "@/components/brand/logo";

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-items-center px-4 text-center">
      <div>
        <LogoMark size={48} className="mx-auto mb-6" />
        <h1 className="font-display text-2xl font-bold">Esta página no existe</h1>
        <p className="mt-2 text-muted">Revisa la dirección o vuelve al inicio.</p>
        <ButtonLink href="/inicio" className="mt-6">Ir a Inicio</ButtonLink>
      </div>
    </main>
  );
}
