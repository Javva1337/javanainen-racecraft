import { getArticle, getArticleSlugs, formatDate } from "@/lib/content";
import { buildOgImage } from "@/lib/og";
export const dynamic = "force-static";
export function generateStaticParams() {
  return getArticleSlugs().map((slug) => ({ slug }));
}
export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return new Response(null, { status: 404 });
  const { title, description, day, standing, date } = article.frontmatter;
  return buildOgImage({
    title,
    subtitle: description,
    day,
    keyStat: standing,
    date: formatDate(date),
    showPartners: day !== undefined,
  });
}
