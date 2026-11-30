import Link from "next/link";
import { SiteShell } from "@/components/layout/SiteShell";
import {
  Button,
  PageHero,
  Section,
  SectionHeading,
} from "@/components/ui";
import { processPage } from "@/data/process";

export const metadata = {
  title: "Our Process",
  description:
    "How Resource Lighting & Energy identifies ECOs, analyzes efficiency opportunities, and delivers design/build installations—starting with a free facility walkthrough.",
};

export default function ProcessPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow={processPage.eyebrow}
        title={processPage.title}
        description={processPage.intro}
        image={processPage.heroImage}
        imageAlt="Facility systems and energy conservation process context"
        ctas={[
          {
            label: processPage.cta.label,
            href: processPage.cta.href,
            variant: "accent",
          },
          { label: "Explore services", href: "/services", variant: "secondary" },
        ]}
      />

      <Section tone="light">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Experience"
              title="Engineered for each facility’s conditions."
            />
            <div className="mt-8 space-y-5 text-body-lg text-ink-600">
              <p>{processPage.experienceCollective}</p>
              <p>{processPage.experienceCompany}</p>
            </div>
          </div>
          <aside className="border border-ink-950/10 bg-offwhite-50 p-8 lg:col-span-5">
            <p className="text-label text-ink-500">Free of charge</p>
            <p className="mt-4 text-display-sm text-ink-950">
              Initial facility walkthrough
            </p>
            <p className="mt-4 text-body text-ink-600">
              Interview and walk through of your facility—free of charge—with
              initial calculations estimating installed cost and savings.
            </p>
            <Button href="/contact" variant="inverse" className="mt-8 w-full">
              Request consultation
            </Button>
          </aside>
        </div>
      </Section>

      <Section tone="muted">
        <SectionHeading
          eyebrow="Expertise"
          title="Where RLE focuses delivery."
          description="Core capabilities that support comprehensive, incentive-aware energy projects."
        />
        <ul className="mt-12 divide-y divide-ink-950/10 border-y border-ink-950/10">
          {processPage.expertise.map((item) => (
            <li key={item.title}>
              {item.href ? (
                <Link
                  href={item.href}
                  className="flex items-center justify-between gap-6 py-5 text-display-sm text-ink-950 transition-colors hover:text-rle-cyan-dark"
                >
                  <span>{item.title}</span>
                  <span className="text-body-sm font-semibold text-rle-cyan-dark">
                    View service
                  </span>
                </Link>
              ) : (
                <p className="py-5 text-display-sm text-ink-950">{item.title}</p>
              )}
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="light">
        <SectionHeading
          eyebrow="Three steps"
          title="From opportunity identification to turnkey installation."
        />
        <ol className="mt-16 grid gap-0 border border-ink-950/10 lg:grid-cols-3">
          {processPage.steps.map((step, index) => (
            <li
              key={step.title}
              className={
                index > 0
                  ? "border-t border-ink-950/10 p-8 lg:border-t-0 lg:border-l lg:p-10"
                  : "p-8 lg:p-10"
              }
            >
              <p className="text-label text-rle-cyan-dark">{step.number}</p>
              <h2 className="mt-4 text-display-sm text-ink-950">{step.title}</h2>
              <ul className="mt-6 space-y-3">
                {step.items.map((item) => (
                  <li
                    key={item}
                    className="border-l-2 border-ink-950/10 pl-4 text-body text-ink-600"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="carbon">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            tone="dark"
            eyebrow="Next step"
            title="Request your initial walkthrough."
            description="Speak with a consultant about energy-saving solutions tailored to your facilities."
          />
          <Button href="/contact" variant="accent" size="lg" className="shrink-0">
            Contact RLE
          </Button>
        </div>
      </Section>
    </SiteShell>
  );
}
