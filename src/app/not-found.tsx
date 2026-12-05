import { PageHero } from "@/components/ui/PageHero";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <PageHero
      eyebrow="404"
      title="Page not found"
      lede="Find your way back to Firebots or get in touch with the team."
    >
      <ButtonLink href="/" withArrow>
        Home
      </ButtonLink>
      <ButtonLink href="/contact" variant="secondary">
        Contact
      </ButtonLink>
    </PageHero>
  );
}
