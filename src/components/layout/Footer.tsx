import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/layout/Logo";
import {
  companyContact,
  footerCompanyLinks,
  footerLegalLinks,
  primaryNav,
} from "@/data/navigation";

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <rect x="3" y="3" width="18" height="18" />
      <path d="M8 11v5M8 8v.01M12 16v-5M12 11c0-1.5 1.5-2 2.5-2s2.5.5 2.5 2v5" />
    </svg>
  );
}

const serviceLinks =
  primaryNav.find((item) => item.label === "Services")?.children ?? [];

export function Footer() {
  const year = 2026;

  return (
    <footer className="border-t border-white/10 bg-carbon-950 text-white">
      <Container width="wide" className="py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Logo tone="light" className="mb-6" />
            <p className="max-w-sm text-body text-ink-300">
              Resource Lighting and Energy, Inc. comprehensively treats a
              facility by combining energy upgrades instead of focusing on one
              upgrade at a time—tailoring projects for deep energy savings and
              measurable ROI.
            </p>
            <div className="mt-8 flex flex-col gap-2 text-body-sm">
              <a
                href={companyContact.phoneHref}
                className="text-white transition-colors hover:text-rle-cyan"
              >
                {companyContact.phoneDisplay}
              </a>
              <a
                href={`mailto:${companyContact.email}`}
                className="text-ink-300 transition-colors hover:text-white"
              >
                {companyContact.email}
              </a>
              {companyContact.addresses.map((office) => (
                <p key={office.label} className="mt-2 text-ink-400">
                  <span className="block text-ink-200">{office.label}</span>
                  {office.lines.join(", ")}
                </p>
              ))}
              <a
                href={companyContact.linkedIn}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex w-fit items-center gap-2 text-ink-300 transition-colors hover:text-white"
              >
                <LinkedInIcon className="size-4" />
                LinkedIn
              </a>
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3 lg:gap-8">
            <div>
              <h2 className="text-label text-ink-400">Services</h2>
              <ul className="mt-5 space-y-0 divide-y divide-white/10 border-y border-white/10">
                {serviceLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="block py-3 text-body-sm text-ink-200 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-label text-ink-400">Company</h2>
              <ul className="mt-5 space-y-0 divide-y divide-white/10 border-y border-white/10">
                {footerCompanyLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="block py-3 text-body-sm text-ink-200 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-label text-ink-400">Next step</h2>
              <p className="mt-5 text-body-sm text-ink-300">
                Request your free initial facility walkthrough and speak with a
                consultant.
              </p>
              <Link
                href="/contact"
                className="mt-6 inline-flex h-12 items-center justify-center bg-rle-cyan px-6 text-body-sm font-semibold text-white transition-colors hover:bg-accent-hover"
              >
                Request consultation
              </Link>
              <ul className="mt-8 space-y-0 divide-y divide-white/10 border-y border-white/10">
                {footerLegalLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="block py-3 text-body-sm text-ink-300 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container
          width="wide"
          className="flex flex-col gap-3 py-5 text-body-sm text-ink-400 sm:flex-row sm:items-center sm:justify-between"
        >
          <p>
            © {year} Resource Lighting & Energy, Inc. All rights reserved.
          </p>
          <p className="text-ink-500">
            Demonstration website — not connected to production systems
          </p>
        </Container>
      </div>
    </footer>
  );
}
