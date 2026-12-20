import type { Metadata } from "next";
import { Gallery } from "@/components/Gallery";

export const metadata: Metadata = {
  title: "Photo gallery",
  description: "Photos from Italy, Spain, Poland and Sweden.",
  alternates: {
    canonical: "/en/media",
    languages: { "sv-SE": "/media", en: "/en/media", "x-default": "/media" },
  },
};

export default function Page() {
  return <Gallery lang="en" />;
}
