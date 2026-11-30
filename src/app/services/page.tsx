import Link from "next/link";
import {
  Lightbulb,
  Thermometer,
  Building2,
  Layers,
  Cpu,
  Zap,
  BadgeDollarSign,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import {
  Button,
  MediaImage,
  PageHero,
  Section,
  SectionHeading,
} from "@/components/ui";
import { services, type Service } from "@/data/services";

const iconMap: Record<Service["icon"], LucideIcon> = {
  lightbulb: Lightbulb,
  thermometer: Thermometer,
  "building-2": Building2,
  layers: Layers,
  cpu: Cpu,
  zap: Zap,
  "badge-dollar-sign": BadgeDollarSign,
};

export const metadata = {
  title: "Services",
  description:
    "Seven core energy efficiency services from Resource Lighting & Energy—lighting, HVAC, BMS, smart buildings, EV charging, and financing.",
};

export default function ServicesIndexPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Services"
        title="Comprehensive energy solutions for commercial facilities."
        description="RLE combines upgrades across lighting, mechanical, controls, and financing—so projects work together for deeper savings and stronger ROI."
        image="/media/lighting.jpg"
        imageAlt="Commercial lighting installation in a facility interior"
        ctas={[
          { label: "Request consultation", href: "/contact", variant: "accent" },
          { label: "About RLE", href: "/about", variant: "secondary" },
        ]}
      />

      <Section tone="muted">
        <SectionHeading
          eyebrow="Core offerings"
          title="Seven services. One coordinated approach."
          description="Explore each capability, or start with a no-cost facility walkthrough to identify the right mix for your sites."
        />

        <ul className="mt-16 grid gap-0 border border-ink-950/10 lg:grid-cols-2">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon];
            return (
              <li
                key={service.slug}
                className={
                  index % 2 === 1
                    ? "border-t border-ink-950/10 lg:border-l"
                    : "border-t border-ink-950/10 first:border-t-0 lg:odd:border-t lg:[&:nth-child(2)]:border-t-0"
                }
              >
                <Link
                  href={service.href}
                  className="group grid gap-0 sm:grid-cols-[10rem_1fr] lg:grid-cols-[11rem_1fr]"
                >
                  <div className="relative min-h-[10rem] bg-carbon-800 sm:min-h-full">
                    <MediaImage
                      src={service.image}
                      alt={service.imageAlt}
                      aspect="auto"
                      frameClassName="absolute inset-0 h-full w-full"
                      overlay="side"
                    />
                  </div>
                  <div className="flex flex-col justify-center p-6 md:p-8">
                    <Icon
                      className="size-5 text-ink-950"
                      strokeWidth={1.25}
                      aria-hidden
                    />
                    <h2 className="mt-4 text-display-sm text-ink-950 transition-colors group-hover:text-rle-cyan-dark">
                      {service.title}
                    </h2>
                    <p className="mt-3 text-body text-ink-600">
                      {service.shortDescription}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-body-sm font-semibold text-rle-cyan-dark">
                      Learn more
                      <ArrowUpRight className="size-3.5" aria-hidden />
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section tone="carbon">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            tone="dark"
            eyebrow="Next step"
            title="Start with a no-cost energy audit."
            description="We’ll walk your facility, identify conservation opportunities, and outline incentive pathways before any capital commitment."
          />
          <Button href="/contact" variant="accent" size="lg" className="shrink-0">
            Contact RLE
          </Button>
        </div>
      </Section>
    </SiteShell>
  );
}
