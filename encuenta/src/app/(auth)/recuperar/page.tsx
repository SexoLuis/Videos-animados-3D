import type { Metadata } from "next";
import { ResetRequestForm } from "../auth-forms";

export const metadata: Metadata = { title: "Recuperar contraseña" };

export default function Page() {
  return <ResetRequestForm />;
}
