import type { Metadata } from "next";
import { About } from "@/components/About";

export const metadata: Metadata = {
  title: "About me",
  description:
    "Growing up in Dalarna, racing school in Mjölby and preparing for the Worlds on just a few drives a year.",
  alternates: {
    canonical: "/en/about",
    languages: { "sv-SE": "/om", en: "/en/about", "x-default": "/om" },
  },
};

export default function Page() {
  return <About lang="en" />;
}
