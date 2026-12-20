import type { Metadata } from "next";
import Link from "next/link";
import { ArticleCard } from "@/components/ArticleCard";
import { CATEGORIES, getAllArticles } from "@/lib/content";
import { categoryLabel, DICT } from "@/lib/dictionary";

export const metadata: Metadata = {
  title: "Race reports | Kart World Championship",
  description: DICT.en.news.description,
  alternates: {
    canonical: "/en/news",
    languages: { "sv-SE": "/nyheter", en: "/en/news", "x-default": "/nyheter" },
  },
  openGraph: { locale: "en_US" },
};

type Props = { searchParams: Promise<{ category?: string }> };

export default async function EnglishNewsPage({ searchParams }: Props) {
  const { category } = await searchParams;
  const t = DICT.en.news;
  const articles = getAllArticles("en");
  const activeCategory = CATEGORIES.find((c) => c === category) ?? null;
  const filtered = activeCategory
    ? articles.filter((a) => a.frontmatter.category === activeCategory)
    : articles;

  const filterLinkClass = (isActive: boolean) =>
    `heading-caps border px-4 py-1.5 text-xs tracking-[0.12em] transition-colors duration-200 ${
      isActive
        ? "border-flagblue bg-flagyellow text-midnight"
        : "border-line text-mist hover:border-flagblue-bright hover:text-snow"
    }`;

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="mb-10">
        <h1 className="display">{t.title}</h1>
        <p className="mt-3 max-w-2xl text-mist">{t.description}</p>
      </div>

      <nav aria-label="Category filter" className="mb-10 flex flex-wrap gap-2">
        <Link
          href="/en/news"
          aria-current={!activeCategory ? "page" : undefined}
          className={filterLinkClass(activeCategory === null)}
        >
          {t.all}
        </Link>
        {CATEGORIES.filter((cat) => articles.some((a) => a.frontmatter.category === cat)).map((cat) => (
          <Link
            key={cat}
            href={`/en/news?category=${encodeURIComponent(cat)}`}
            className={filterLinkClass(activeCategory === cat)}
          >
            {categoryLabel(cat, "en")}
          </Link>
        ))}
      </nav>

      {filtered.length > 0 ? (
        <div className="archive-list">
          {filtered.map((article) => (
            <ArticleCard key={article.slug} article={article} lang="en" />
          ))}
        </div>
      ) : (
        <p className="text-mist">{t.empty}</p>
      )}
    </div>
  );
}
