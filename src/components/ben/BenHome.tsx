import Link from "next/link";
import type { Lang } from "@/lib/dictionary";
import { formatDate, getAllArticles } from "@/lib/content";
import { Arrow, href } from "../ArchiveLinks";
import { Finish, RecordStrip, Vandel } from "../Stories";
import { BenHero } from "./BenHero";

export function BenHome({ lang }: { lang: Lang }) {
  const sv = lang === "sv";
  return (
    <>
      <BenHero lang={lang} />
      <RecordStrip lang={lang} />
      <div className="wrap">
        <div id="story">
          <Finish lang={lang} />
        </div>
        <Vandel lang={lang} />
        <section className="section">
          <p className="eyebrow ruled">{sv ? "Ur arkivet" : "From the archive"}</p>
          <h2 className="display">{sv ? "Racerapporter" : "Race reports"}</h2>
          {getAllArticles(lang)
            .slice(0, 3)
            .map(({ slug, frontmatter: f }) => (
              <Link key={slug} className="report-row" href={href("/nyheter/" + slug, lang)}>
                <time>{formatDate(f.date, lang)}</time>
                <span>{f.title}</span>
                <Arrow />
              </Link>
            ))}
          <Link className="line-link" href={href("/nyheter", lang)}>
            {sv ? "Alla rapporter" : "All reports"}
            <Arrow />
          </Link>
        </section>
        <section id="partners" className="section pair">
          <div>
            <p className="eyebrow ruled">{sv ? "Bakom VM-resan" : "Behind the trip"}</p>
            <h2 className="display">Partners</h2>
          </div>
          <div>
            <p>
              {sv
                ? "Tack vare Primab och Labatus kunde jag åka till VM i Danmark 2026. Under 2027 tar jag ett viloår och söker inga sponsorer."
                : "Primab and Labatus made my trip to the 2026 Worlds in Denmark possible. I’m taking 2027 off and won’t be seeking sponsors."}
            </p>
            <Link className="line-link" href={href("/partners", lang)}>
              {sv ? "Om samarbetet 2026" : "The 2026 partnership"}
              <Arrow />
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
