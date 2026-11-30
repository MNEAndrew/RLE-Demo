import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { projectShowcases } from "@/data/projects";

export function FeaturedProjects() {
  const projects = projectShowcases.slice(0, 3);

  return (
    <Section id="projects" tone="muted" containerWidth="wide">
      <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <div className="mb-5 flex items-center gap-3">
            <span className="accent-mark" aria-hidden />
            <span className="text-label text-ink-500">Environments</span>
          </div>
          <h2 className="text-display-lg text-balance text-ink-950">
            Facilities engineered for performance.
          </h2>
          <p className="mt-5 text-body-lg text-ink-600">
            Commercial and industrial environments that reflect the scale of
            work RLE supports—lighting, mechanical, and controls upgrades
            tailored to existing conditions.
          </p>
        </div>
        <Button href="/showcase" variant="inverse" size="md" className="shrink-0">
          View facility showcase
        </Button>
      </Reveal>

      <div className="mt-14 grid gap-px bg-ink-950/10 md:grid-cols-3">
        {projects.map((project, index) => (
          <Reveal key={project.id} delay={0.06 * index}>
            <article className="group relative bg-carbon-900">
              <div className="media-frame aspect-[4/5] min-h-[18rem]">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  className="object-cover transition-transform duration-[700ms] ease-[var(--ease-out-quart)] group-hover:scale-[1.03]"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-carbon-950/85 via-carbon-950/20 to-transparent"
                  aria-hidden
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                <h3 className="text-display-sm text-white">{project.title}</h3>
                <p className="mt-3 text-body-sm text-ink-300">
                  {project.description}
                </p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
