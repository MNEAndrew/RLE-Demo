import { Button, type ButtonProps } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { MediaImage } from "@/components/ui/MediaImage";
import { cn } from "@/lib/utils";

type PageHeroCta = {
  label: string;
  href: string;
  variant?: ButtonProps["variant"];
};

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  image?: string;
  imageAlt?: string;
  ctas?: PageHeroCta[];
  className?: string;
  compact?: boolean;
};

export function PageHero({
  eyebrow,
  title,
  description,
  image = "/brand/facility-hero.jpg",
  imageAlt = "Commercial facility environment",
  ctas,
  className,
  compact = false,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "relative isolate -mt-[var(--header-height)] overflow-hidden bg-carbon-950 text-white",
        compact
          ? "min-h-[min(70svh,32rem)]"
          : "min-h-[min(85svh,40rem)]",
        className,
      )}
    >
      <div className="absolute inset-0 -z-10">
        <MediaImage
          src={image}
          alt={imageAlt}
          overlay="cinematic"
          aspect="auto"
          frameClassName="absolute inset-0 h-full w-full"
          priority
        />
      </div>

      <Container
        width="wide"
        className={cn(
          "flex flex-col justify-end pb-14 md:pb-16",
          compact
            ? "min-h-[min(70svh,32rem)] pt-[calc(var(--header-height)+2.5rem)]"
            : "min-h-[min(85svh,40rem)] pt-[calc(var(--header-height)+3rem)]",
        )}
      >
        <div className="max-w-4xl">
          <div className="mb-5 flex items-center gap-3">
            <span className="accent-mark" aria-hidden />
            {eyebrow && (
              <span className="text-label text-ink-300">{eyebrow}</span>
            )}
          </div>
          <h1 className="text-display-xl text-balance md:text-display-2xl">
            {title}
          </h1>
          {description && (
            <p className="mt-6 max-w-2xl text-body-lg text-ink-300">
              {description}
            </p>
          )}
          {ctas && ctas.length > 0 && (
            <div className="mt-10 flex flex-wrap gap-3">
              {ctas.map((cta, index) => (
                <Button
                  key={cta.href + cta.label}
                  href={cta.href}
                  variant={
                    cta.variant ?? (index === 0 ? "primary" : "secondary")
                  }
                  size="lg"
                >
                  {cta.label}
                </Button>
              ))}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
