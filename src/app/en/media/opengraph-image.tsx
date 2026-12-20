import { buildOgImage, OG_CONTENT_TYPE, OG_SIZE } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Media — Rickard Javanainen";

export default async function Image() {
  return buildOgImage({
    lang: "en",
    title: "Media",
    subtitle: "Images from the track, the paddock and the podium",
  });
}
