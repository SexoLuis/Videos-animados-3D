import type { Metadata } from "next";
import { SignUpForm } from "../auth-forms";

export const metadata: Metadata = { title: "Crear cuenta" };

export default function Page() {
  return <SignUpForm />;
}
