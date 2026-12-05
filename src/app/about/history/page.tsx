import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Photo } from "@/components/ui/Photo";
import { Section } from "@/components/ui/Section";
import { historyIntro, historyPhotos, seasons } from "@/content/about/history";

export const metadata: Metadata = {
  title: "Team History",
  description:
    "Seventeen seasons of awards and student leadership at Fremont High Robotics.",
};

export default function HistoryPage() {
  return (
    <>
      <PageHero
        eyebrow="Team"
        title="Firebots through the years"
        lede="From ten students called the Grinders in 2010 to five competition teams at Fremont High."
      />
      <Section heading="Season index">
        <nav aria-label="Season index">
          <ul className="mb-8 grid grid-cols-2 gap-px bg-rule ring-1 ring-rule sm:grid-cols-4 lg:grid-cols-6">
            {seasons.map(({ season }) => (
              <li key={season}>
                <a
                  href={"#season-" + season.slice(0, 4)}
                  className="flex min-h-11 items-center justify-center bg-paper px-2 text-sm font-semibold tabular-nums hover:bg-panel"
                >
                  {season.replace(" - ", "–")}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        {seasons.map(({ season, awards, leadership }) => (
          <article
            key={season}
            id={"season-" + season.slice(0, 4)}
            className="split border-t border-rule py-6"
          >
            <h3 className="tabular-nums">{season.replace(" - ", "–")}</h3>
            <div>
              {!!awards?.length && (
                <details className="disclosure">
                  <summary>Awards and results</summary>
                  <div>
                    <dl className="space-y-3">
                      {awards.map(({ event, results }) => (
                        <div key={event}>
                          <dt className="font-semibold">{event}</dt>
                          <dd className="text-steel">{results.join(" · ")}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </details>
              )}
              {!!leadership?.length && (
                <details className="disclosure">
                  <summary>Student leadership</summary>
                  <div>
                    <dl className="space-y-3">
                      {leadership.map(({ role, name }) => (
                        <div key={role + name}>
                          <dt className="font-semibold">{role}</dt>
                          <dd className="text-steel">{name}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </details>
              )}
              {!awards?.length && !leadership?.length && (
                <p className="text-steel">
                  This season has no archived results or roster.
                </p>
              )}
            </div>
          </article>
        ))}
      </Section>
      <Section heading="How the team grew">
        <div className="grid gap-6 sm:grid-cols-3">
          {historyIntro.map((entry) => (
            <div key={entry.year} className="panel">
              <p className="label">{entry.year}</p>
              <h3 className="mt-2">{entry.title}</h3>
              <p className="mt-2 text-steel">{entry.body}</p>
            </div>
          ))}
        </div>
        <div className="split mt-8">
          {historyPhotos.map((photo) => (
            <Photo key={photo.src} {...photo} caption={photo.alt} />
          ))}
        </div>
      </Section>
    </>
  );
}
