import type { Metadata } from "next";
import ContactPage from "@/components/ContactPage";

export const metadata: Metadata = {
  title: "Contacto | Luis David Mora",
  description: "Conversemos sobre tu próximo proyecto. Encuentra a Luis David Mora en LinkedIn y GitHub.",
};

export default function Page() {
  return <ContactPage />;
}
