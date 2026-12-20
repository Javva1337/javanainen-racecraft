import type { Metadata } from "next";
import { Contact } from "@/components/Contact";

export const metadata: Metadata = {
  title: "Kontakt",
  description: "Mejla Rickard Javanainen om en tävling, en intervju eller en bild ur arkivet.",
  alternates: {
    canonical: "/kontakt",
    languages: { "sv-SE": "/kontakt", en: "/en/contact", "x-default": "/kontakt" },
  },
};

export default async function Page({ searchParams }: { searchParams: Promise<{ topic?: string }> }) {
  const { topic } = await searchParams;
  return <Contact lang="sv" topic={topic} />;
}
