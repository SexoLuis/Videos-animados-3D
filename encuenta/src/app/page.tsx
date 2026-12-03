import Link from "next/link";
import { CalendarDays, ListChecks, Split } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { ButtonLink } from "@/components/ui/button";

export default async function Landing({ searchParams }: PageProps<"/">) {
  const sp = await searchParams;
  return (
    <div className="min-h-dvh">
      {sp.cuenta === "eliminada" ? (
        <p role="status" className="bg-lime-soft px-4 py-3 text-center text-sm text-graphite">
          Tu cuenta y todos tus datos fueron eliminados.
        </p>
      ) : null}
      <header className="mx-auto flex max-w-6xl items-center justify-between px-[max(16px,env(safe-area-inset-left,0px))] py-5 sm:px-8">
        <Logo size={30} />
        <nav className="flex items-center gap-2">
          <Link href="/ingresar" className="rounded-full px-4 py-2 text-sm font-semibold text-ink-2 hover:bg-surface-2">
            Ingresar
          </Link>
          <ButtonLink href="/registro" size="sm">Crear cuenta</ButtonLink>
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-[max(16px,env(safe-area-inset-left,0px))] pb-20 sm:px-8">
        <section className="grid items-center gap-12 py-10 lg:grid-cols-[1.05fr_1fr] lg:py-20">
          <div className="rise">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-lime-soft px-3 py-1 text-[13px] font-semibold text-graphite">
              <span className="h-2 w-2 rounded-full bg-[#5a9a00]" /> Organización financiera personal
            </p>
            <h1 className="font-display text-[42px] font-extrabold leading-[1.02] tracking-[-0.035em] text-ink sm:text-[60px]">
              Sabe cuánto dinero tienes <span className="relative isolate whitespace-nowrap">disponible<span className="absolute inset-x-0 bottom-1 -z-10 h-3 rounded bg-accent sm:h-4" /></span> de verdad.
            </h1>
            <p className="mt-5 max-w-[34rem] text-lg leading-relaxed text-muted">
              Registra tus cheques y tus pagos. EnCuenta aparta lo que necesitas para renta, comida, envíos y deudas, y te
              muestra lo que queda libre para gastar o ahorrar.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/registro" size="lg">Empezar gratis</ButtonLink>
              <ButtonLink href="/ingresar" size="lg" variant="secondary">Ya tengo cuenta</ButtonLink>
            </div>
          </div>

          <ConceptCard />
        </section>

        <section className="grid gap-4 sm:grid-cols-3" aria-label="Cómo funciona">
          {[
            { icon: ListChecks, title: "Tus obligaciones, claras", text: "Renta, servicios, envíos familiares y deudas, con su fecha y prioridad." },
            { icon: Split, title: "Reparte cada cheque", text: "Propone cuánto apartar de cada ingreso. Tú decides antes de confirmar." },
            { icon: CalendarDays, title: "Sin sorpresas", text: "Un calendario con lo que vence y si ya tienes el dinero apartado." },
          ].map(({ icon: Icon, title, text }) => (
            <article key={title} className="rounded-[var(--radius-card)] border border-line bg-surface p-6">
              <span className="mb-4 grid h-11 w-11 place-items-center rounded-2xl bg-graphite text-lime">
                <Icon size={20} strokeWidth={2} />
              </span>
              <h2 className="font-display text-lg font-bold tracking-[-0.01em]">{title}</h2>
              <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{text}</p>
            </article>
          ))}
        </section>
      </main>
      <footer className="border-t border-line py-8 text-center text-sm text-muted">
        EnCuenta · USD y MXN · Tus datos son privados
        <span className="mt-2 block">
          <Link href="/privacidad" className="hover:underline">Privacidad</Link> · <Link href="/terminos" className="hover:underline">Términos</Link>
        </span>
      </footer>
    </div>
  );
}

/** Tarjeta conceptual de la marca. Sin cifras: no mostramos datos inventados. */
function ConceptCard() {
  return (
    <div className="rise relative mx-auto w-full max-w-[440px] rounded-[2rem] bg-graphite p-7 text-[#f4f7ef] shadow-card" style={{ animationDelay: "120ms" }}>
      <p className="text-sm text-[#a4ada8]">Así se ve tu dinero en EnCuenta</p>
      <div className="mt-6 space-y-5">
        {[
          { k: "Dinero total", d: "Lo que hay en tus cuentas", w: "100%", c: "bg-[#e8f0dc]" },
          { k: "Comprometido", d: "Apartado para pagos y metas", w: "58%", c: "bg-[#56625f]" },
          { k: "Disponible", d: "Lo que puedes gastar", w: "42%", c: "bg-lime" },
        ].map((r, i) => (
          <div key={r.k}>
            <div className="mb-2 flex items-baseline justify-between gap-3">
              <span className="font-display text-[17px] font-bold">{r.k}</span>
              <span className="text-xs text-[#a4ada8]">{r.d}</span>
            </div>
            <div className="h-3 rounded-full bg-[#30383a]">
              <div className={`bar-grow h-3 rounded-full ${r.c}`} style={{ width: r.w, animationDelay: `${200 + i * 120}ms` }} />
            </div>
          </div>
        ))}
      </div>
      <p className="mt-7 rounded-2xl bg-[#30383a] p-4 text-sm leading-relaxed text-[#c9d0c8]">
        Una reserva <strong className="text-white">no</strong> es un gasto: el dinero sigue en tu cuenta, pero ya tiene
        destino.
      </p>
    </div>
  );
}
