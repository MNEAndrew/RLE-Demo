import Link from "next/link";
import { SiteShell } from "@/components/layout/SiteShell";
import { Button, Container } from "@/components/ui";

export default function NotFound() {
  return (
    <SiteShell transparentHeader={false}>
      <section className="bg-carbon-950 text-white">
        <Container
          width="wide"
          className="flex min-h-[min(70svh,36rem)] flex-col justify-center py-20"
        >
          <div className="mb-6 flex items-center gap-3">
            <span className="accent-mark" aria-hidden />
            <span className="text-label text-ink-300">Error 404</span>
          </div>
          <h1 className="max-w-3xl text-display-xl text-balance md:text-display-2xl">
            This page doesn’t seem to exist.
          </h1>
          <p className="mt-6 max-w-xl text-body-lg text-ink-300">
            The link may be outdated, or the page may have moved in the
            redesign. Return home or explore services, process, and contact.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button href="/" variant="primary" size="lg">
              Back to home
            </Button>
            <Button href="/services" variant="secondary" size="lg">
              Explore services
            </Button>
            <Button href="/contact" variant="accent" size="lg">
              Contact RLE
            </Button>
          </div>
          <ul className="mt-16 grid gap-0 border-t border-white/15 sm:grid-cols-3">
            {[
              { href: "/about", label: "About" },
              { href: "/process", label: "Our Process" },
              { href: "/privacy", label: "Privacy Policy" },
            ].map((item, index) => (
              <li
                key={item.href}
                className={
                  index > 0
                    ? "border-t border-white/15 py-5 sm:border-t-0 sm:border-l sm:px-6"
                    : "py-5 sm:pr-6"
                }
              >
                <Link
                  href={item.href}
                  className="text-body text-ink-300 transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </SiteShell>
  );
}
