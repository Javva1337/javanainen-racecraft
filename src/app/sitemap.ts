import { PATH_MAP } from "@/lib/dictionary";
import type { MetadataRoute } from "next";
import { getAllArticles } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

/**
 * Hreflang-par för sidor som finns på båda språken. Next lägger INTE till
 * någon självrefererande <xhtml:link> automatiskt — därför anges båda
 * språken (plus x-default) explicit för varje URL.
 */
function bilingualAlternates(svPath: string, enPath: string) {
  return {
    languages: {
      "sv-SE": `${SITE_URL}${svPath}`,
      en: `${SITE_URL}${enPath}`,
      "x-default": `${SITE_URL}${svPath}`,
    },
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const bilingualPages = PATH_MAP.flatMap(([sv, en]) =>
    [sv, en].map((route) => ({
      url: `${SITE_URL}${route}`,
      changeFrequency: "weekly" as const,
      priority: route === "/" || route === "/vm-2026" ? 1 : 0.7,
      alternates: bilingualAlternates(sv, en),
    })),
  );

  const articles = getAllArticles("sv").flatMap((article) => {
    const sv = `/nyheter/${article.slug}`;
    const en = `/en/news/${article.slug}`;
    return [
      {
        url: `${SITE_URL}${sv}`,
        lastModified: article.frontmatter.date,
        changeFrequency: "daily" as const,
        priority: 0.9,
        alternates: bilingualAlternates(sv, en),
      },
      {
        url: `${SITE_URL}${en}`,
        lastModified: article.frontmatter.date,
        changeFrequency: "daily" as const,
        priority: 0.6,
        alternates: bilingualAlternates(sv, en),
      },
    ];
  });

  return [...bilingualPages, ...articles];
}
