import Link from "next/link";
import { formatDate, type Article } from "@/lib/content";
import { categoryLabel, type Lang } from "@/lib/dictionary";
import { Arrow, href } from "./ArchiveLinks";
export function ArticleCard({ article, lang }: { article: Article; lang: Lang }) {
  const { frontmatter: f, slug, isFallback } = article;
  return (
    <Link className="report-row" href={href("/nyheter/" + slug, lang)}>
      <time dateTime={f.date}>{formatDate(f.date, lang)}</time>
      <div>
        <div className="label text-flagyellow">
          {categoryLabel(f.category, lang)}
          {isFallback ? " · Available in Swedish only" : ""}
        </div>
        <h2 lang={isFallback ? "sv" : lang}>{f.title}</h2>
      </div>
      <Arrow />
    </Link>
  );
}
