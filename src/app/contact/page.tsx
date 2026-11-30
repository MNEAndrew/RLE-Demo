import { SiteShell } from "@/components/layout/SiteShell";
import { ContactForm } from "@/components/contact/ContactForm";
import {
  PageHero,
  Section,
  SectionHeading,
} from "@/components/ui";
import { contactPage } from "@/data/contact";
import { companyContact } from "@/data/navigation";
import { site } from "@/data/site";

export const metadata = {
  title: "Contact",
  description:
    "Contact Resource Lighting & Energy to schedule a no-cost energy audit or speak with a consultant at (844) 571-2667.",
};

export default function ContactPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Contact"
        title={contactPage.headline}
        description={contactPage.intro.join(" ")}
        image={contactPage.heroImage}
        imageAlt="Professional collaboration environment"
        compact
      />

      <Section tone="light">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="Reach us"
              title="Speak with a consultant"
              description="For live inquiries, call or email RLE directly. The form on this page is a demonstration only."
            />
            <dl className="mt-10 divide-y divide-ink-950/10 border-y border-ink-950/10">
              <div className="py-5">
                <dt className="text-label text-ink-500">Phone</dt>
                <dd className="mt-2">
                  <a
                    href={companyContact.phoneHref}
                    className="text-display-sm text-ink-950 transition-colors hover:text-rle-cyan-dark"
                  >
                    {companyContact.phoneDisplay}
                  </a>
                </dd>
              </div>
              <div className="py-5">
                <dt className="text-label text-ink-500">Email</dt>
                <dd className="mt-2">
                  <a
                    href={`mailto:${companyContact.email}`}
                    className="text-body-lg text-ink-950 transition-colors hover:text-rle-cyan-dark"
                  >
                    {companyContact.email}
                  </a>
                </dd>
              </div>
              <div className="py-5">
                <dt className="text-label text-ink-500">Offices</dt>
                <dd className="mt-3 space-y-4 text-body text-ink-600">
                  {site.locations.map((loc) => (
                    <p key={loc.label}>
                      <span className="font-semibold text-ink-950">
                        {loc.label}
                      </span>
                      <br />
                      {loc.address}
                      <br />
                      {loc.cityStateZip}
                    </p>
                  ))}
                </dd>
              </div>
              <div className="py-5">
                <dt className="text-label text-ink-500">LinkedIn</dt>
                <dd className="mt-2">
                  <a
                    href={companyContact.linkedIn}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-body text-ink-950 transition-colors hover:text-rle-cyan-dark"
                  >
                    Resource Lighting & Energy, Inc.
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-8">
            <ContactForm />
          </div>
        </div>
      </Section>
    </SiteShell>
  );
}
