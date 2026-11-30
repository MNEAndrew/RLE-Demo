"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { Minus, Plus, ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { services, type Service } from "@/data/services";
import { cn } from "@/lib/utils";

type ServiceAccordionProps = {
  items?: Service[];
  className?: string;
  defaultOpen?: number;
  onOpenChange?: (index: number) => void;
};

export function ServiceAccordion({
  items = services,
  className,
  defaultOpen = 0,
  onOpenChange,
}: ServiceAccordionProps) {
  const [active, setActive] = useState(defaultOpen);
  const reduce = useReducedMotion();
  const baseId = useId();

  function open(index: number) {
    const next = active === index ? -1 : index;
    setActive(next);
    if (next >= 0) onOpenChange?.(next);
  }

  return (
    <ul className={cn("border-t border-ink-950/10", className)} role="list">
      {items.map((service, index) => {
        const isOpen = active === index;
        const panelId = `${baseId}-panel-${service.slug}`;
        const buttonId = `${baseId}-button-${service.slug}`;

        return (
          <li key={service.slug} className="border-b border-ink-950/10">
            <h3>
              <button
                type="button"
                id={buttonId}
                className="flex w-full items-start justify-between gap-4 py-5 text-left transition-colors hover:bg-offwhite-50/80 focus-visible:bg-offwhite-50/80"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => open(index)}
              >
                <span
                  className={cn(
                    "block text-display-sm transition-colors",
                    isOpen ? "text-ink-950" : "text-ink-600",
                  )}
                >
                  {service.title}
                </span>
                <span
                  className="mt-1 inline-flex size-8 shrink-0 items-center justify-center border border-ink-950/15 text-ink-950"
                  aria-hidden
                >
                  {isOpen ? (
                    <Minus className="size-4" strokeWidth={1.5} />
                  ) : (
                    <Plus className="size-4" strokeWidth={1.5} />
                  )}
                </span>
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  key="panel"
                  initial={reduce ? false : { opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={reduce ? undefined : { opacity: 0, height: 0 }}
                  transition={{
                    duration: 0.35,
                    ease: [0.25, 1, 0.5, 1],
                  }}
                  className="overflow-hidden"
                >
                  <div className="pb-6 pr-12">
                    <p className="max-w-xl text-body text-ink-600">
                      {service.shortDescription}
                    </p>
                    <Link
                      href={service.href}
                      className="mt-4 inline-flex items-center gap-1.5 text-body-sm font-semibold text-rle-cyan-dark transition-colors hover:text-rle-cyan"
                    >
                      Learn more
                      <ArrowUpRight className="size-3.5" aria-hidden />
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
