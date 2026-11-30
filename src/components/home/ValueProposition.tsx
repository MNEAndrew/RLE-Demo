import { Ruler, Gauge, Leaf, ShieldCheck } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/data/site";

const icons = [Ruler, Gauge, Leaf, ShieldCheck] as const;

export function ValueProposition() {
  return (
    <Section tone="muted" containerWidth="wide">
      <Reveal className="mx-auto max-w-3xl text-center">
        <div className="mb-5 flex items-center justify-center gap-3">
          <span className="accent-mark" aria-hidden />
          <span className="text-label text-ink-500">What we deliver</span>
        </div>
        <h2 className="text-display-lg text-balance text-ink-950">
          Energy efficiency, engineered as a system—not a single upgrade.
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-body-lg text-ink-600">
          {site.about}
        </p>
      </Reveal>

      <ul className="mt-16 grid gap-0 border border-ink-950/10 md:grid-cols-2 lg:mt-20 lg:grid-cols-4">
        {site.principles.map((principle, index) => {
          const Icon = icons[index] ?? Ruler;
          return (
            <Reveal
              key={principle.title}
              as="li"
              delay={0.05 * index}
              className={
                index > 0
                  ? "border-t border-ink-950/10 p-8 md:border-t-0 md:border-l md:p-10"
                  : "p-8 md:p-10"
              }
            >
              <Icon
                className="size-6 text-ink-950"
                strokeWidth={1.25}
                aria-hidden
              />
              <h3 className="mt-5 text-display-sm text-ink-950">
                {principle.title}
              </h3>
              <p className="mt-3 text-body text-ink-600">
                {principle.description}
              </p>
            </Reveal>
          );
        })}
      </ul>
    </Section>
  );
}
