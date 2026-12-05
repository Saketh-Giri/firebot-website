import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Photo } from "@/components/ui/Photo";
import { ButtonLink } from "@/components/ui/Button";
import { KitBlueprint } from "@/components/ui/KitBlueprint";
import { torchbearingTutors as tutors } from "@/content/community";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Torchbearing Tutors",
  description: tutors.intro,
};

export default function TutorsPage() {
  return (
    <>
      <PageHero
        eyebrow="Community"
        title="Torchbearing Tutors"
        lede={tutors.intro}
        image={tutors.photo.src}
        caption={tutors.photo.alt}
      >
        <ButtonLink
          href={"mailto:" + site.email + "?subject=Torchbearing%20Tutors"}
          withArrow
        >
          Ask about a lesson
        </ButtonLink>
      </PageHero>
      <Section heading={tutors.approachHeading}>
        <div className="split">
          <div className="space-y-4 text-steel">
            {tutors.approach.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <Photo
            src={tutors.heroPhoto}
            alt="Students work together around a small robot"
            caption="A hands-on robotics workshop."
          />
        </div>
      </Section>
      <Section heading={tutors.lessonsHeading}>
        <div className="grid gap-6 md:grid-cols-3">
          {tutors.lessons.map((lesson) => (
            <article key={lesson.name}>
              <KitBlueprint kind={lesson.blueprint} className="aspect-[5/3]" />
              <h3 className="mt-4">{lesson.name}</h3>
              <p className="mt-2 text-steel">{lesson.description}</p>
              {lesson.href && (
                <ButtonLink href={lesson.href} variant="secondary" withArrow>
                  Related activity guide
                </ButtonLink>
              )}
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
