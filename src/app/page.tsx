import { ArrowUpRight, Trophy } from "lucide-react";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { Section } from "@/components/ui/Section";
import { ProgramIndex } from "@/components/site/ProgramIndex";
import { LinkedRow } from "@/components/ui/LinkedRow";
import { heroLede } from "@/content/home";
import { frc2026, season } from "@/content/season";
import { communityImpact } from "@/content/community";
import { mentorship } from "@/content/outreach/fll";
import { tiers } from "@/content/sponsors";
import { paths } from "@/content/paths";

export default function Home() {
  const outreach = communityImpact.gallery.wide;
  return (
    <>
      <section className="container-page home-hero">
        <div className="home-intro">
          <p className="label">
            <span className="label-rule" />{" "}
            <span className="desktop-label">FIRST Robotics Competition</span>
            <span className="phone-label">FRC Team 3501</span>
          </p>
          <h1>
            Firebots<span> 3501</span>
          </h1>
          <p className="home-lede">{heroLede}</p>
          <div className="actions">
            <ButtonLink href={paths.join} withArrow>
              Join the team
            </ButtonLink>
            <ButtonLink href={paths.programs.index} variant="secondary">
              Explore programs
            </ButtonLink>
          </div>
        </div>
        <Photo
          src="/images/team-gallery/23-dsc-0108-nef.jpg"
          alt="Firebots students gathered under the Team 3501 banner in their pit"
          caption="The Firebots pit at the 2019 Valencia Regional."
          credit="Team archive"
          className="lead-photo"
          sizes="(min-width: 1408px) 740px, (min-width: 800px) 54vw, (min-width: 640px) calc(100vw - 64px), calc(100vw - 40px)"
          priority
        />
      </section>
      <section className="container-page result-strip">
        <div className="award-symbol">
          <Trophy aria-hidden size={31} />
        </div>
        <div>
          <p className="label">2026 FRC season</p>
          <h2>Excellence in Engineering</h2>
          <p>FIRST Championship · Galileo Division · April 29–May 2, 2026</p>
        </div>
        <div className="result-links">
          <Link href={paths.programs.frc + "#results"}>
            See the season results <ArrowUpRight size={16} />
          </Link>
          <a href={frc2026.source.href}>The Blue Alliance</a>
        </div>
      </section>
      <Section
        eyebrow="Programs"
        heading="Find your place on the team"
        lede="New members start on one of four FTC teams. Build a robot, work with sponsors, or tell the team’s story."
      >
        <ProgramIndex />
      </Section>
      <Section eyebrow="Community" heading="Robotics beyond the shop">
        <div className="split">
          <Photo
            {...outreach}
            caption="An outdoor robot demonstration during the 2021–22 outreach season."
          />
          <div>
            <LinkedRow
              href={paths.outreach.fll}
              title="FLL mentorship"
              detail={`${mentorship.teams} FIRST LEGO League teams mentored since ${mentorship.since}.`}
            />
            <LinkedRow
              href={paths.community.tutors}
              title="Torchbearing Tutors"
              detail="Teach hands-on STEAM lessons at Sunnyvale afterschool programs."
            />
            <LinkedRow
              href={paths.community.kits}
              title="Kindling Kits"
              detail="Bring an engineering project to the kitchen table."
            />
          </div>
        </div>
      </Section>
      <Section eyebrow="Sponsors" heading="With thanks to our supporters">
        <div className="credits">
          {tiers
            .filter((t) => t.name === "Diamond" || t.name === "Platinum")
            .map((t) => (
              <div key={t.name}>
                <p className="label">{t.name}</p>
                {t.members.map((m) => (
                  <h3 key={m}>{m}</h3>
                ))}
              </div>
            ))}
        </div>
        <div className="actions">
          <ButtonLink href={paths.sponsors}>All partners</ButtonLink>
          <ButtonLink variant="secondary" href="/sponsors#benefits">
            Sponsorship benefits
          </ButtonLink>
          <ButtonLink variant="secondary" href={season.donate.href}>
            Donate
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
