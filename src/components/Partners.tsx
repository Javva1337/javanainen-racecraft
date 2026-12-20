import Link from "next/link";
import Image from "next/image";
import type { Lang } from "@/lib/dictionary";
import { KWC, PARTNERS } from "@/lib/site";
import { Arrow, href } from "./ArchiveLinks";
import { MEDIA_ITEMS } from "@/lib/media";

export function Partners({ lang }: { lang: Lang }) {
  const sv = lang === "sv";
  const picture = MEDIA_ITEMS[1];
  return (
    <div className="wrap inner">
      <section className="partner-intro section">
        <div>
          <p className="eyebrow ruled">
            {sv ? "Hyrkart-VM · Danmark 2026" : "Kart Worlds · Denmark 2026"}
          </p>
          <h1 className="display">Partners</h1>
          <p className="lead">
            {sv
              ? "Tack vare Primab och Labatus kunde jag åka till Vandel och köra VM för Sverige."
              : "Thanks to Primab and Labatus, I could travel to Vandel and race for Sweden at the Worlds."}
          </p>
          <p className="rest">
            {sv
              ? "2027 tar jag ett viloår och söker inga sponsorer."
              : "I’m taking 2027 off and won’t be seeking sponsors."}
          </p>
        </div>
        <figure>
          <Image
            src={picture.src}
            width={1920}
            height={1280}
            priority
            sizes="(max-width: 700px) 90vw, 46vw"
            alt={picture.alt[lang]}
          />
          <figcaption>
            {sv ? "Arkivbild" : "Archive photo"} · {picture.caption[lang]}
          </figcaption>
        </figure>
      </section>
      <section id="partners-heading" className="section pair">
        <div>
          <p className="eyebrow ruled">{sv ? "Samarbetet 2026" : "2026 partnership"}</p>
          <h2 className="display">{sv ? "Resan till Vandel" : "The trip to Vandel"}</h2>
          <div className="sponsors">
            {PARTNERS.map((p) => (
              <a key={p.name} href={p.url} className={p.chip}>
                <Image src={p.logo} width={150} height={45} alt={p.name} />
              </a>
            ))}
          </div>
        </div>
        <div>
          <p>
            {sv
              ? "Primab har funnits med sedan mina första VM-år. Labatus kom in till VM 2026. Deras sponsring gjorde resan till Danmark möjlig efter åtta år borta från VM."
              : "Primab backed me from my early years at the Worlds. Labatus joined for 2026. Their sponsorship made the trip to Denmark possible after eight years away from the championship."}
          </p>
          <p>
            {sv
              ? "Jag körde både Nations Cup och det individuella mästerskapet. Efter tävlingsdagarna skrev jag här om hur det gick, även den sista kvällen när jag hade missat finalen för första gången."
              : "I raced in both the Nations Cup and the individual championship. I wrote about each race day here, including the last evening when I’d missed the final for the first time."}
          </p>
          <Link className="line-link" href={href("/nyheter/" + KWC.finalReportSlug, lang)}>
            {sv ? "Läs mitt tack i slutrapporten" : "Read my thanks in the final report"}
            <Arrow />
          </Link>
        </div>
      </section>
      <div className="section">
        <Link className="action" href={href("/kontakt", lang) + "?topic=partners"}>
          {sv ? "Fråga om samarbetet 2026" : "Ask about the 2026 partnership"}
          <Arrow />
        </Link>
      </div>
    </div>
  );
}
