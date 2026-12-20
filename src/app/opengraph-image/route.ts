import { buildOgImage } from "@/lib/og";
import { SITE_NAME, TAGLINE } from "@/lib/site";
export const dynamic = "force-static";
export function GET() {
  return buildOgImage({ title: SITE_NAME, subtitle: TAGLINE.sv });
}
