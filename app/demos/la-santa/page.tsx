import type { Metadata } from "next";
import { LaSantaDemo } from "./LaSantaDemo";

export const metadata: Metadata = {
  title: "La Santa Café e Bistrô | Demonstração",
  description: "Demonstração visual de uma nova experiência digital para a La Santa.",
};

export default function LaSantaPage() {
  return <LaSantaDemo />;
}
