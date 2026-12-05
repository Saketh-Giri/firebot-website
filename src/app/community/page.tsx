import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { LinkedRow } from "@/components/ui/LinkedRow";
import { Section } from "@/components/ui/Section";
import { Photo } from "@/components/ui/Photo";
import { communityImpact as impact } from "@/content/community";
import { paths } from "@/content/paths";

export const metadata: Metadata = {
  title: "Community Impact",
  description: impact.mission,
};

export default function CommunityPage() {
  return (
    <>
      <PageHero
        eyebrow="Community"
        title="Community impact"
        lede={impact.mission}
        image={impact.gallery.wide.src}
        caption={impact.gallery.wide.alt}
      />
      <Section heading="Programs in the community">
        <LinkedRow
          href={paths.community.tutors}
          title="Torchbearing Tutors"
          detail="Hands-on STEAM lessons at Sunnyvale afterschool programs."
        />
        <LinkedRow
          href={paths.community.kits}
          title="Kindling Kits"
          detail="Engineering activities to build at home."
        />
        <LinkedRow
          href={paths.outreach.fll}
          title="FLL mentorship"
          detail="Coaching FIRST LEGO League teams."
        />
        <LinkedRow
          href={paths.outreach.events}
          title="Previous outreach events"
          detail="Browse archived outreach recaps."
        />
      </Section>
      <Section heading="Four-year impact plan" lede={impact.roadmapIntro}>
        <div className="grid gap-6 sm:grid-cols-2">
          {impact.roadmapStages.map((stage) => (
            <article key={stage.label} className="panel">
              <p className="label">{stage.label} goals</p>
              <h3 className="mt-2">{stage.title}</h3>
              <ul className="prose-list mt-3 text-steel">
                {stage.goals.map((goal) => (
                  <li key={goal}>{goal}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="split mt-8">
          {impact.gallery.pair.map((photo) => (
            <Photo key={photo.src} {...photo} caption={photo.alt} />
          ))}
        </div>
      </Section>
    </>
  );
}
