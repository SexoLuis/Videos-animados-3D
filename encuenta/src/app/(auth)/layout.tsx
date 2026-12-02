import Link from "next/link";
import { Logo, LogoMark } from "@/components/brand/logo";
import { isSupabaseConfigured } from "@/lib/env";
import { FormMessage } from "@/components/ui/field";

export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex min-h-dvh">
      <aside className="relative hidden w-[44%] max-w-[620px] flex-col justify-between overflow-hidden bg-graphite p-12 text-[#f4f7ef] lg:flex">
        <Link href="/" aria-label="EnCuenta">
          <span className="inline-flex items-center gap-3">
            <LogoMark size={36} />
            <span className="font-display text-xl font-bold tracking-[-0.02em]">EnCuenta</span>
          </span>
        </Link>
        <div className="relative z-10 max-w-md">
          <p className="font-display text-[40px] font-bold leading-[1.08] tracking-[-0.03em]">
            Cada peso <span className="text-lime">en su lugar.</span>
          </p>
          <p className="mt-4 text-[17px] leading-relaxed text-[#a4ada8]">
            Registra lo que recibes y lo que debes pagar. EnCuenta te dice cuánto tienes apartado y cuánto puedes
            gastar de verdad.
          </p>
          <AllocationIllustration />
        </div>
        <p className="text-sm text-[#7d8783]">Tus datos son privados y solo tú puedes verlos.</p>
      </aside>
      <main className="flex flex-1 flex-col px-[max(16px,env(safe-area-inset-left,0px))] py-8 sm:px-10">
        <div className="lg:hidden">
          <Link href="/" aria-label="EnCuenta">
            <Logo size={30} />
          </Link>
        </div>
        <div className="mx-auto flex w-full max-w-[400px] flex-1 flex-col justify-center py-10">
          {!isSupabaseConfigured() ? (
            <div className="mb-6">
              <FormMessage tone="info">
                <strong className="font-semibold">Modo configuración.</strong> Faltan las variables de Supabase
                (NEXT_PUBLIC_SUPABASE_URL y NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY). Las pantallas se ven, pero no se puede
                crear cuentas todavía.
              </FormMessage>
            </div>
          ) : null}
          {children}
        </div>
      </main>
    </div>
  );
}

/** Ilustración conceptual (sin cifras): un ingreso que se reparte en franjas. */
function AllocationIllustration() {
  const rows = [
    { label: "Renta", w: "78%", tone: "bg-[#e8f0dc]" },
    { label: "Comida", w: "52%", tone: "bg-[#e8f0dc]" },
    { label: "Envío familiar", w: "40%", tone: "bg-[#e8f0dc]" },
    { label: "Disponible", w: "64%", tone: "bg-lime" },
  ];
  return (
    <div className="mt-10 space-y-3" aria-hidden>
      {rows.map((r, i) => (
        <div key={r.label} className="flex items-center gap-4">
          <span className="w-28 text-sm text-[#a4ada8]">{r.label}</span>
          <span className="h-3 flex-1 rounded-full bg-[#30383a]">
            <span className={`bar-grow block h-3 rounded-full ${r.tone}`} style={{ width: r.w, animationDelay: `${i * 90}ms` }} />
          </span>
        </div>
      ))}
    </div>
  );
}
