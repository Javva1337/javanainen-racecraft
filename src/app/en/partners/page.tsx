import type { Metadata } from "next";
import { Partners } from "@/components/Partners";

export const metadata: Metadata = {
  title: "2026 partners",
  description:
    "Primab and Labatus helped me race in Denmark. I’m taking 2027 off and won’t be seeking sponsors.",
  alternates: {
    canonical: "/en/partners",
    languages: { "sv-SE": "/partners", en: "/en/partners", "x-default": "/partners" },
  },
};

export default function Page() {
  return <Partners lang="en" />;
}
