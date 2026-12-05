import type { Metadata } from "next";
import { Accordion } from "@/components/ui/Accordion";
import { ButtonLink } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { Photo } from "@/components/ui/Photo";
import { Section } from "@/components/ui/Section";
import {
  faqs,
  joinIntro,
  recruitment,
  recruitmentFlyer,
  subteamTags,
} from "@/content/join";
import { site } from "@/content/site";
import { paths } from "@/content/paths";

export const metadata: Metadata = {
  title: "Join the Team",
  description:
    "No experience required. Fremont High Robotics tryouts are typically in August and September.",
};

const steps = [
  {
    title: "Fill out the interest form",
    body: "When the form opens, tell us your grade and what you’re curious about. The team emails participants when tryout details are available.",
  },
  {
    title: "Come to tryouts",
    body: "Tryout details usually go out in August and September. We look for curiosity, dedication, and collaboration. No prior robotics experience is needed.",
  },
  {
    title: "Start on an FTC team",
    body: "New members join one of four FTC teams. Explore technical and non-technical roles and move between subteams during the season.",
    href: paths.programs.ftc,
    link: "Meet the FTC teams",
  },
  {
    title: "Build toward FRC",
    body: "As students gain experience in FTC, mentors may invite them to join Firebots, our FRC team.",
    href: paths.programs.frc,
    link: "Meet Team 3501",
  },
];

export default function JoinPage() {
  return (
    <>
      <PageHero
        eyebrow="Fremont High Robotics"
        title="Join the team"
        lede={
          <>
            <p>{joinIntro}</p>
            {!recruitment.formOpen && (
              <p className="mt-3">{recruitment.status}</p>
            )}
          </>
        }
      >
        {recruitment.formOpen ? (
          <>
            <ButtonLink href={site.interestForm} withArrow>
              Interest form
            </ButtonLink>
            <ButtonLink href={paths.contact} variant="secondary">
              Ask a question
            </ButtonLink>
          </>
        ) : (
          <>
            <ButtonLink href={paths.contact} withArrow>
              Ask about tryouts
            </ButtonLink>
            <ButtonLink href={site.interestForm} variant="secondary">
              2026–27 interest form (closed)
            </ButtonLink>
          </>
        )}
      </PageHero>
      <Section heading="From interest form to FRC">
        <div className="split">
          <ol className="ruled list-decimal pl-7 marker:font-semibold marker:text-fire">
            {steps.map((step) => (
              <li key={step.title} className="pl-2">
                <h3>{step.title}</h3>
                <p>{step.body}</p>
                {step.href && (
                  <ButtonLink href={step.href} variant="secondary" withArrow>
                    {step.link}
                  </ButtonLink>
                )}
              </li>
            ))}
          </ol>
          <div>
            <h3>What you can work on</h3>
            <p className="mt-2 mb-6 text-steel">{subteamTags.join(" · ")}</p>
            <Photo
              src={recruitmentFlyer}
              alt="Fremont High Robotics 2022–23 recruitment flyer"
              caption="Recruitment flyer from 2022–23. Contact the team for current tryout information."
              className="max-w-xs [--photo-fit:contain] [--photo-ratio:3/4]"
            />
          </div>
        </div>
      </Section>
      <Section heading="Tryout FAQs">
        <Accordion
          items={faqs.map((faq) => ({
            title: faq.question,
            content: faq.answer.map((answer) => (
              <p key={answer} className="text-steel">
                {answer}
              </p>
            )),
          }))}
        />
      </Section>
    </>
  );
}
