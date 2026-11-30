import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  mark?: boolean;
  className?: string;
  titleClassName?: string;
  as?: "h1" | "h2" | "h3";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  mark = true,
  className,
  titleClassName,
  as: Tag = "h2",
}: SectionHeadingProps) {
  const isDark = tone === "dark";

  return (
    <div
      className={cn(
        "flex flex-col gap-5",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      {(mark || eyebrow) && (
        <div
          className={cn(
            "flex items-center gap-3",
            align === "center" && "justify-center",
          )}
        >
          {mark && <span className="accent-mark" aria-hidden="true" />}
          {eyebrow && (
            <span
              className={cn(
                "text-label",
                isDark ? "text-ink-300" : "text-ink-500",
              )}
            >
              {eyebrow}
            </span>
          )}
        </div>
      )}

      <Tag
        className={cn(
          "text-display-lg max-w-4xl text-balance",
          isDark ? "text-white" : "text-ink-950",
          titleClassName,
        )}
      >
        {title}
      </Tag>

      {description && (
        <p
          className={cn(
            "text-body-lg max-w-2xl",
            isDark ? "text-ink-300" : "text-ink-600",
            align === "center" && "mx-auto",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
