import type { Metadata } from "next";
import { Worlds } from "@/components/Worlds";

export const metadata: Metadata = {
  title: "Hyrkart-VM 2026 i Vandel",
  description: "Resultaten dag för dag, semifinalen i kart 40 och alla rapporterna från Danmark.",
  alternates: {
    canonical: "/vm-2026",
    languages: { "sv-SE": "/vm-2026", en: "/en/vm-2026", "x-default": "/vm-2026" },
  },
};

export const revalidate = 3600;
export default function Page() {
  return <Worlds lang="sv" />;
}
