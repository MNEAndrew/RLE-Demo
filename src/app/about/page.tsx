import Image from "next/image";
import { SiteShell } from "@/components/layout/SiteShell";
import {
  Button,
  PageHero,
  Reveal,
  Section,
  SectionHeading,
} from "@/components/ui";
import { site } from "@/data/site";

export const metadata = {
  title: "About",
  description:
    "Learn about Resource Lighting & Energy—design/build energy conservation, incentive expertise, and a proven process from audit to installation.",
};

export default function AboutPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="About RLE"
        title="Design/build energy conservation for lasting performance."
        description={site.about}
        image="/media/company.jpg"
        imageAlt="Resource Lighting & Energy company environment"
        ctas={[
          {
            label: "Leadership",
            href: "/about/leadership",
            variant: "primary",
          },
          { label: "Our team", href: "/about/team", variant: "secondary" },
        ]}
      />

      <Section tone="light">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Expertise"
              title="Twenty-five years focused on energy conservation."
              description={site.experience}
            />
            <ul className="mt-10 divide-y divide-ink-950/10 border-y border-ink-950/10">
              {site.expertise.map((item) => (
                <li key={item} className="py-4 text-body text-ink-800">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative flex min-h-[22rem] items-center justify-center border border-ink-950/10 bg-offwhite-50 p-10 lg:col-span-6 lg:min-h-[32rem] lg:p-16">
            <Image
              src="/brand/rle-logo.svg"
              alt="Resource Lighting & Energy logo"
              width={420}
              height={160}
              className="h-auto w-full max-w-sm object-contain"
              sizes="(max-width: 1024px) 80vw, 420px"
              priority
            />
          </div>
        </div>
      </Section>

      <Section tone="muted">
        <SectionHeading
          align="center"
          eyebrow="Our process"
          title="Getting started is straightforward."
          description="From a free facility walkthrough through turnkey installation—structured for clarity, incentives, and measurable savings."
        />

        <ol className="mt-16 grid gap-0 border border-ink-950/10 lg:grid-cols-3">
          {site.processSteps.map((step, index) => (
            <Reveal
              key={step.step}
              as="li"
              delay={0.06 * index}
              className={
                index > 0
                  ? "border-t border-ink-950/10 p-8 lg:border-t-0 lg:border-l lg:p-10"
                  : "p-8 lg:p-10"
              }
            >
              <p className="text-label text-rle-cyan-dark">
                Step {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-4 text-display-sm text-ink-950">{step.step}</h3>
              <ul className="mt-5 space-y-3">
                {step.items.map((item) => (
                  <li
                    key={item}
                    className="border-l-2 border-ink-950/10 pl-4 text-body text-ink-600"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ol>
      </Section>

      <Section tone="carbon">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <SectionHeading
              tone="dark"
              eyebrow="Locations"
              title="Serving commercial and industrial facilities from New England."
            />
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {site.locations.map((loc) => (
                <div
                  key={loc.label}
                  className="border border-white/15 p-6 text-ink-300"
                >
                  <p className="text-label text-ink-400">{loc.label}</p>
                  <p className="mt-3 text-body text-white">
                    {loc.address}
                    <br />
                    {loc.cityStateZip}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-4">
            <Button href="/contact" variant="accent" size="lg" className="w-full">
              Request your walkthrough
            </Button>
          </div>
        </div>
      </Section>
    </SiteShell>
  );
}
