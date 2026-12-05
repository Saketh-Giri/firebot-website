import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { LinkedRow } from "@/components/ui/LinkedRow";
import { newsletterYears } from "@/content/updates/media";

export const metadata: Metadata = {
  title: "Newsletters",
  description: "Read dated issues of FHS Robotics Rewind in the PDF archive.",
};

export default function NewslettersPage() {
  return (
    <>
      <PageHero
        eyebrow="Updates"
        title="Robotics Rewind"
        lede="The Fremont High Robotics newsletter archive."
      />
      {newsletterYears.map(({ year, issues }) => (
        <Section key={year} heading={year.replace(" - ", "–")}>
          {issues.map((issue) => (
            <LinkedRow
              key={issue.file}
              href={issue.file}
              image={issue.cover}
              meta={issue.date}
              title={issue.volume}
              detail="Rewind newsletter · PDF"
            />
          ))}
        </Section>
      ))}
    </>
  );
}
