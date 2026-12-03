import Link from "next/link";
import type { ReactNode } from "react";
import { Logo } from "@/components/brand/logo";

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <div className="min-h-dvh">
      <header className="mx-auto flex max-w-3xl items-center justify-between px-4 py-5 sm:px-8">
        <Link href="/" aria-label="Inicio"><Logo size={28} /></Link>
      </header>
      <main className="mx-auto max-w-3xl px-4 pb-20 sm:px-8">
        <h1 className="font-display text-[34px] font-extrabold tracking-[-0.03em] text-ink">{title}</h1>
        <p className="mt-1 text-sm text-muted">Última actualización: {updated}</p>
        <p className="mt-4 rounded-xl bg-warning-bg px-4 py-3 text-sm text-ink">
          Versión preliminar. Este texto describe cómo funciona EnCuenta hoy y debe revisarlo un abogado antes del lanzamiento público.
        </p>
        <div className="legal mt-8 flex flex-col gap-6 text-[15.5px] leading-relaxed text-ink-2 [&_h2]:font-display [&_h2]:text-lg [&_h2]:font-bold [&_h2]:text-ink [&_li]:ml-5 [&_li]:list-disc [&_ul]:flex [&_ul]:flex-col [&_ul]:gap-1.5">
          {children}
        </div>
      </main>
      <footer className="border-t border-line py-8 text-center text-sm text-muted">
        <Link href="/privacidad" className="hover:underline">Privacidad</Link> · <Link href="/terminos" className="hover:underline">Términos</Link>
      </footer>
    </div>
  );
}
