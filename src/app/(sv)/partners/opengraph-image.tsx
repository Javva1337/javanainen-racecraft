import { buildOgImage, OG_CONTENT_TYPE, OG_SIZE } from "@/lib/og";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Partners 2026 · Rickard Javanainen";
export default async function Image() {
  return buildOgImage({
    lang: "sv",
    title: "Partners 2026",
    subtitle:
      "Primab och Labatus gjorde resan till hyrkart-VM i Vandel möjlig. Under viloåret 2027 söker jag inga sponsorer.",
  });
}
