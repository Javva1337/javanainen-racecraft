import type { Metadata } from "next";
import { About } from "@/components/About";

export const metadata: Metadata = {
  title: "Om mig",
  description:
    "Dalarna, Racinggymnasiet i Mjölby och hur jag förberedde mig för VM med bara några få körpass om året.",
  alternates: {
    canonical: "/om",
    languages: { "sv-SE": "/om", en: "/en/about", "x-default": "/om" },
  },
};

export default function Page() {
  return <About lang="sv" />;
}
