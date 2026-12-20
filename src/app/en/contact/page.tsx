import type { Metadata } from "next";
import { Contact } from "@/components/Contact";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Rickard Javanainen about a race, an interview or an archive photograph.",
  alternates: {
    canonical: "/en/contact",
    languages: { "sv-SE": "/kontakt", en: "/en/contact", "x-default": "/kontakt" },
  },
};

export default async function Page({ searchParams }: { searchParams: Promise<{ topic?: string }> }) {
  const { topic } = await searchParams;
  return <Contact lang="en" topic={topic} />;
}
