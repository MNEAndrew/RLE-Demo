"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceAccordion } from "@/components/ui/ServiceAccordion";
import { services } from "@/data/services";

export function ServicesShowcase() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const current = services[active] ?? services[0];

  return (
    <Section
      tone="light"
      padding="none"
      containerWidth="full"
      className="overflow-hidden"
    >
      <div className="grid lg:grid-cols-2">
        <div className="flex flex-col justify-between border-b border-ink-950/10 px-[var(--container-gutter)] py-16 md:py-20 lg:border-b-0 lg:border-r lg:py-24">
          <Reveal>
            <div className="mb-5 flex items-center gap-3">
              <span className="accent-mark" aria-hidden />
              <span className="text-label text-ink-500">Services</span>
            </div>
            <h2 className="text-display-lg max-w-xl text-balance text-ink-950">
              Solutions that treat the whole facility.
            </h2>
            <p className="mt-5 max-w-lg text-body-lg text-ink-600">
              From lighting and HVAC to smart controls and financing, RLE
              coordinates upgrades that work together—not in isolation.
            </p>
          </Reveal>

          <ServiceAccordion
            className="mt-12"
            defaultOpen={0}
            onOpenChange={setActive}
          />

          <div className="mt-10">
            <Button href="/contact" variant="accent" size="lg">
              Request consultation
            </Button>
          </div>
        </div>

        <div className="relative min-h-[22rem] bg-carbon-800 lg:min-h-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.slug}
              className="absolute inset-0"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reduce ? undefined : { opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.25, 1, 0.5, 1] }}
            >
              <Image
                src={current.image}
                alt={current.imageAlt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority={active === 0}
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-carbon-950/55 via-transparent to-carbon-950/20"
                aria-hidden
              />
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                <p className="text-label text-ink-300">Selected service</p>
                <p className="mt-2 text-display-sm text-white">
                  {current.shortTitle}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Section>
  );
}
