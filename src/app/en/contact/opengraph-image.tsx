import { buildOgImage, OG_CONTENT_TYPE, OG_SIZE } from "@/lib/og";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Contact · Rickard Javanainen";
export default async function Image() {
  return buildOgImage({
    lang: "en",
    title: "Contact",
    subtitle:
      "Get in touch with Rickard Javanainen about a race, an interview or an archive photograph.",
  });
}
