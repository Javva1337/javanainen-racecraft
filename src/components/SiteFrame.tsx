import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { anton, archivo, inter } from "@/lib/fonts";
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE, SITE_NAME, SITE_URL, STUDIO } from "@/lib/site";
import type { Lang } from "@/lib/dictionary";
import { PersonJsonLd, WebSiteJsonLd } from "./JsonLd";
import { Header } from "./Header";
import { Footer } from "./Footer";
import "@/app/globals.css";
import "@/app/archive.css";

export const viewport: Viewport = { themeColor: "#09090a" };

export function siteMetadata(lang: Lang): Metadata {
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: DEFAULT_TITLE[lang], template: "%s · " + SITE_NAME },
    description: DEFAULT_DESCRIPTION[lang],
    creator: STUDIO.name,
    openGraph: { siteName: SITE_NAME, type: "website", locale: lang === "sv" ? "sv_SE" : "en_US" },
    twitter: { card: "summary_large_image" },
    alternates: {
      types: { "application/rss+xml": [{ url: "/feed.xml", title: SITE_NAME + " · RSS (sv)" }] },
    },
  };
}

export function SiteFrame({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang} className={`${anton.variable} ${archivo.variable} ${inter.variable}`}>
      <body>
        <a href="#main" className="skip">
          {lang === "sv" ? "Till innehållet" : "Skip to content"}
        </a>
        <Header lang={lang} />
        <main id="main">{children}</main>
        <Footer lang={lang} />
        <PersonJsonLd />
        <WebSiteJsonLd />
        {process.env.VERCEL_ENV === "production" && <Analytics />}
      </body>
    </html>
  );
}
