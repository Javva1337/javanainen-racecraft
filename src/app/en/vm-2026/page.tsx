import type { Metadata } from "next";
import { Worlds } from "@/components/Worlds";

export const metadata: Metadata = {
  title: "Kart World Championship 2026 in Vandel",
  description: "Daily standings, my semifinal in kart 40 and all the race reports from Denmark.",
  alternates: {
    canonical: "/en/vm-2026",
    languages: { "sv-SE": "/vm-2026", en: "/en/vm-2026", "x-default": "/vm-2026" },
  },
};

export const revalidate = 3600;
export default function Page() {
  return <Worlds lang="en" />;
}
