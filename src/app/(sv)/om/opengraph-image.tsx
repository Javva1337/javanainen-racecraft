import { buildOgImage, OG_CONTENT_TYPE, OG_SIZE } from "@/lib/og";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Om mig · Rickard Javanainen";
export default async function Image() {
  return buildOgImage({
    lang: "sv",
    title: "Om mig",
    subtitle:
      "Dalarna, Racinggymnasiet i Mjölby och hur jag förberedde mig för VM med bara några få körpass om året.",
  });
}
