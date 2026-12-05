import { KitBlueprint } from "@/components/ui/KitBlueprint";
import { ButtonLink } from "@/components/ui/Button";
import { LinkedRow } from "@/components/ui/LinkedRow";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { kitInstructions, kitPages, type KitPage } from "@/content/community";
import { paths } from "@/content/paths";

export function KitPageView({ kit }: { kit: KitPage }) {
  const guide = kitInstructions[kit.slug];
  return (
    <>
      <PageHero
        eyebrow={"Kindling Kits · " + kit.teaches}
        title={kit.title}
        lede={kit.summary}
      >
        <ButtonLink href={paths.community.kits} variant="secondary">
          All Kindling Kits
        </ButtonLink>
      </PageHero>
      <Section heading="Build and test">
        <div className="split">
          <div>
            <h3>Materials</h3>
            <p className="mt-2 mb-6 text-steel">{guide.supplies}</p>
            <h3>Steps</h3>
            <ol className="mt-3 list-decimal space-y-3 pl-6 text-steel">
              {guide.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>
          <figure>
            <KitBlueprint kind={kit.blueprint} className="aspect-[5/3]" />
            <figcaption className="mt-3 text-sm text-steel">
              {guide.diagram}
            </figcaption>
          </figure>
        </div>
      </Section>
      {kit.activities.map((activity) => (
        <Section
          key={activity.heading}
          heading={activity.heading}
          lede={activity.body}
        >
          {activity.survey?.href && (
            <>
              <p className="text-steel">{activity.survey.body}</p>
              <ButtonLink
                href={activity.survey.href}
                variant="secondary"
                withArrow
              >
                {activity.survey.label}
              </ButtonLink>
            </>
          )}
        </Section>
      ))}
      <Section heading="More kits">
        {kitPages
          .filter((entry) => entry.slug !== kit.slug)
          .map((entry) => (
            <LinkedRow
              key={entry.slug}
              href={entry.href}
              title={entry.title}
              detail={entry.summary}
            />
          ))}
      </Section>
    </>
  );
}
