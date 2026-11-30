import Image from "next/image";
import { SiteShell } from "@/components/layout/SiteShell";
import {
  Button,
  PageHero,
  Section,
  SectionHeading,
} from "@/components/ui";
import { managementTeam } from "@/data/team";

export const metadata = {
  title: "Leadership",
  description:
    "Meet RLE senior leadership—Jay Benson, President, and Nicholas Procko, CEO.",
};

export default function LeadershipPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Leadership"
        title="Senior leadership guiding every engagement."
        description="Decades of energy production, controls, and project delivery experience—focused on customer outcomes and incentive capture."
        image="/media/conference.jpg"
        imageAlt="Conference and collaboration environment"
        compact
        ctas={[
          { label: "Meet the team", href: "/about/team", variant: "secondary" },
          { label: "Contact", href: "/contact", variant: "accent" },
        ]}
      />

      <Section tone="light">
        <SectionHeading
          eyebrow="Management"
          title="President & CEO"
          description="Operational and strategic leadership across business development, engineering delivery, and client satisfaction."
        />

        <div className="mt-16 space-y-16">
          {managementTeam.map((member, index) => (
            <article
              key={member.name}
              className="grid gap-8 border border-ink-950/10 lg:grid-cols-12 lg:gap-0"
            >
              <div
                className={`relative min-h-[22rem] bg-carbon-800 lg:col-span-4 lg:min-h-[28rem] ${
                  index % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <Image
                  src={member.image}
                  alt={`Portrait of ${member.name}`}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
              </div>
              <div
                className={`flex flex-col justify-center p-8 md:p-10 lg:col-span-8 ${
                  index % 2 === 1
                    ? "lg:order-1 lg:border-r lg:border-ink-950/10"
                    : "lg:border-l lg:border-ink-950/10"
                }`}
              >
                <p className="text-label text-rle-cyan-dark">{member.role}</p>
                <h2 className="mt-3 text-display-md text-ink-950">
                  {member.name}
                </h2>
                <div className="mt-6 space-y-4 text-body text-ink-600">
                  {member.bio.map((paragraph) => (
                    <p key={paragraph.slice(0, 48)}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="carbon">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            tone="dark"
            eyebrow="Team"
            title="Experienced operators, engineers, and project leaders."
          />
          <Button href="/about/team" variant="primary" size="lg">
            View employee bios
          </Button>
        </div>
      </Section>
    </SiteShell>
  );
}
