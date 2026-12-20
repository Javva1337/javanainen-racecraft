import { buildOgImage, OG_CONTENT_TYPE, OG_SIZE } from "@/lib/og";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Nations Cup 2026 · Rickard Javanainen";
export default async function Image() {
  return buildOgImage({
    lang: "sv",
    title: "Nations Cup 2026",
    subtitle: "Sveriges resultat i lagtävlingen, förarna, tiderna och banorna i Vandel.",
  });
}
