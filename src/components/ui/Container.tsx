import { cn } from "@/lib/utils";

type ContainerProps = {
  as?: "div" | "section" | "header" | "footer" | "nav" | "main";
  width?: "default" | "wide" | "narrow" | "full";
  className?: string;
  children: React.ReactNode;
};

const widthClasses = {
  default: "max-w-container",
  wide: "max-w-container-wide",
  narrow: "max-w-3xl",
  full: "max-w-none",
} as const;

export function Container({
  as: Tag = "div",
  width = "default",
  className,
  children,
}: ContainerProps) {
  return (
    <Tag
      className={cn(
        "mx-auto w-full px-[var(--container-gutter)]",
        widthClasses[width],
        className,
      )}
    >
      {children}
    </Tag>
  );
}
