import Image from "next/image";
import Link from "next/link";
import { formatDate, getArticle } from "@/lib/content";
import type { Lang } from "@/lib/dictionary";
import { italy, finals, worlds, titles } from "@/lib/results";
import { KWC } from "@/lib/site";
import { getVmRecap } from "@/lib/vm-recap";
import { ALL_HEATS } from "@/lib/heats";
import { Arrow, href } from "./ArchiveLinks";

export function RecordStrip({ lang }: { lang: Lang }) {
  const sv = lang === "sv";
  const stats = [
    [worlds.length, sv ? "VM-starter" : "Worlds starts", worlds[0].year + "–" + worlds.at(-1)!.year],
    [finals.length, sv ? "VM-finaler" : "Worlds finals", finals[0].year + "–" + finals.at(-1)!.year],
    [
      worlds.filter((row) => row.podium && row.result.en.startsWith("3rd")).length,
      sv ? "VM-brons" : "World bronze",
      italy.place[lang] + " " + italy.year,
    ],
    [titles.length, sv ? "SRKC-segrar" : "SRKC wins", titles.map((row) => row.year).join(" & ")],
  ];
  return (
    <div className="record">
      <dl className="wrap">
        {stats.map(([value, label, detail]) => (
          <div key={label}>
            <dt>
              {label}
              {label === stats[3][1] && (
                <span className="sr-only">
                  {sv ? ", svenska VM-kvalet" : ", Swedish qualifier for the Worlds"}
                </span>
              )}
            </dt>
            <dd>
              <strong>{value}</strong>
              {detail}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function Finish({ lang }: { lang: Lang }) {
  const sv = lang === "sv";
  return (
    <section id="bronset" className="split section">
      <figure>
        <Image
          width={1440}
          height={1920}
          src="/images/portrait.jpg"
          sizes="(max-width: 700px) 92vw, 40vw"
          alt={sv ? "Rickard med pokalen" : "Rickard with a trophy"}
        />
      </figure>
      <div>
        <p className="eyebrow ruled">
          {italy.place[lang]} · {italy.year}
        </p>
        <h2 className="display">
          {sv ? "Först i mål." : "First across the line."}
          <br />
          <span>{sv ? "Trea i VM." : "Third at the Worlds."}</span>
        </h2>
        <p>
          {sv
            ? "Jag kom till Italien för mitt andra VM i hyrkart, Kart World Championship (KWC). Året innan hade jag tagit mig till final på första försöket. Nu fick jag vinna den."
            : "I was back in Italy for my second Kart World Championship (KWC). A year earlier I’d made the final on my first attempt. This time I won it."}
        </p>
        <p>
          {sv
            ? "Men när vi gick i mål var det två resultat att hålla reda på. Finalracet var avgjort. För att få fram världsmästaren räknade man ihop poängen från hela veckan, inklusive finalen. Där hade två förare fler poäng än jag."
            : "There were two results to look at. The race was over, but the title went to the driver with the most points across the whole week, including the final. Two drivers had more points than I did."}
        </p>
        <dl className="finish-line">
          <div>
            <dt>{sv ? "Finalracet" : "Final race"}</dt>
            <dd>{sv ? "1:a" : "1st"}</dd>
          </div>
          <div>
            <dt>{sv ? "VM totalt" : "Overall"}</dt>
            <dd>{italy.result[lang]}</dd>
          </div>
        </dl>
        <a className="line-link" href="#vandel">
          {sv ? "Tio år senare i Vandel" : "Ten years later in Vandel"}
          <Arrow turn={90} />
        </a>
      </div>
    </section>
  );
}

export function Vandel({ lang }: { lang: Lang }) {
  const sv = lang === "sv";
  const article = getArticle(KWC.finalReportSlug, lang)!;
  const stats = getVmRecap(lang)?.stats;
  return (
    <section id="vandel" className="section vandel">
      <div>
        <p className="eyebrow ruled">
          Vandel ·{" "}
          <time dateTime={article.frontmatter.date}>{formatDate(article.frontmatter.date, lang)}</time>
        </p>
        <h2 className="display">{sv ? "Ensam i kart 40" : "Alone in kart 40"}</h2>
        <p>
          {sv
            ? "Jag startade som femtonde man i semifinalen. Efter ett par kurvor var jag sist. Sedan körde jag nästan hela det halvtimmeslånga racet ensam."
            : "I started the semifinal in 15th. A couple of corners later I was last. I spent almost the entire half-hour race on my own."}
        </p>
        <p>
          {sv
            ? "Under kvalet lottas kartarna inför varje heat. Man har ett varv på sig att sätta en tid. Inför semifinalen förlorade jag matchracet mot Ruben Boutens. Han fick välja kart och jag fick nummer 40. Min bästa tid var tre tiondelar långsammare än den näst långsammaste förarens."
            : "In qualifying we draw karts for each heat and get one lap to set a time. Before the semifinal I lost my head-to-head against Ruben Boutens. He got to choose his kart and I was given number 40. My best lap was three tenths slower than the next slowest driver’s."}
        </p>
        <Link className="action primary" href={href("/nyheter/" + article.slug, lang)}>
          {sv ? "Läs slutrapporten" : "Read the final report"}
          <Arrow />
        </Link>
      </div>
      <div className="classification">
        <p className="eyebrow">{sv ? "Hyrkart-VM 2026" : "Worlds 2026"}</p>
        <strong className="display">{KWC.result2026[lang]}</strong>
        {stats && (
          <p>
            {sv
              ? `${stats.podiums} pallplatser på ${ALL_HEATS.length} kvalheat. Med semifinalen körde jag ${stats.heatsRaced} heat totalt.`
              : `${stats.podiums} podiums in ${ALL_HEATS.length} qualifying heats. Including the semifinal, I raced ${stats.heatsRaced} heats in all.`}
          </p>
        )}
        <Link className="line-link" href={href("/vm-2026", lang)}>
          {sv ? "Resultat dag för dag" : "Daily results"}
          <Arrow />
        </Link>
      </div>
    </section>
  );
}
