import type { Metadata } from "next";
import { Gallery } from "@/components/ui/Gallery";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { albums } from "@/content/updates/media";

export const metadata: Metadata = {
  title: "Team Gallery",
  description:
    "Photos from Fremont High Robotics competitions, build seasons, and outreach.",
};

export default function TeamGalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Updates"
        title="Team gallery"
        lede="Browse 30 cover photos from competitions, build seasons, and outreach going back to 2014."
      />
      <Section>
        <Gallery items={albums} />
      </Section>
    </>
  );
}
