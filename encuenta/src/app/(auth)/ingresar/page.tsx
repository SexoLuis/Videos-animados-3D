import type { Metadata } from "next";
import { SignInForm } from "../auth-forms";
import { safeNextPath } from "@/lib/routes";

export const metadata: Metadata = { title: "Ingresar" };

export default async function Page({ searchParams }: PageProps<"/ingresar">) {
  const sp = await searchParams;
  const next = typeof sp.next === "string" ? safeNextPath(sp.next) : undefined;
  return <SignInForm next={next} linkError={sp.error === "enlace"} />;
}
