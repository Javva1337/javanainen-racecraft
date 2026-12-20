import type { Metadata } from "next";
import { Partners } from "@/components/Partners";

export const metadata: Metadata = {
  title: "Partners 2026",
  description:
    "Primab och Labatus gjorde resan till hyrkart-VM i Vandel möjlig. Under viloåret 2027 söker jag inga sponsorer.",
  alternates: {
    canonical: "/partners",
    languages: { "sv-SE": "/partners", en: "/en/partners", "x-default": "/partners" },
  },
};

export default function Page() {
  return <Partners lang="sv" />;
}
