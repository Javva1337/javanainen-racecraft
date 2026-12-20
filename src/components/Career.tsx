import Image from "next/image";
import Link from "next/link";
import type { Lang } from "@/lib/dictionary";
import { CHAPTERS } from "@/lib/career-story";
import { RESULTS, STORY_FACTS as facts, worlds } from "@/lib/results";
import { Arrow, href } from "./ArchiveLinks";
import { Finish, RecordStrip, Vandel } from "./Stories";
import { MEDIA_ITEMS } from "@/lib/media";

export function Career({ lang }: { lang: Lang }) {
  const sv = lang === "sv";
  const first = worlds[0].result[lang];
  const story: Record<string, string> = {
    dalarna: sv
      ? `Jag var ${facts.kartStart.age} år när jag började köra gokart i Dalarna. De första åren tävlade jag i flera olika klasser och tog mina första segrar.`
      : "I was ten when I started karting in Dalarna. Over the next few years I raced in several classes and took my first wins.",
    banracing: sv
      ? "Jag gick på Racinggymnasiet i Mjölby och kom tvåa i Renault Junior Cup 2007. Sedan följde tre säsonger i Junior Touring Car Championship. När jag fick hoppa in mitt under säsongen i Ginetta G20 Cup 2011 vann jag två av sex race. Jag slutade åtta av 22 förare."
      : "I went to racing school in Mjölby and finished second in the 2007 Renault Junior Cup. Three seasons in the Junior Touring Car Championship followed. In 2011 I joined the Ginetta G20 Cup mid-season, won two of my six races and finished eighth out of 22 drivers.",
    genombrottet: sv
      ? `Jag vann den första upplagan av SRKC, det svenska kvalet till hyrkart-VM, i Linköping. I Italien gjorde jag debut i Kart World Championship (KWC) och slutade ${first}. I lagtävlingen Nations Cup gick jag från sist till först under mitt pass. Sverige slutade femma.`
      : `I won the first SRKC, Sweden’s qualifier for the Kart World Championship (KWC), in Linköping. I made my Worlds debut in Italy and finished ${first}. In the Nations Cup I went from last to first during my stint. Sweden finished fifth.`,
    jakten: sv
      ? "Efter finalen i Spanien 2017 väntade Göteborg 2018. Där vann jag min andra SRKC-titel efter en jämn final mot Max Sjölander. I VM-finalen i Polen samma år tog jag mig från plats 16 till plats 9. Tre år senare, i SRKC 2021, var jag näst bäst av svenskarna."
      : "After the 2017 final in Spain I won my second SRKC title in Gothenburg in 2018 after a close race with Max Sjölander. I climbed from 16th to ninth in the Worlds final in Poland that year. In 2021 I was the second-highest Swedish finisher in SRKC.",
  };
  return (
    <>
      <div id="prolog" className="wrap section inner">
        <p className="eyebrow ruled">2002–2026</p>
        <h1 className="display">{sv ? "Karriär" : "Career"}</h1>
        <a className="action primary" href="#facit">
          {sv ? "Alla resultat" : "All results"}
          <Arrow turn={90} />
        </a>
      </div>
      <RecordStrip lang={lang} />
      <div className="wrap">
        {CHAPTERS.map((c) => {
          if (c.id === "bronset") return <Finish key={c.id} lang={lang} />;
          if (c.id === "vandel") return <Vandel key={c.id} lang={lang} />;
          if (!story[c.id]) return null;
          return (
            <section className="section era" id={c.id} key={c.id}>
              <div className="year">{c.years}</div>
              <div>
                <h2 className="display">{c.title[lang]}</h2>
                <p>{story[c.id]}</p>
                {c.id === "jakten" && (
                  <figure>
                    <Image
                      src={MEDIA_ITEMS[0].src}
                      width={1920}
                      height={1279}
                      alt={MEDIA_ITEMS[0].alt[lang]}
                      sizes="(max-width:700px) 90vw,50vw"
                    />
                    <figcaption>{MEDIA_ITEMS[0].caption[lang]}</figcaption>
                  </figure>
                )}
              </div>
            </section>
          );
        })}
        <section id="facit" className="section">
          <p className="eyebrow ruled">{sv ? "Hyrkart" : "Rental karting"} · 2015–2026</p>
          <h2 className="display">{sv ? "Alla resultat" : "All results"}</h2>
          <p>
            {sv
              ? "Kart World Championship (KWC) är VM i hyrkart. SRKC är det svenska VM-kvalet. Jag har också blivit invald i SRKC:s Hall of Fame."
              : "KWC stands for Kart World Championship. SRKC is the Swedish qualifier. I’ve also been inducted into the SRKC Hall of Fame."}
          </p>
          <table className="results">
            <thead>
              <tr>
                {(sv
                  ? ["År", "Tävling", "Plats", "Resultat"]
                  : ["Year", "Event", "Location", "Result"]
                ).map((t) => (
                  <th key={t} scope="col">
                    {t}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {RESULTS.map((row) => (
                <tr key={row.year + row.competition}>
                  <td>{row.year}</td>
                  <th scope="row">{row.competition.split(" ")[0]}</th>
                  <td>{row.place[lang]}</td>
                  <td>
                    <strong className={row.podium ? "text-flagyellow" : ""}>{row.result[lang]}</strong>
                    {row.note && <small>{row.note[lang]}</small>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <Link className="line-link" href={href("/vm-2026", lang)}>
            {sv ? "VM 2026 dag för dag" : "Worlds 2026 day by day"}
            <Arrow />
          </Link>
        </section>
      </div>
    </>
  );
}
