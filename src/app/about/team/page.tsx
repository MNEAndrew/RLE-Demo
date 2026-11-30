import Image from "next/image";
import { SiteShell } from "@/components/layout/SiteShell";
import { CoopSpotlight } from "@/components/team/CoopSpotlight";
import {
  Button,
  PageHero,
  Section,
  SectionHeading,
} from "@/components/ui";
import { getStaffByDepartment, staffDepartments } from "@/data/team";

export const metadata = {
  title: "Team",
  description:
    "Meet the Resource Lighting & Energy team across operations, project management, sales, and engineering—plus CO-OP spotlight.",
};

export default function TeamPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Team"
        title="The people behind every project."
        description="Directors, project managers, engineers, and business development professionals with deep energy-conservation experience."
        image="/media/engineer.jpg"
        imageAlt="Engineer reviewing facility systems"
        compact
        ctas={[
          {
            label: "Leadership",
            href: "/about/leadership",
            variant: "secondary",
          },
          { label: "Contact us", href: "/contact", variant: "accent" },
        ]}
      />

      {staffDepartments.map((department, deptIndex) => {
        const members = getStaffByDepartment(department);
        if (members.length === 0) return null;

        return (
          <Section
            key={department}
            tone={deptIndex % 2 === 0 ? "light" : "muted"}
          >
            <SectionHeading eyebrow="Department" title={department} />

            <ul className="mt-12 grid gap-0 border border-ink-950/10 md:grid-cols-2">
              {members.map((member, index) => (
                <li
                  key={member.name}
                  className={
                    index % 2 === 1
                      ? "border-t border-ink-950/10 md:border-l"
                      : "border-t border-ink-950/10 first:border-t-0 md:odd:border-t md:[&:nth-child(2)]:border-t-0"
                  }
                >
                  <article className="grid h-full gap-0 sm:grid-cols-[13rem_1fr] lg:grid-cols-[15rem_1fr]">
                    <div className="relative min-h-[14rem] bg-carbon-800 sm:min-h-full">
                      <Image
                        src={member.image}
                        alt={`Portrait of ${member.name}`}
                        fill
                        className="object-cover object-top"
                        sizes="(max-width: 640px) 100vw, 240px"
                      />
                    </div>
                    <div className="flex flex-col p-6 md:p-8">
                      <h3 className="text-display-sm text-ink-950">
                        {member.name}
                      </h3>
                      <p className="mt-2 text-label text-rle-cyan-dark">
                        {member.role}
                      </p>
                      <div className="mt-4 space-y-3 text-body-sm text-ink-600">
                        {member.bio.map((paragraph) => (
                          <p key={paragraph.slice(0, 36)}>{paragraph}</p>
                        ))}
                      </div>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          </Section>
        );
      })}

      <CoopSpotlight />

      <Section tone="carbon">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            tone="dark"
            eyebrow="Careers"
            title="Join Our Team!"
            description="We’re always on the lookout for great talent to add to our team. Contact us today for available career opportunities."
          />
          <Button href="/contact" variant="accent" size="lg">
            Contact us today
          </Button>
        </div>
      </Section>
    </SiteShell>
  );
}
