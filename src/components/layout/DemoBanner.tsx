"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { DEMO_DISCLOSURE } from "@/lib/demo";
import { cn } from "@/lib/utils";

const BANNER_HEIGHT = "2.75rem";

type DemoBannerProps = {
  dismissible?: boolean;
  className?: string;
};

export function DemoBanner({
  dismissible = true,
  className,
}: DemoBannerProps) {
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty(
      "--demo-banner-height",
      dismissed ? "0px" : BANNER_HEIGHT,
    );
    return () => {
      root.style.setProperty("--demo-banner-height", BANNER_HEIGHT);
    };
  }, [dismissed]);

  if (dismissed) return null;

  return (
    <div
      role="status"
      className={cn(
        "border-b border-ink-950/15 bg-carbon-950 text-ink-200",
        className,
      )}
      style={{ minHeight: BANNER_HEIGHT }}
    >
      <div className="mx-auto flex w-full max-w-container-wide items-center gap-3 px-[var(--container-gutter)] py-2.5">
        <span className="accent-mark shrink-0" aria-hidden />
        <p className="flex-1 text-body-sm leading-snug">
          <span className="font-semibold text-white">Demo redesign</span>
          <span className="text-ink-400"> — </span>
          {DEMO_DISCLOSURE.replace(/^Demo redesign — /, "")}{" "}
          <a
            href="https://resourcele.com"
            className="text-rle-cyan underline-offset-2 hover:underline"
            rel="noopener noreferrer"
            target="_blank"
          >
            Live site
          </a>
        </p>
        {dismissible && (
          <button
            type="button"
            onClick={() => setDismissed(true)}
            className="inline-flex size-8 shrink-0 items-center justify-center border border-white/15 text-ink-300 transition-colors hover:border-white/30 hover:text-white"
            aria-label="Dismiss demo notice"
          >
            <X className="size-4" strokeWidth={1.5} aria-hidden />
          </button>
        )}
      </div>
    </div>
  );
}
