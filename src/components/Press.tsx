import Link from "next/link";
import Image from "next/image";
import type { Lang } from "@/lib/dictionary";
import { BIO_SHORT_EN, BIO_SHORT_SV, BIO_LONG_EN, BIO_LONG_SV, PRESS_IMAGES } from "@/lib/press";
import { CONTACT_EMAIL, KWC, PARTNERS, SITE_NAME, SITE_URL } from "@/lib/site";
import { worlds, italy, titles, finals } from "@/lib/results";
import { Arrow, href } from "./ArchiveLinks";

export function Press({ lang }: { lang: Lang }) {
  const sv = lang === "sv";
  const facts = [
    [sv ? "Namn" : "Name", SITE_NAME],
    [sv ? "Uppvuxen i" : "Grew up in", sv ? "Dalarna, Sverige" : "Dalarna, Sweden"],
    [sv ? "Nationalitet" : "Nationality", sv ? "Svensk (SWE)" : "Swedish (SWE)"],
    [
      sv ? "Bästa VM-resultat" : "Best Worlds finish",
      italy.result[lang] + " · " + italy.place[lang] + " " + italy.year + " · " + italy.note![lang],
    ],
    [sv ? "VM-starter" : "Worlds starts", worlds.length + " · " + worlds.map((r) => r.year).join(", ")],
    [sv ? "VM-finaler" : "Worlds finals", finals.length],
    [
      sv ? "Segrar i svenska VM-kvalet (SRKC)" : "Swedish qualifier (SRKC) wins",
      titles.map((r) => r.place[lang] + " " + r.year).join(", "),
    ],
    [
      "Kart World Championship 2026",
      KWC.result2026[lang] + " · " + KWC.place[lang] + " · " + KWC.datesLabel[lang],
    ],
    ["Nations Cup 2026", KWC.nationsCupResult2026[lang]],
    ["Partners 2026", PARTNERS.map((p) => p.name).join(", ")],
    [sv ? "Kontakt" : "Contact", CONTACT_EMAIL],
    ["Web", SITE_URL],
  ];
  return (
    <div className="wrap inner">
      <section className="section">
        <p className="eyebrow ruled">{SITE_NAME}</p>
        <h1 className="display">Press</h1>
        <div className="shortcuts">
          <a href="#fakta-heading">
            {sv ? "Faktablad" : "Fact sheet"}
            <Arrow turn={90} />
          </a>
          <a href="#bio-heading">
            {sv ? "Biografier" : "Biographies"}
            <Arrow turn={90} />
          </a>
          <a href={"mailto:" + CONTACT_EMAIL}>{CONTACT_EMAIL}</a>
        </div>
        <h2 id="bilder-heading" className="display">
          {sv ? "Pressbilder" : "Press photos"}
        </h2>
        <p>
          {sv
            ? "Bilderna får användas fritt i redaktionella sammanhang. Ange fotograf när namnet finns. Reklam och annan kommersiell användning kräver separat tillstånd."
            : "Free for editorial use. Credit the photographer where named. Advertising and other commercial use require separate permission."}
        </p>
        <div className="photos">
          {PRESS_IMAGES.map((pic) => (
            <figure key={pic.src}>
              <Image
                width={pic.width}
                height={pic.height}
                src={pic.src}
                alt={pic.label[lang]}
                sizes="(max-width:700px) 90vw,30vw"
              />
              <figcaption>
                {pic.label[lang]}
                <br />
                JPEG · {pic.width} × {pic.height} px
                <br />
                {pic.credit || (sv ? "Fotograf ej angiven" : "Photographer not listed")}
              </figcaption>
              <a
                className="line-link"
                href={pic.src}
                download={pic.filename}
                aria-label={(sv ? "Hämta " : "Download ") + pic.label[lang]}
              >
                {sv ? "Hämta original" : "Download original"}
                <Arrow turn={90} />
              </a>
            </figure>
          ))}
        </div>
      </section>
      <section className="section" id="fakta-heading">
        <h2 className="display">{sv ? "Faktablad" : "Fact sheet"}</h2>
        <dl className="facts">
          {facts.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <Link href={href("/karriar#facit", lang)} className="line-link">
          {sv ? "Alla resultat" : "All results"}
          <Arrow />
        </Link>
      </section>
      <section className="section" id="bio-heading">
        <h2 className="display">{sv ? "Biografier" : "Biographies"}</h2>
        {(sv ? ["sv", "en"] : ["en", "sv"]).map((l) => (
          <div key={l} className="bio" lang={l}>
            <h3>{l === "sv" ? "Svenska" : "English"}</h3>
            <div>
              <h4>{l === "sv" ? "Kort" : "Short"}</h4>
              <p>{l === "sv" ? BIO_SHORT_SV : BIO_SHORT_EN}</p>
              <h4>{l === "sv" ? "Lång" : "Long"}</h4>
              <p>{l === "sv" ? BIO_LONG_SV : BIO_LONG_EN}</p>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
