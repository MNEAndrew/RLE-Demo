"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/layout/Logo";
import { companyContact, primaryNav } from "@/data/navigation";
import { cn } from "@/lib/utils";

type HeaderProps = {
  /** Transparent over cinematic heroes; solid after scroll or on light pages */
  transparent?: boolean;
};

export function Header({ transparent = true }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = !transparent || scrolled || open;
  const toneLight = !solid;

  return (
    <header
      className={cn(
        "relative z-50 transition-[background-color,border-color,backdrop-filter] duration-[var(--duration-base)] ease-[var(--ease-out-quart)]",
        solid
          ? "border-b border-ink-950/10 bg-white/95 backdrop-blur-sm"
          : "border-b border-white/15 bg-transparent",
      )}
    >
      <Container
        width="wide"
        className="flex h-[var(--header-height)] items-center justify-between gap-6"
      >
        <Logo tone={toneLight ? "light" : "default"} priority />

        <nav
          className="hidden items-stretch lg:flex"
          aria-label="Primary"
        >
          <ul className="flex h-[var(--header-height)] items-stretch">
            {primaryNav.map((item, index) => (
              <li
                key={item.href}
                className={cn(
                  "group relative flex items-stretch",
                  index > 0 &&
                    (toneLight
                      ? "border-l border-white/15"
                      : "border-l border-ink-950/10"),
                )}
              >
                <Link
                  href={item.href}
                  className={cn(
                    "inline-flex items-center gap-1.5 px-5 text-body-sm font-medium tracking-[-0.01em] transition-colors",
                    toneLight
                      ? "text-white/90 hover:text-white"
                      : "text-ink-800 hover:text-ink-950",
                  )}
                >
                  {item.label}
                  {item.children && (
                    <ChevronDown
                      className="size-3.5 opacity-70 transition-transform group-hover:rotate-180"
                      aria-hidden
                    />
                  )}
                </Link>

                {item.children && (
                  <div className="invisible absolute left-0 top-full z-50 min-w-[18rem] translate-y-1 opacity-0 transition-[opacity,transform,visibility] duration-[var(--duration-base)] group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                    <div className="border border-ink-950/10 bg-white shadow-[0_16px_40px_rgba(12,13,14,0.08)]">
                      <ul>
                        {item.children.map((child) => (
                          <li
                            key={child.href}
                            className="border-b border-ink-950/8 last:border-b-0"
                          >
                            <Link
                              href={child.href}
                              className="block px-5 py-3.5 transition-colors hover:bg-offwhite-50"
                            >
                              <span className="block text-body-sm font-semibold text-ink-950">
                                {child.label}
                              </span>
                              {child.description && (
                                <span className="mt-1 block text-body-sm text-ink-500">
                                  {child.description}
                                </span>
                              )}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={companyContact.phoneHref}
            className={cn(
              "text-body-sm font-medium tracking-[-0.01em] transition-colors",
              toneLight
                ? "text-white/80 hover:text-white"
                : "text-ink-600 hover:text-ink-950",
            )}
          >
            {companyContact.phoneDisplay}
          </a>
          <Button href="/contact" variant="accent" size="sm">
            Request consultation
          </Button>
        </div>

        <button
          type="button"
          className={cn(
            "inline-flex size-11 items-center justify-center border lg:hidden",
            toneLight
              ? "border-white/25 text-white"
              : "border-ink-950/15 text-ink-950",
          )}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </Container>

      {/* Mobile drawer */}
      <div
        id="mobile-nav"
        className={cn(
          "fixed inset-x-0 top-[calc(var(--demo-banner-height)+var(--header-height))] bottom-0 z-40 overflow-y-auto border-t bg-white lg:hidden",
          open ? "block" : "hidden",
          solid ? "border-ink-950/10" : "border-white/15",
        )}
      >
        <nav aria-label="Mobile primary" className="px-[var(--container-gutter)] py-6">
          <ul className="divide-y divide-ink-950/10 border-y border-ink-950/10">
            {primaryNav.map((item) => (
              <li key={item.href}>
                {item.children ? (
                  <div>
                    <button
                      type="button"
                      className="flex w-full items-center justify-between py-4 text-left text-display-sm text-ink-950"
                      aria-expanded={expanded === item.label}
                      onClick={() =>
                        setExpanded((v) =>
                          v === item.label ? null : item.label,
                        )
                      }
                    >
                      {item.label}
                      <ChevronDown
                        className={cn(
                          "size-4 transition-transform",
                          expanded === item.label && "rotate-180",
                        )}
                      />
                    </button>
                    {expanded === item.label && (
                      <ul className="border-t border-ink-950/8 bg-offwhite-50">
                        {item.children.map((child) => (
                          <li
                            key={child.href}
                            className="border-b border-ink-950/8 last:border-b-0"
                          >
                            <Link
                              href={child.href}
                              className="block px-4 py-3.5 text-body text-ink-800"
                              onClick={() => setOpen(false)}
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ) : (
                  <Link
                    href={item.href}
                    className="block py-4 text-display-sm text-ink-950"
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-3">
            <Button href="/contact" variant="accent" size="lg" className="w-full">
              Request consultation
            </Button>
            <a
              href={companyContact.phoneHref}
              className="text-center text-body-sm font-medium text-ink-600"
            >
              Call {companyContact.phoneDisplay}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
