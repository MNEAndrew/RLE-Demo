import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "accent" | "ghost" | "inverse";
type ButtonSize = "sm" | "md" | "lg";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-white text-ink-950 hover:bg-offwhite-100 border border-transparent",
  secondary:
    "bg-transparent text-white border border-white/70 hover:border-white hover:bg-white/5",
  accent:
    "bg-rle-cyan text-white hover:bg-accent-hover border border-transparent",
  ghost:
    "bg-transparent text-ink-950 border border-ink-950/15 hover:border-ink-950/40 hover:bg-ink-950/[0.03]",
  inverse:
    "bg-ink-950 text-white hover:bg-carbon-700 border border-transparent",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-10 px-4 text-body-sm",
  md: "h-12 px-6 text-body-sm",
  lg: "h-14 px-8 text-body",
};

type CommonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
};

type ButtonAsButton = CommonProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children"> & {
    href?: undefined;
  };

type ButtonAsLink = CommonProps & {
  href: string;
  external?: boolean;
};

export type ButtonProps = ButtonAsButton | ButtonAsLink;

export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    className,
    children,
  } = props;

  const classes = cn(
    "inline-flex items-center justify-center gap-2",
    "font-display font-semibold tracking-[-0.01em]",
    "transition-[background-color,border-color,color,transform] duration-[var(--duration-base)] ease-[var(--ease-out-quart)]",
    "active:scale-[0.99]",
    "disabled:pointer-events-none disabled:opacity-45",
    "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-rle-cyan",
    variantClasses[variant],
    sizeClasses[size],
    className,
  );

  if ("href" in props && props.href) {
    const { href, external } = props;
    const isProtocolLink = /^(tel:|mailto:)/i.test(href);
    if (external || isProtocolLink) {
      return (
        <a
          href={href}
          className={classes}
          {...(external
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  const { type = "button", ...rest } = props as ButtonAsButton;
  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  );
}
