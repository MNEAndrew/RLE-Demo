import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";

type PageCtaProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
};

export function PageCta({
  eyebrow = "Next step",
  title,
  description,
  primaryHref = "/contact",
  primaryLabel = "Request consultation",
  secondaryHref,
  secondaryLabel,
}: PageCtaProps) {
  return (
    <Section tone="carbon" bordered>
      <div className="grid items-end gap-10 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="mb-5 flex items-center gap-3">
            <span className="accent-mark" aria-hidden />
            <span className="text-label text-ink-300">{eyebrow}</span>
          </div>
          <h2 className="text-display-lg text-balance text-white">{title}</h2>
          {description && (
            <p className="mt-5 max-w-2xl text-body-lg text-ink-300">
              {description}
            </p>
          )}
        </div>
        <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
          <Button href={primaryHref} variant="accent" size="lg">
            {primaryLabel}
          </Button>
          {secondaryHref && secondaryLabel && (
            <Button href={secondaryHref} variant="secondary" size="lg">
              {secondaryLabel}
            </Button>
          )}
        </div>
      </div>
    </Section>
  );
}
