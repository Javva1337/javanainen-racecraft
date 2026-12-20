import type { Metadata } from "next";
import { Nations } from "@/components/Nations";

export const metadata: Metadata = {
  title: "Nations Cup 2026",
  description: "Team Sweden’s result, drivers, timetable and the two Vandel track layouts.",
  alternates: {
    canonical: "/en/vm-2026/nations-cup",
    languages: {
      "sv-SE": "/vm-2026/nations-cup",
      en: "/en/vm-2026/nations-cup",
      "x-default": "/vm-2026/nations-cup",
    },
  },
};

export default async function Page({ searchParams }: { searchParams: Promise<{ bana?: string }> }) {
  const { bana } = await searchParams;
  return <Nations lang="en" bana={bana} />;
}
