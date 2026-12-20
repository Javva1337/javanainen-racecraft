import type { Metadata } from "next";
import { Press } from "@/components/Press";

export const metadata: Metadata = {
  title: "Pressbilder, biografi och fakta",
  description:
    "Tre pressbilder för redaktionellt bruk, resultat och biografier på svenska och engelska.",
  alternates: {
    canonical: "/press",
    languages: { "sv-SE": "/press", en: "/en/press", "x-default": "/press" },
  },
};

export default function Page() {
  return <Press lang="sv" />;
}
