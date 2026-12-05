import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { KitBlueprint } from "@/components/ui/KitBlueprint";
import { kitPages } from "@/content/community";

export const metadata: Metadata = {
  title: "Kindling Kits",
  description:
    "Build-at-home engineering activities from Fremont High Robotics.",
};

export default function KitsPage() {
  return (
    <>
      <PageHero
        eyebrow="Community"
        title="Kindling Kits"
        lede="Build an engineering project with inexpensive, mostly recyclable materials. Explore energy, flight, or sound at the kitchen table."
      />
      <Section heading="Choose an activity">
        <div className="grid gap-8 md:grid-cols-3">
          {kitPages.map((kit) => (
            <article key={kit.slug}>
              <KitBlueprint kind={kit.blueprint} className="aspect-[5/3]" />
              <p className="label mt-4">{kit.teaches}</p>
              <h3 className="mt-2">{kit.title}</h3>
              <p className="mt-2 text-steel">{kit.summary}</p>
              <ButtonLink href={kit.href} variant="secondary" withArrow>
                Open {kit.title} guide
              </ButtonLink>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
