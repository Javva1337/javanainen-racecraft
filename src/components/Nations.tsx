import Image from "next/image";
import Link from "next/link";
import { getCupMode } from "@/lib/mode";
import { KWC } from "@/lib/site";
import {
  NC_SCHEDULE,
  NC_FACTS,
  SWEDEN_TEAM,
  TRACK_LAYOUTS,
  NC_DRAW,
  drawState,
  SEMIFINAL_START,
} from "@/lib/nations-cup";
import type { Lang } from "@/lib/dictionary";
import { Arrow, href } from "./ArchiveLinks";
import { LiveLinks } from "./LiveLinks";
import { NationsCupJsonLd } from "./JsonLd";
import { Countdown } from "./Countdown";

const english: Record<string, string> = {
  Lottning: "Group draw",
  Förarbriefing: "Drivers’ briefing",
  "Uppställning semifinal A": "Semifinal A grid",
  "Uppställning semifinal B": "Semifinal B grid",
  "Uppställning final A": "Final A grid",
  "Uppställning final B": "Final B grid",
};
export function Nations({ lang, bana }: { lang: Lang; bana?: string }) {
  const sv = lang === "sv";
  const mode = getCupMode();
  const track = TRACK_LAYOUTS.find((t) => t.id === bana) ?? TRACK_LAYOUTS[0];
  const url = href("/vm-2026/nations-cup", lang);
  return (
    <div className="wrap inner">
      <section id="live-heading" className="section">
        <p className="eyebrow ruled">
          {KWC.venue} · {KWC.nationsCupLabel[lang]} 2026
        </p>
        <h1 className="display">Nations Cup</h1>
        {mode === "after" ? (
          <>
            <h2 className="display text-flagyellow">
              {sv ? "Sverige" : "Sweden"} · {KWC.nationsCupResult2026[lang]}
            </h2>
            <p>
              {sv
                ? "Vi blev sexa i semifinal B. I A-finalen ledde vi ett par varv innan kartproblemen började. Jag fick sista passet och körde upp oss från sista plats till fjortonde."
                : "We finished sixth in semifinal B. We led the A final for a couple of laps before the kart problems started. I drove the last stint and brought us up from last to 14th."}
            </p>
            <Link className="line-link" href={href("/nyheter/nations-cup-finalen", lang)}>
              {sv ? "Läs om A-finalen" : "Final report (in Swedish)"}
              <Arrow />
            </Link>
          </>
        ) : mode === "before" ? (
          <Countdown target={KWC.nationsCupStart} lang={lang} />
        ) : (
          <>
            {drawState(Date.now()) === "done" && NC_DRAW.result && (
              <p>
                {sv ? "Sverige" : "Sweden"} · Semifinal {NC_DRAW.result} ·{" "}
                {SEMIFINAL_START[NC_DRAW.result]}
              </p>
            )}
            <LiveLinks lang={lang} />
          </>
        )}
      </section>
      <section id="lag-heading" className="section pair">
        <div>
          <h2 className="display">{sv ? "Sveriges lag" : "Team Sweden"}</h2>
          {SWEDEN_TEAM.map((name) => (
            <div key={name}>{name}</div>
          ))}
        </div>
        <div id="faq-heading">
          <h2 className="display" id="format-heading">
            {sv ? "Lagtävlingen" : "Team event"}
          </h2>
          <p>
            {sv
              ? "Vi delade på körningen under två timmar i semifinalen och fyra timmar i finalen. Vid varje stopp bytte vi både förare och kart. Tre stopp var obligatoriska i varje race."
              : "We shared two hours of driving in the semifinal and four hours in the final. Each stop meant changing both driver and kart. Three stops were mandatory in each race."}
          </p>
          <p>
            {sv ? "Depåfönster i minuter" : "Pit windows in minutes"}
            <br />
            Semifinal · {NC_FACTS.pitWindows.semifinal.join(", ")}
            <br />
            Final · {NC_FACTS.pitWindows.final.join(", ")}
          </p>
        </div>
      </section>
      <section id="bana-heading" className="section">
        <h2 className="display">{sv ? "Banorna i Vandel" : "Vandel layouts"}</h2>
        <p>
          {sv
            ? "Hela Nations Cup kördes på VG Classic. I individuella VM körde vi på båda banorna."
            : "Nations Cup used VG Classic throughout. We raced on both layouts in the individual championship."}
        </p>
        <div className="actions">
          {TRACK_LAYOUTS.map((t) => (
            <Link
              key={t.id}
              href={url + "?bana=" + t.id + "#bana-heading"}
              className={"action " + (track.id === t.id ? "primary" : "")}
              aria-current={track.id === t.id ? "true" : undefined}
            >
              {t.name}
            </Link>
          ))}
        </div>
        <figure className="track">
          <Image
            alt={sv ? track.alt : track.name + " circuit map"}
            src={track.image}
            width={track.width}
            height={track.height}
            sizes="(max-width:700px) 90vw, 75vw"
          />
        </figure>
        <p>
          {sv
            ? track.tacticalElement.replaceAll(" — ", ", ")
            : track.id === "vg-classic"
              ? "On Classic you stop in the pits, press a button and wait for the green light. Timing that stop can change your position."
              : "New 23 is about two seconds quicker per lap. Choosing when to take the shortcut can help you get clear of traffic."}
        </p>
        {track.youtubeUrl && (
          <a href={track.youtubeUrl} className="line-link">
            {sv ? "Träningspass" : "Practice lap"} · {track.name}
            <Arrow turn={-45} />
          </a>
        )}
      </section>
      <section id="schema-heading" className="section">
        <h2 className="display">{sv ? "Körschema" : "Timetable"}</h2>
        <p>{sv ? "Dansk lokal tid" : "Danish local time"}</p>
        {NC_SCHEDULE.map((day, i) => (
          <div key={day.day}>
            <h3>{sv ? day.day : i === 0 ? "Saturday 25 July" : "Sunday 26 July"}</h3>
            <dl className="facts">
              {day.rows.map((row) => (
                <div key={row.time}>
                  <dt>{row.time}</dt>
                  <dd>{sv ? row.label : (english[row.label] ?? row.label)}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
        <Link href={href("/vm-2026", lang)} className="line-link">
          {sv ? "Till VM-resultaten" : "Worlds results"}
          <Arrow />
        </Link>
      </section>
      {mode === "after" && <NationsCupJsonLd lang={lang} />}
    </div>
  );
}
