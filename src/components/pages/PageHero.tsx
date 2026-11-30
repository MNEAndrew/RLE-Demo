import { Container } from "@/components/ui/Container";
import { MediaImage } from "@/components/ui/MediaImage";
import { cn } from "@/lib/utils";

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  image: string;
  imageAlt: string;
  align?: "left" | "center";
  children?: React.ReactNode;
  className?: string;
};

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  align = "left",
  children,
  className,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "relative isolate min-h-[28rem] overflow-hidden bg-carbon-950 text-white md:min-h-[34rem]",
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
          "flex min-h-[28rem] flex-col justify-end pb-14 pt-[calc(var(--header-height)+3rem)] md:min-h-[34rem] md:pb-20",
          align === "center" && "items-center text-center",
        )}
      >
        <div className={cn("max-w-4xl", align === "center" && "mx-auto")}>
          {(eyebrow || true) && (
            <div
              className={cn(
                "mb-6 flex items-center gap-3",
                align === "center" && "justify-center",
              )}
            >
              <span className="accent-mark" aria-hidden />
              {eyebrow && (
                <span className="text-label text-ink-300">{eyebrow}</span>
              )}
            </div>
          )}
          <h1 className="text-display-xl text-balance md:text-display-2xl">
            {title}
          </h1>
          {description && (
            <p className="mt-6 max-w-2xl text-body-lg text-ink-300">
              {description}
            </p>
          )}
          {children && <div className="mt-10">{children}</div>}
        </div>
      </Container>
    </section>
  );
}
