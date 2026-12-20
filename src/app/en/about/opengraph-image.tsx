import { buildOgImage, OG_CONTENT_TYPE, OG_SIZE } from "@/lib/og";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "About me · Rickard Javanainen";
export default async function Image() {
  return buildOgImage({
    lang: "en",
    title: "About me",
    subtitle:
      "Growing up in Dalarna, racing school in Mjölby and preparing for the Worlds on just a few drives a year.",
  });
}
