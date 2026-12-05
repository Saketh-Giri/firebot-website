import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { LinkedRow } from "@/components/ui/LinkedRow";
import { ProgramIndex } from "@/components/site/ProgramIndex";
import { paths } from "@/content/paths";

export const metadata: Metadata = {
  title: "Programs",
  description:
    "Explore FRC, FTC, Business, and Marketing at Fremont High Robotics.",
};

export default function ProgramsIndexPage() {
  return (
    <>
      <PageHero
        eyebrow="Fremont High Robotics"
        title="Programs"
        lede="New members start in FTC and can explore technical, business, marketing, and outreach roles."
      />
      <Section heading="Competition and support programs">
        <ProgramIndex />
      </Section>
      <Section heading="Mentorship">
        <LinkedRow
          href={paths.outreach.fll}
          title="FIRST LEGO League"
          detail="Founding and coaching younger FIRST teams in Sunnyvale."
        />
      </Section>
    </>
  );
}
