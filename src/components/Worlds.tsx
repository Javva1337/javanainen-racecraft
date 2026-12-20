import Link from "next/link";
import { getSiteMode, getCupMode } from "@/lib/mode";
import { getAllArticles } from "@/lib/content";
import { KWC } from "@/lib/site";
import { HEAT_DAYS, HEAT_LAYOUT_NAMES } from "@/lib/heats";
import type { Lang } from "@/lib/dictionary";
import { VmRecap } from "./vm-recap/VmRecap";
import { Countdown } from "./Countdown";
import { LiveLinks } from "./LiveLinks";
import { HeatSchedule } from "./HeatSchedule";
import { Arrow, href } from "./ArchiveLinks";
import { SportsEventJsonLd } from "./JsonLd";

export function Worlds({ lang }: { lang: Lang }) {
  const sv = lang === "sv";
  const mode = getSiteMode();
  const cup = href("/vm-2026/nations-cup", lang);
  const reports = getAllArticles(lang).filter(
    (a) => a.frontmatter.day && a.frontmatter.date <= new Date().toISOString().slice(0, 10),
  );
  return (
    <div className="wrap inner">
      <div className="section">
        <p className="eyebrow ruled">
          {KWC.place[lang]} · {KWC.datesLabel[lang]}
        </p>
        <h1 className="display">{sv ? "Hyrkart-VM 2026" : "Worlds 2026"}</h1>
        <p className="lead">Kart World Championship · {KWC.venue}</p>
        {mode === "after" ? (
          <VmRecap lang={lang} />
        ) : mode === "before" ? (
          <Countdown target={KWC.vmStart} lang={lang} />
        ) : (
          <>
            <LiveLinks lang={lang} />
            <HeatSchedule lang={lang} />
          </>
        )}
        <section id="tavlingar-heading" className="section pair">
          <div id="events-heading">
            <p className="eyebrow ruled">{KWC.nationsCupLabel[lang]}</p>
            <h2 className="display">Nations Cup</h2>
          </div>
          <div>
            {getCupMode() === "after" && (
              <p>
                {sv
                  ? "Vi ledde A-finalen i regnet men tappade tid vid kartbytena. Sverige slutade "
                  : "We led the A final in the rain but lost time during kart changes. Sweden finished "}
                {KWC.nationsCupResult2026[lang]}.
              </p>
            )}
            <Link className="action" href={cup}>
              {sv ? "Sveriges lagtävling" : "Team Sweden"}
              <Arrow />
            </Link>
          </div>
        </section>
        <section id="folj-heading" className="section">
          <h2 id="follow-heading" className="display">
            {sv ? "Rapporter" : "Race reports"}
          </h2>
          {reports.map(({ frontmatter: f, slug, isFallback }) => (
            <Link className="report-row" key={slug} href={href("/nyheter/" + slug, lang)}>
              <time>
                {sv ? "Dag" : "Day"} {f.day}
              </time>
              <span>{isFallback ? "Nations Cup final (in Swedish)" : f.title}</span>
              <Arrow />
            </Link>
          ))}
        </section>
        <section id="schema-heading" className="section">
          <h2 id="schedule-heading" className="display">
            {sv ? "Tävlingsveckan" : "Race week"}
          </h2>
          <dl className="facts">
            {[
              [KWC.trainingLabel, sv ? "Träning" : "Practice"],
              [KWC.nationsCupLabel, "Nations Cup"],
              [KWC.restDayLabel, sv ? "Vilodag" : "Rest day"],
              [KWC.individualLabel, sv ? "Individuella VM" : "Individual championship"],
            ].map(([dates, name]) => (
              <div key={String(name)}>
                <dt>{typeof dates === "object" && dates[lang]}</dt>
                <dd>{String(name)}</dd>
              </div>
            ))}
          </dl>
          <div id="rickards-heat">
            <div id="rickards-heats">
              <h3 id="heat-heading">
                {sv ? "Mina kvalheat i dansk tid" : "My qualifying heats, local time"}
              </h3>
              <dl className="facts">
                {HEAT_DAYS.map((d) => (
                  <div key={d.day}>
                    <dt>
                      {d.date[lang]} · {HEAT_LAYOUT_NAMES[d.layout]}
                    </dt>
                    <dd>{d.heats.map((h) => h.round + " · " + h.time).join(" / ")}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>
        <section className="section pair" id="faq-heading">
          <div>
            <h2 className="display" id="format-heading">
              {sv ? "Hur går det till?" : "How does it work?"}
            </h2>
            <p>
              {sv
                ? "Arrangören står för kartarna. Inför varje kvalheat lottas en ny kart och ett enda varv avgör startpositionen. Det gäller att hitta greppet direkt. Två kartar kan ändå skilja sig i fart. Det sämsta kvalresultatet stryks och efter semifinalerna går 18 förare till final."
                : "The organiser supplies the karts. You draw a kart before each heat and get a single lap to qualify. You have to find grip quickly, and the karts can differ in pace. The worst heat result is dropped. After the semifinals, 18 drivers advance to the final."}
            </p>
          </div>
          <div id="bana-heading">
            <h2 className="display" id="track-heading">
              {KWC.venue}
            </h2>
            <p>
              {sv
                ? "Banan på Jylland har två sträckningar. Vi växlade mellan VG Classic och VG New 23 under kvalet."
                : "This circuit in Jutland has two layouts. We alternated between VG Classic and VG New 23 during qualifying."}
            </p>
            <Link className="line-link" href={cup + "#bana-heading"}>
              {sv ? "Bankartor och träningsvarv" : "Maps and practice laps"}
              <Arrow />
            </Link>
          </div>
        </section>
      </div>
      <SportsEventJsonLd lang={lang} />
    </div>
  );
}
