import { notFound } from "next/navigation";
import Link from "next/link";
import { SiteShell } from "@/components/layout/SiteShell";
import {
  Button,
  PageHero,
  Section,
  SectionHeading,
} from "@/components/ui";
import {
  getRelatedServices,
  getServiceBySlug,
  getServiceSlugs,
} from "@/data/services";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getServiceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service" };
  return {
    title: service.title,
    description: service.shortDescription,
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const related = getRelatedServices(service.slug, 3);

  return (
    <SiteShell>
      <PageHero
        eyebrow="Service"
        title={service.title}
        description={service.shortDescription}
        image={service.image}
        imageAlt={service.imageAlt}
        ctas={[
          { label: "Request consultation", href: "/contact", variant: "accent" },
          { label: "All services", href: "/services", variant: "secondary" },
        ]}
      />

      <Section tone="light">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <SectionHeading
              eyebrow="Overview"
              title={`How ${service.shortTitle} supports your facility.`}
            />
            <div className="mt-8 space-y-8 text-body-lg text-ink-600">
              {service.body.map((block) =>
                typeof block === "string" ? (
                  <p key={block.slice(0, 48)}>{block}</p>
                ) : (
                  <div key={block.heading}>
                    <h2 className="text-display-sm text-ink-950">
                      {block.heading}
                    </h2>
                    <div className="mt-4 space-y-4">
                      {block.paragraphs.map((paragraph) => (
                        <p key={paragraph.slice(0, 48)}>{paragraph}</p>
                      ))}
                    </div>
                  </div>
                ),
              )}
            </div>
          </div>
          <aside className="border border-ink-950/10 bg-offwhite-50 p-6 lg:col-span-4 lg:p-8">
            <p className="text-label text-ink-500">Engage</p>
            <p className="mt-4 text-display-sm text-ink-950">
              Ready to evaluate this upgrade?
            </p>
            <p className="mt-3 text-body text-ink-600">
              Start with a no-cost walkthrough. RLE will map incentives and a
              project path around your existing conditions.
            </p>
            <Button href="/contact" variant="accent" className="mt-8 w-full">
              Contact us today to learn more
            </Button>
          </aside>
        </div>
      </Section>

      <Section tone="muted">
        <SectionHeading
          eyebrow="More services"
          title="Complementary capabilities."
          description="Comprehensive projects often combine multiple measures for stronger incentives and ROI."
        />
        <ul className="mt-12 divide-y divide-ink-950/10 border-y border-ink-950/10">
          {related.map((item) => (
            <li key={item.slug}>
              <Link
                href={item.href}
                className="flex flex-col gap-2 py-5 transition-colors hover:text-rle-cyan-dark sm:flex-row sm:items-baseline sm:justify-between"
              >
                <span className="text-display-sm text-ink-950">{item.title}</span>
                <span className="text-body-sm text-ink-500 sm:max-w-md sm:text-right">
                  {item.shortDescription}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="carbon">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            tone="dark"
            eyebrow="Next step"
            title="Let’s scope the right measures for your sites."
          />
          <Button href="/contact" variant="primary" size="lg">
            Request consultation
          </Button>
        </div>
      </Section>
    </SiteShell>
  );
}
