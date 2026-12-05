import Image from "next/image";
import type { ReactNode } from "react";
import { PageHero } from "@/components/ui/PageHero";
import { Photo } from "@/components/ui/Photo";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { LinkedRow } from "@/components/ui/LinkedRow";
import { paths } from "@/content/paths";
import { ftc2025 } from "@/content/season";
import type { Program } from "@/content/programs";

export function ProgramPage({
  program,
  results,
}: {
  program: Program;
  results?: ReactNode;
}) {
  const lead = program.sections[0];
  const isFrc = program.slug === "frc";
  const related =
    program.slug === "business"
      ? [
          { href: paths.sponsors, title: "Sponsorship" },
          { href: paths.updates.newsletters, title: "Newsletter archive" },
        ]
      : program.slug === "marketing"
        ? [
            { href: paths.updates.gallery, title: "Team gallery" },
            { href: paths.community.index, title: "Community impact" },
          ]
        : [];
  return (
    <>
      <PageHero
        eyebrow={
          isFrc
            ? "FIRST Robotics Competition"
            : program.teams
              ? "Programs · FTC"
              : "Programs"
        }
        title={isFrc ? "Team 3501 Firebots" : program.title}
        lede={program.short}
        image={program.cover}
        caption={lead.imageAlt}
        preloadImage={isFrc}
      >
        <ButtonLink href={isFrc ? "#results" : paths.join} withArrow>
          {isFrc ? "2026 results" : "Join the team"}
        </ButtonLink>
        {isFrc && (
          <ButtonLink href={paths.join} variant="secondary">
            Join the team
          </ButtonLink>
        )}
      </PageHero>
      {results}
      {program.teams && (
        <Section heading="Meet the four FTC teams" lede={ftc2025.lede}>
          <p className="label mb-4">{ftc2025.heading}</p>
          <div className="grid gap-6 sm:grid-cols-2">
            {program.teams.map((team) => {
              const result = ftc2025.teams.find(
                (entry) => entry.number === team.number,
              );
              return (
                <article className="panel" key={team.number}>
                  <div className="flex items-center gap-4">
                    <Image
                      src={team.image}
                      alt=""
                      width={74}
                      height={74}
                      className="size-16 object-contain sm:size-[74px]"
                    />
                    <div>
                      <p className="label">Team {team.number}</p>
                      <h3>{team.name}</h3>
                    </div>
                  </div>
                  {result && (
                    <>
                      <p className="mt-4 font-semibold tabular-nums">
                        {result.record}
                      </p>
                      <p className="mt-2 text-steel">{result.result}</p>
                    </>
                  )}
                  {team.href && (
                    <ButtonLink
                      href={result?.href ?? team.href}
                      variant="secondary"
                      withArrow
                    >
                      {team.name} results
                    </ButtonLink>
                  )}
                </article>
              );
            })}
          </div>
        </Section>
      )}
      <Section
        heading={isFrc ? "From FTC to Firebots" : lead.heading}
        lede={lead.body}
      >
        {(program.logo || program.mascot) && (
          <div className="flex flex-wrap items-center gap-5">
            {program.logo && (
              <Image
                src={program.logo}
                alt={
                  isFrc ? "FIRST Robotics Competition" : "FIRST Tech Challenge"
                }
                width={112}
                height={90}
                className="h-[90px] w-28 object-contain"
              />
            )}
            {program.mascot && (
              <Image
                src={program.mascot}
                alt="Firebots mascot"
                width={90}
                height={90}
                className="size-[90px] object-contain"
              />
            )}
          </div>
        )}
      </Section>
      <Section heading={program.subteamsHeading}>
        <ul className="ruled">
          {program.subteams.map((team) => (
            <li className="flex items-center gap-4" key={team.name}>
              {team.image && (
                <Image
                  src={team.image}
                  alt=""
                  width={64}
                  height={64}
                  className="aspect-square h-auto w-16 max-w-[25%] shrink-0 object-contain"
                />
              )}
              <div className="min-w-0 flex-1 [overflow-wrap:anywhere]">
                <h3>{team.name}</h3>
                <p>{team.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>
      {program.sections.slice(1).map((entry) => (
        <Section key={entry.heading} heading={entry.heading}>
          <div className="split">
            <p className="max-w-prose text-steel">{entry.body}</p>
            {entry.image && (
              <Photo
                src={entry.image}
                alt={entry.imageAlt ?? ""}
                caption={entry.imageAlt}
              />
            )}
          </div>
        </Section>
      ))}
      {program.photos?.map((photo) => (
        <div className="container-page mb-8" key={photo.src}>
          <Photo {...photo} caption={photo.alt} className="max-w-2xl" />
        </div>
      ))}
      {!!related.length && (
        <Section heading="Explore their work">
          {related.map((link) => (
            <LinkedRow key={link.href} {...link} />
          ))}
        </Section>
      )}
    </>
  );
}
