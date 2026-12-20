import type { Metadata } from "next";
import { Career } from "@/components/Career";

export const metadata: Metadata = {
  title: "Karriär och resultat",
  description:
    "Mina tävlingsresultat från gokart i Dalarna till finalsegern i Italien 2016 och semifinalen i Vandel 2026.",
  alternates: {
    canonical: "/karriar",
    languages: { "sv-SE": "/karriar", en: "/en/career", "x-default": "/karriar" },
  },
};

export default function Page() {
  return <Career lang="sv" />;
}
