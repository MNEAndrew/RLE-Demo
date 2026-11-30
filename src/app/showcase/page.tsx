import Image from "next/image";
import { SiteShell } from "@/components/layout/SiteShell";
import {
  Button,
  PageHero,
  Section,
  SectionHeading,
} from "@/components/ui";
import { projectShowcases } from "@/data/projects";

export const metadata = {
  title: "Showcase",
  description:
    "Facility photography representing commercial and industrial environments where RLE delivers energy efficiency upgrades.",
};

export default function ShowcasePage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Showcase"
        title="Environments built for performance."
        description="Photography from commercial and industrial facilities that reflects the scale of lighting, mechanical, and controls work RLE supports. Named case studies and savings figures are not listed in this demo."
        image="/media/collage-wide.jpg"
        imageAlt="Collage of commercial and industrial facility imagery"
        ctas={[
          { label: "Discuss a project", href: "/contact", variant: "accent" },
          { label: "Explore services", href: "/services", variant: "secondary" },
        ]}
      />

      <Section tone="muted" padding="compact">
        <p className="max-w-3xl text-body text-ink-600">
          <span className="font-semibold text-ink-950">Demo note:</span> Imagery
          is limited to available facility photography. Captions describe
          environment types and capabilities only—no fabricated client names,
          testimonials, or performance claims.
        </p>
      </Section>

      <Section tone="light">
        <SectionHeading
          eyebrow="Gallery"
          title="Commercial & industrial facility types."
        />

        <ul className="mt-14 grid gap-px bg-ink-950/10 sm:grid-cols-2 lg:grid-cols-3">
          {projectShowcases.map((project) => (
            <li key={project.id} className="bg-white">
              <article className="flex h-full flex-col">
                <div className="media-frame aspect-[4/3]">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                <div className="flex flex-1 flex-col border-t border-ink-950/10 p-6 md:p-8">
                  <p className="text-label text-ink-500">
                    {project.facilityType}
                  </p>
                  <h2 className="mt-3 text-display-sm text-ink-950">
                    {project.title}
                  </h2>
                  <p className="mt-3 text-body text-ink-600">
                    {project.description}
                  </p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="carbon">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            tone="dark"
            eyebrow="Next step"
            title="Talk through facilities like yours."
            description="Share your site conditions—RLE will outline a no-cost audit path and relevant upgrade options."
          />
          <Button href="/contact" variant="accent" size="lg">
            Request consultation
          </Button>
        </div>
      </Section>
    </SiteShell>
  );
}
