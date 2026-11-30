"use client";

import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { MediaImage } from "@/components/ui/MediaImage";
import { site } from "@/data/site";

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative isolate -mt-[var(--header-height)] min-h-[min(100svh,52rem)] overflow-hidden bg-carbon-950 text-white">
      <div className="absolute inset-0 -z-10">
        <MediaImage
          src="/images/hero-warehouse.jpg"
          alt="Industrial warehouse interior with overhead lighting"
          overlay="cinematic"
          aspect="auto"
          frameClassName="absolute inset-0 h-full w-full"
          priority
        />
      </div>

      <Container
        width="wide"
        className="relative flex min-h-[min(100svh,52rem)] flex-col justify-end pb-10 pt-[calc(var(--header-height)+3rem)] md:pb-14 lg:pb-16"
      >
        <motion.div
          className="max-w-4xl"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="mb-5 flex items-center gap-3 text-label text-ink-300">
            <span className="accent-mark" aria-hidden />
            Resource Lighting & Energy
          </p>
          <h1 className="text-display-2xl text-balance text-white">
            Engineered solutions for energy efficiency and measurable ROI.
          </h1>
          <p className="mt-6 max-w-xl text-body-lg text-ink-200">
            {site.blurb}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button href="/services" variant="primary" size="lg">
              Explore solutions
            </Button>
            <Button href="/contact" variant="secondary" size="lg">
              Request consultation
            </Button>
          </div>
        </motion.div>

        <motion.div
          className="mt-14 border-t border-white/15 pt-6 md:mt-16"
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.6,
            delay: reduce ? 0 : 0.2,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          <ul className="grid grid-cols-2 gap-0 md:grid-cols-4">
            {site.homepageStats.map((metric, index) => (
              <li
                key={metric.label}
                className={
                  index > 0
                    ? "border-l border-white/15 px-4 py-2 md:px-6"
                    : "px-0 py-2 pr-4 md:pr-6"
                }
              >
                <p className="text-stat text-white">{metric.value}</p>
                <p className="mt-2 text-body-sm text-ink-300">{metric.label}</p>
              </li>
            ))}
          </ul>
        </motion.div>
      </Container>
    </section>
  );
}
