import type { Metadata } from "next";
import { Press } from "@/components/Press";

export const metadata: Metadata = {
  title: "Press photos, biographies and facts",
  description: "Three photographs for editorial use, results and biographies in English and Swedish.",
  alternates: {
    canonical: "/en/press",
    languages: { "sv-SE": "/press", en: "/en/press", "x-default": "/press" },
  },
};

export default function Page() {
  return <Press lang="en" />;
}
