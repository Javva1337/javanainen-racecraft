import Link from "next/link";
import type { Lang } from "@/lib/dictionary";
import { KWC } from "@/lib/site";
import { ALL_HEATS } from "@/lib/heats";
import { chartPathD, chartPoints, getVmRecap } from "@/lib/vm-recap";
import { Arrow, href } from "../ArchiveLinks";
export function VmRecap({ lang }: { lang: Lang }) {
  const recap = getVmRecap(lang);
  if (!recap) return null;
  const { stats, days } = recap;
  const sv = lang === "sv";
  const points = chartPoints(days);
  return (
    <>
      <div className="pair">
        <strong className="display text-flagyellow">{KWC.result2026[lang]}</strong>
        <p>
          {sv
            ? `Jag tog ${stats.podiums} pallplatser på ${ALL_HEATS.length} kvalheat och gick till semifinal. Det blev ${stats.heatsRaced} heat totalt. Där tog mitt VM slut.`
            : `I took ${stats.podiums} podiums in ${ALL_HEATS.length} qualifying heats. My run ended in the semifinal, bringing my total to ${stats.heatsRaced} heats.`}
        </p>
      </div>
      <Link className="line-link" href={href("/nyheter/" + KWC.finalReportSlug, lang)}>
        {sv ? "Läs om semifinalen i kart 40" : "Read about the semifinal in kart 40"}
        <Arrow />
      </Link>
      <section id="recap-heading" className="section">
        <h2 className="display">{sv ? "Dag för dag" : "Day by day"}</h2>
        <p>
          {sv
            ? "Linjen visar min totalplacering efter varje tävlingsdag. Ju högre upp på kurvan, desto närmare ledningen. P2 betyder andra plats i ett heat. Välj en dag för att läsa rapporten."
            : "The line shows my overall position at the end of each race day. Higher up means closer to the lead. P2 in a heat means second place. Select a day to read the report."}
        </p>
        <div className="plot" aria-hidden="true">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none">
            <path
              d={chartPathD(points)}
              fill="none"
              stroke="var(--accent)"
              strokeWidth="3"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          {points.map(({ day, x, y }) => (
            <span key={day.day} style={{ left: x + "%", top: y + "%" }}>
              P{day.standing}
            </span>
          ))}
        </div>
        <table className="results">
          <thead>
            <tr>
              <th>{sv ? "Rapport" : "Report"}</th>
              <th>{sv ? "Bästa kvalheat" : "Best qualifying heat"}</th>
              <th>{sv ? "Totalt" : "Overall"}</th>
            </tr>
          </thead>
          <tbody>
            {days.map((day) => (
              <tr key={day.day}>
                <th scope="row">
                  <Link className="inline-link" href={href("/nyheter/" + day.slug, lang)}>
                    {sv ? "Dag" : "Day"} {day.day}
                  </Link>
                </th>
                <td>
                  {day.bestFinish ??
                    (sv ? "Semifinal, inget kvalheat" : "Semifinal, no qualifying heat")}
                </td>
                <td>
                  <strong>P{day.standing}</strong>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </>
  );
}
