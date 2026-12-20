import { buildOgImage, OG_CONTENT_TYPE, OG_SIZE } from "@/lib/og";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Kart World Championship 2026 in Vandel · Rickard Javanainen";
export default async function Image() {
  return buildOgImage({
    lang: "en",
    title: "Kart World Championship 2026 in Vandel",
    subtitle: "Daily standings, my semifinal in kart 40 and all the race reports from Denmark.",
  });
}
