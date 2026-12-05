import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Photo } from "@/components/ui/Photo";
import { Gallery } from "@/components/ui/Gallery";
import { ButtonLink } from "@/components/ui/Button";
import { fll, fllTeams } from "@/content/outreach/fll";
import { previousEvents, previousEventsIntro } from "@/content/outreach/events";

export const metadata: Metadata = {
  title: "FLL Mentorship",
  description: fll.lede,
};

export default function FllPage() {
  return (
    <>
      <PageHero
        eyebrow="Community"
        title="FIRST LEGO League mentorship"
        lede={fll.lede}
        image={fll.images.photo}
        caption="Sunnyvale students at an FLL competition."
      >
        <ButtonLink href="#previous-events" variant="secondary" withArrow>
          Previous outreach events
        </ButtonLink>
      </PageHero>
      <Section heading="How FIRST LEGO League works">
        <ul className="grid gap-6 md:grid-cols-3">
          {fll.pillars.map((pillar) => (
            <li key={pillar.title} className="panel">
              <h3>{pillar.title}</h3>
              <p className="mt-3 text-steel">{pillar.body}</p>
            </li>
          ))}
        </ul>
        <div className="split mt-8">
          {fll.divisions.map((division) => (
            <article
              key={division.name}
              className="flex flex-wrap items-center gap-4 border-t border-rule pt-4"
            >
              <Image
                src={division.image}
                alt=""
                width={90}
                height={90}
                className="size-[90px] object-contain"
              />
              <div className="min-w-0 flex-[1_1_11rem]">
                <p className="label">{division.ages}</p>
                <h3>{division.name}</h3>
                <p className="mt-2 text-steel">{division.body}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>
      <Section eyebrow={fll.historyHeading} heading="Mentorship in Sunnyvale">
        <div className="split">
          <p className="text-steel">{fll.history}</p>
          <Photo
            src={fll.images.history}
            alt="A mentored LEGO League team"
            caption="From the Firebots mentorship archive."
          />
        </div>
      </Section>
      <Section heading="Mentored teams and awards">
        <ul className="ruled">
          {fllTeams.map((team) => (
            <li key={team.name}>
              <h3>{team.name}</h3>
              {team.awards.length > 0 && (
                <dl className="mt-3 space-y-2">
                  {team.awards.map((award) => (
                    <div key={award.event}>
                      <dt className="font-semibold">{award.event}</dt>
                      <dd className="text-steel">{award.result}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </li>
          ))}
        </ul>
      </Section>
      <Section heading="FLL support video series" lede={fll.videoSeries}>
        <ul className="prose-list">
          {fll.videoSections.map((topic) => (
            <li key={topic}>{topic}</li>
          ))}
        </ul>
      </Section>
      <Section
        id="previous-events"
        heading="Previous events"
        lede={previousEventsIntro}
      >
        <Gallery items={previousEvents} />
      </Section>
    </>
  );
}
