import { cn } from "@/lib/utils";
import { Container } from "./Container";

type SectionTone = "light" | "muted" | "dark" | "carbon";
type SectionPadding = "default" | "compact" | "none";

type SectionProps = {
  id?: string;
  tone?: SectionTone;
  padding?: SectionPadding;
  containerWidth?: "default" | "wide" | "narrow" | "full";
  bordered?: boolean;
  className?: string;
  containerClassName?: string;
  children: React.ReactNode;
};

const toneClasses: Record<SectionTone, string> = {
  light: "bg-white text-ink-950",
  muted: "bg-offwhite-50 text-ink-950",
  dark: "bg-carbon-800 text-white",
  carbon: "bg-carbon-950 text-white",
};

const paddingClasses: Record<SectionPadding, string> = {
  default: "py-section",
  compact: "py-section-sm",
  none: "py-0",
};

export function Section({
  id,
  tone = "light",
  padding = "default",
  containerWidth = "default",
  bordered = false,
  className,
  containerClassName,
  children,
}: SectionProps) {
  const isDark = tone === "dark" || tone === "carbon";

  return (
    <section
      id={id}
      className={cn(
        toneClasses[tone],
        paddingClasses[padding],
        bordered && (isDark ? "border-y border-white/10" : "border-y border-ink-950/10"),
        className,
      )}
    >
      <Container width={containerWidth} className={containerClassName}>
        {children}
      </Container>
    </section>
  );
}
