import Link from "next/link";
import type { Lang } from "@/lib/dictionary";
import { CONTACT_EMAIL, SITE_NAME, SOCIAL, STUDIO } from "@/lib/site";
import { NewsletterForm } from "./NewsletterForm";
import { Mark, nav } from "./ArchiveLinks";

export function Footer({ lang }: { lang: Lang }) {
  const sv = lang === "sv";
  return (
    <footer id="channels" className="foot">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <Mark lang={lang} />
            <p>{SITE_NAME}</p>
            <a href={"mailto:" + CONTACT_EMAIL}>{CONTACT_EMAIL}</a>
            <div className="social">
              <a href={SOCIAL.instagram}>Instagram</a>
              <a href={SOCIAL.facebook}>Facebook</a>
              <a href="/feed.xml">RSS</a>
            </div>
          </div>
          <nav aria-label={sv ? "Sidfot" : "Footer"}>
            {nav(lang).map(({ url, label }) => (
              <Link key={url} href={url}>
                {label}
              </Link>
            ))}
          </nav>
          <div>
            <h2 className="eyebrow">{sv ? "Rapporter via mejl" : "Reports by email"}</h2>
            <NewsletterForm lang={lang} />
          </div>
        </div>
        <div className="credits">
          © {new Date().getFullYear()} {SITE_NAME}
          <a href={STUDIO.url}>Studio Javanainen</a>
        </div>
      </div>
    </footer>
  );
}
