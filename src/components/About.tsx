import Link from "next/link";
import Image from "next/image";
import type { Lang } from "@/lib/dictionary";
import { KWC, STUDIO } from "@/lib/site";
import { Arrow, href } from "./ArchiveLinks";
import { MEDIA_ITEMS } from "@/lib/media";

export function About({ lang }: { lang: Lang }) {
  const sv = lang === "sv";
  return (
    <div className="wrap inner">
      <section className="section split">
        <div>
          <p className="eyebrow ruled">{sv ? "Om mig" : "About me"}</p>
          <h1 className="display">{sv ? "Mellan racen" : "Between races"}</h1>
          <p>
            {sv
              ? "Jag växte upp i Dalarna och började köra gokart som tioåring. Till Mjölby kom jag för att gå på Racinggymnasiet. Det var tänkt att hyrkarten skulle vara träning mellan tävlingshelgerna i bil. Till slut var det i hyrkart jag körde VM."
              : "I grew up in Dalarna and started karting at ten. I came to Mjölby for racing school. Rental karting started as practice between weekends racing cars. It ended up being the sport I raced in at the Worlds."}
          </p>
          <p>
            {sv
              ? "Efter VM i Polen 2018 fick annat ta mer plats. Vi fick vår första son 2020 och hans lillebror 2024. I dag bygger jag också hemsidor i Mjölby på min webbyrå"
              : "After the 2018 Worlds in Poland, life changed. Our first son was born in 2020 and his little brother in 2024. I also build websites in Mjölby through my web studio"}{" "}
            <a className="inline-link" href={STUDIO.url}>
              {STUDIO.name}
            </a>
            .
          </p>
        </div>
        <figure>
          <Image
            src={MEDIA_ITEMS[3].src}
            width={1232}
            height={816}
            sizes="(max-width:700px) 90vw,45vw"
            priority
            alt={MEDIA_ITEMS[3].alt[lang]}
          />
          <figcaption>{MEDIA_ITEMS[3].caption[lang]}</figcaption>
        </figure>
      </section>
      <section className="section pair">
        <h2 className="display">
          {sv ? "Fem till åtta gånger om året" : "Five to eight times a year"}
        </h2>
        <div>
          <p>
            {sv
              ? "Så ofta uppskattade jag att jag körde när jag skrev slutrapporten i Vandel. Många jag tävlade mot hann med lika mycket på en eller två veckor."
              : "That was my estimate when I wrote my last report in Vandel. Many of the drivers I raced against did as much driving in a week or two."}
          </p>
          <p>
            {sv
              ? "När jag väl hittade tempot blev det tre pallplatser i kvalet. Jag hade gärna hittat det tidigare. Med bättre förberedelser hade jag kanske kunnat göra det."
              : "Once I found my pace I took three podiums in qualifying. I wish I’d found it sooner. One thing I took home from Denmark was how much the preparation matters."}
          </p>
          <Link className="line-link" href={href("/nyheter/" + KWC.finalReportSlug, lang)}>
            {sv ? "Läs slutrapporten" : "Read the final report"}
            <Arrow />
          </Link>
        </div>
      </section>
    </div>
  );
}
