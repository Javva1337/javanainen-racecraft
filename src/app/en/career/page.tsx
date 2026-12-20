import type { Metadata } from "next";
import { Career } from "@/components/Career";

export const metadata: Metadata = {
  title: "Career and results",
  description:
    "My racing record from karting in Dalarna to winning the final in Italy in 2016 and racing in the semifinal at Vandel in 2026.",
  alternates: {
    canonical: "/en/career",
    languages: { "sv-SE": "/karriar", en: "/en/career", "x-default": "/karriar" },
  },
};

export default function Page() {
  return <Career lang="en" />;
}
