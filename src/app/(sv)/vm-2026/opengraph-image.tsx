import { buildOgImage, OG_CONTENT_TYPE, OG_SIZE } from "@/lib/og";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Hyrkart-VM 2026 i Vandel · Rickard Javanainen";
export default async function Image() {
  return buildOgImage({
    lang: "sv",
    title: "Hyrkart-VM 2026 i Vandel",
    subtitle: "Resultaten dag för dag, semifinalen i kart 40 och alla rapporterna från Danmark.",
  });
}
