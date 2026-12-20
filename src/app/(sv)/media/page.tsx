import type { Metadata } from "next";
import { Gallery } from "@/components/Gallery";

export const metadata: Metadata = {
  title: "Bilder från banan",
  description: "Ett fotoarkiv från Italien, Spanien, Polen och Sverige.",
  alternates: {
    canonical: "/media",
    languages: { "sv-SE": "/media", en: "/en/media", "x-default": "/media" },
  },
};

export default function Page() {
  return <Gallery lang="sv" />;
}
