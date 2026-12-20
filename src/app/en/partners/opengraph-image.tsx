import { buildOgImage, OG_CONTENT_TYPE, OG_SIZE } from "@/lib/og";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "2026 partners · Rickard Javanainen";
export default async function Image() {
  return buildOgImage({
    lang: "en",
    title: "2026 partners",
    subtitle:
      "Primab and Labatus helped me race in Denmark. I’m taking 2027 off and won’t be seeking sponsors.",
  });
}
