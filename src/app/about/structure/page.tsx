import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import {
  orgChart,
  orgIntro,
  coreValues,
  aboutFirst,
  structurePhotos,
  technicalSubteams,
  nonTechnicalSubteams,
} from "@/content/about/structure";

export const metadata: Metadata = {
  title: "Structure & Values",
  description:
    "How student leads, mentors, and teams work together at Fremont High Robotics.",
};

export default function StructurePage() {
  return (
    <>
      <PageHero
        eyebrow="Team"
        title="Structure & values"
        lede={orgIntro}
        image={structurePhotos.shop}
        caption="Firebots students working in the shop."
      />
      <Section heading="How we’re organized">
        <div className="mb-6">
          <h3>{orgChart.root.name}</h3>
          <p className="text-steel">{orgChart.root.detail}</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          {orgChart.branches.map((branch) => (
            <article className="panel" key={branch.name}>
              <p className="label">{branch.badge}</p>
              <h3 className="mt-2">
                {branch.href ? (
                  <Link className="text-link" href={branch.href}>
                    {branch.name}
                  </Link>
                ) : (
                  branch.name
                )}
              </h3>
              <p className="mt-2 text-steel">{branch.detail}</p>
              <ul className="ruled mt-5">
                {branch.children.map((child) => (
                  <li key={child.name}>
                    {child.href ? (
                      <Link className="text-link" href={child.href}>
                        {child.name}
                      </Link>
                    ) : (
                      <strong>{child.name}</strong>
                    )}
                    <p>{child.detail}</p>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Section>
      <Section heading="Roles across the teams">
        <div className="split">
          {[
            { title: "Technical", roles: technicalSubteams },
            { title: "Non-technical", roles: nonTechnicalSubteams },
          ].map(({ title, roles }) => (
            <div key={title}>
              <h3 className="mb-4">{title}</h3>
              <dl className="ruled">
                {roles.map(({ name, note }) => (
                  <div key={name}>
                    <dt className="font-semibold">{name}</dt>
                    <dd className="text-steel">{note}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </Section>
      <Section heading="Our core values">
        <ul className="ruled">
          {coreValues.map((value) => (
            <li key={value.name}>
              <h3>{value.name}</h3>
              <ul className="prose-list mt-3 text-steel">
                {value.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Section>
      <Section heading="What is FIRST?" lede={aboutFirst.summary}>
        <h3>{aboutFirst.programsHeading}</h3>
        <ul className="ruled mt-4">
          {aboutFirst.programs.map((program) => (
            <li key={program.abbr}>
              <strong>
                {program.abbr} · {program.name}
              </strong>
              <p>{program.grades}</p>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
