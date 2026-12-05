import type { Metadata } from "next";
import { ContactForm } from "@/components/site/ContactForm";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Fremont High Robotics about tryouts, sponsorship, or demonstrations.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Fremont High Robotics"
        title="Contact us"
        lede="Ask us about tryouts, sponsorship, or bringing a robot demonstration to your event."
      />
      <Section>
        <div className="split">
          <div className="space-y-6">
            <div>
              <h2>Email</h2>
              <a
                className="text-link inline-flex min-h-11 items-center break-all"
                href={"mailto:" + site.email}
              >
                {site.email}
              </a>
            </div>
            <div>
              <h2>Address</h2>
              <p className="mt-2 text-steel">{site.address}</p>
            </div>
            <div>
              <h2>Social media</h2>
              <ul className="mt-2">
                {site.socials.map((social) => (
                  <li key={social.href}>
                    <a
                      className="text-link inline-flex min-h-11 items-center"
                      href={social.href}
                    >
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="panel">
            <h2>Send a message</h2>
            <p className="mt-3 mb-6 text-steel">
              If email delivery is unavailable, you can finish sending the
              message in your email app.
            </p>
            <ContactForm />
          </div>
        </div>
      </Section>
    </>
  );
}
