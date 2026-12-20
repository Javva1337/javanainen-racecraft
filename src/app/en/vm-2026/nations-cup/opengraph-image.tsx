import { buildOgImage, OG_CONTENT_TYPE, OG_SIZE } from "@/lib/og";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Nations Cup 2026 · Rickard Javanainen";
export default async function Image() {
  return buildOgImage({
    lang: "en",
    title: "Nations Cup 2026",
    subtitle: "Team Sweden’s result, drivers, timetable and the two Vandel track layouts.",
  });
}
