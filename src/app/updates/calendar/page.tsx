import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/content/site";
import { paths } from "@/content/paths";
import { season } from "@/content/season";

export const metadata: Metadata = {
  title: "Calendar",
  description:
    "Public dates, competitions, and the season schedule for Fremont High Robotics.",
};
export const revalidate = 3600;

const rhythm = [
  {
    when: "August–September",
    title: "Tryouts",
    body: "Sign up for tryout emails. New members start on an FTC team.",
  },
  {
    when: "Fall and winter",
    title: "FTC season",
    body: "FTC teams compete at league meets and qualifiers. FRC members train and prototype.",
  },
  {
    when: "January",
    title: "FRC kickoff",
    body: "FIRST reveals the game and build season starts.",
  },
  {
    when: "February–April",
    title: "Competitions",
    body: "Teams compete at district events and can qualify for the state and world championships.",
  },
  {
    when: "May–July",
    title: "Offseason",
    body: "Outreach, FLL coaching, summer bootcamps, and shop upgrades.",
  },
];

function EventList({
  events,
}: {
  events: Array<(typeof season.calendar.events)[number]>;
}) {
  return (
    <ul className="ruled">
      {events.map((event) => (
        <li key={event.title} className="grid gap-x-5 sm:grid-cols-[13rem_1fr]">
          <div>
            <time dateTime={event.start} className="label">
              {event.when}
            </time>
          </div>
          <div>
            <h3>{event.title}</h3>
            <p>{event.detail}</p>
            <ButtonLink href={event.href} variant="secondary" withArrow>
              {event.title} details
            </ButtonLink>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function CalendarPage() {
  const today = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Los_Angeles",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
  const upcoming = season.calendar.events.filter((event) => event.end >= today);
  const archive = season.calendar.events
    .filter((event) => event.end < today)
    .reverse();
  return (
    <>
      <PageHero
        eyebrow="Updates"
        title="Calendar"
        lede="Public competitions, season milestones, and tryout information."
      />
      <Section heading="Upcoming dates">
        {season.calendar.embedSrc && (
          <iframe
            title="Firebots team calendar"
            className="mb-6 w-full"
            height="560"
            src={season.calendar.embedSrc}
            loading="lazy"
          />
        )}
        {upcoming.length ? (
          <EventList events={upcoming} />
        ) : (
          <p className="text-steel">No public dates are scheduled.</p>
        )}
        <p className="mt-5 text-steel">
          For shop hours or the team calendar, email{" "}
          <a className="text-link break-words" href={"mailto:" + site.email}>
            {site.email}
          </a>
          .
        </p>
      </Section>
      {archive.length > 0 && (
        <Section heading="Past dates">
          <EventList events={archive} />
        </Section>
      )}
      <Section heading="How a season runs">
        <ol className="ruled">
          {rhythm.map((entry) => (
            <li key={entry.title}>
              <span className="label">{entry.when}</span>
              <h3 className="mt-1">{entry.title}</h3>
              <p>{entry.body}</p>
            </li>
          ))}
        </ol>
        <div className="actions">
          <ButtonLink href={paths.join}>Join the team</ButtonLink>
          <ButtonLink href={paths.outreach.events} variant="secondary">
            Past outreach events
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
