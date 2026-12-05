import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { site } from "@/content/site";
import { season } from "@/content/season";
import {
  additionalSeasonPartners,
  benefitTiers,
  benefits,
  pastSponsors,
  sponsorLogos,
  sponsorsIntro,
  tiers,
  whySponsor,
} from "@/content/sponsors";

export const metadata: Metadata = {
  title: "Sponsor Us",
  description:
    "Support tools, robot materials, safety equipment, and outreach at Fremont High Robotics.",
};

export default function SponsorPage() {
  return (
    <>
      <PageHero
        eyebrow="Sponsors"
        title="Sponsor the Firebots"
        lede={sponsorsIntro}
      >
        <ButtonLink href={season.donate.href} withArrow>
          Donate
        </ButtonLink>
        <ButtonLink href="#benefits" variant="secondary">
          Compare sponsorship levels
        </ButtonLink>
      </PageHero>
      <Section heading="Partners and supporters">
        <div className="credits mb-8">
          {tiers.slice(0, 2).map((tier) => (
            <div key={tier.name}>
              <p className="label">{tier.name}</p>
              {tier.members.map((name) => (
                <h3 key={name}>{name}</h3>
              ))}
            </div>
          ))}
        </div>
        <ul className="grid grid-cols-2 gap-px bg-rule ring-1 ring-rule sm:grid-cols-3 lg:grid-cols-5">
          {sponsorLogos.map((sponsor) => {
            const logo = (
              <Image
                src={sponsor.image}
                alt={sponsor.name}
                width={180}
                height={84}
                className="h-20 w-full object-contain"
              />
            );
            return (
              <li key={sponsor.name} className="min-w-0 bg-white">
                {sponsor.href ? (
                  <a
                    href={sponsor.href}
                    className="flex h-full items-center p-4 hover:bg-panel"
                  >
                    {logo}
                  </a>
                ) : (
                  <div className="flex h-full items-center p-4">{logo}</div>
                )}
              </li>
            );
          })}
        </ul>
        <p className="mt-5 text-steel">
          FIRST also listed {additionalSeasonPartners.join(", ")} as 2026 season
          partners.
        </p>
      </Section>
      <Section id="benefits" heading="Compare sponsorship benefits">
        <ul className="grid gap-4 lg:hidden">
          {tiers.map((tier) => (
            <li key={tier.name} className="panel">
              <h3>{tier.name}</h3>
              <p className="mt-2 font-semibold tabular-nums text-fire">
                {tier.range}
              </p>
              <ul className="prose-list mt-3 text-steel">
                {benefits
                  .filter((row) => row.tiers.some((name) => name === tier.name))
                  .map((row) => (
                    <li key={row.benefit}>{row.benefit}</li>
                  ))}
              </ul>
            </li>
          ))}
        </ul>
        <table className="results hidden lg:table">
          <caption>Sponsorship benefits by giving level</caption>
          <thead>
            <tr>
              <th scope="col">Benefit</th>
              {benefitTiers.map((tier) => (
                <th scope="col" key={tier}>
                  {tier}
                  <span className="block text-xs font-normal text-steel">
                    {tiers.find((entry) => entry.name === tier)?.range}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {benefits.map((row) => (
              <tr key={row.benefit}>
                <th scope="row">{row.benefit}</th>
                {benefitTiers.map((tier) => (
                  <td key={tier}>
                    {row.tiers.includes(tier) ? (
                      <>
                        <Check aria-hidden size={18} className="text-fire" />
                        <span className="sr-only">Included</span>
                      </>
                    ) : (
                      <>
                        <span aria-hidden>–</span>
                        <span className="sr-only">Unavailable</span>
                      </>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </Section>
      <Section heading={whySponsor.heading} lede={whySponsor.body}>
        <div className="split">
          <div>
            <h3>{whySponsor.fostersHeading.replace(/:$/, "")}</h3>
            <p className="mt-3 text-steel">{whySponsor.fosters.join(" · ")}</p>
          </div>
          <div>
            <h3>Ways to help</h3>
            <ul className="prose-list mt-3 text-steel">
              {whySponsor.supportTypes.map((type) => (
                <li key={type}>{type}</li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
      <Section id="giving" heading="Giving and matching gifts">
        <p className="max-w-prose text-steel">
          {season.donate.matching} For help, email{" "}
          <a
            className="text-link break-words"
            href={"mailto:" + season.donate.matchingContact}
          >
            {season.donate.matchingContact}
          </a>
          .
        </p>
        <div className="actions">
          <ButtonLink href={season.donate.href} withArrow>
            Give to the {season.label} campaign
          </ButtonLink>
          <ButtonLink
            href={
              "mailto:" + site.email + "?subject=Sponsoring%20Firebots%203501"
            }
            variant="secondary"
          >
            Talk sponsorship
          </ButtonLink>
        </div>
      </Section>
      <Section heading="Supporters by level">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {tiers.map((tier) => (
            <div key={tier.name} className="panel">
              <h3>{tier.name}</h3>
              <p className="my-2 text-sm text-fire">{tier.range}</p>
              {tier.members.length > 0 && (
                <ul className="space-y-1 text-steel">
                  {tier.members.map((member) => (
                    <li key={member}>{member}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </Section>
      <Section heading="Past sponsors">
        <dl className="ruled">
          {pastSponsors.map((sponsor) => (
            <div
              key={sponsor.name}
              className="flex flex-wrap justify-between gap-x-4"
            >
              <dt>{sponsor.name}</dt>
              <dd className="tabular-nums text-steel">{sponsor.years}</dd>
            </div>
          ))}
        </dl>
      </Section>
    </>
  );
}
