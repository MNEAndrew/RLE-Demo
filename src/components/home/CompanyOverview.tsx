import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/data/site";

export function CompanyOverview() {
  return (
    <Section tone="light" padding="none" containerWidth="full">
      <div className="grid lg:grid-cols-12">
        <div className="relative min-h-[24rem] lg:col-span-6 lg:min-h-[40rem]">
          <Image
            src="/images/overview-technician.jpg"
            alt="Energy professional reviewing building systems information on a tablet"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-carbon-950/30 to-transparent"
            aria-hidden
          />
        </div>

        <div className="flex flex-col justify-center border-t border-ink-950/10 px-[var(--container-gutter)] py-16 md:py-20 lg:col-span-6 lg:border-t-0 lg:border-l lg:py-24">
          <Reveal>
            <div className="mb-5 flex items-center gap-3">
              <span className="accent-mark" aria-hidden />
              <span className="text-label text-ink-500">About RLE</span>
            </div>
            <h2 className="text-display-lg max-w-xl text-balance text-ink-950">
              Decades of energy conservation expertise—applied site by site.
            </h2>
            <p className="mt-6 max-w-xl text-body-lg text-ink-600">
              {site.about}
            </p>
            <p className="mt-4 max-w-xl text-body text-ink-600">
              {site.experience}
            </p>

            <dl className="mt-10 grid gap-6 border-y border-ink-950/10 py-8 sm:grid-cols-2">
              <div>
                <dt className="text-label text-ink-500">Experience</dt>
                <dd className="mt-2 text-stat text-ink-950">
                  25+{" "}
                  <span className="text-body-sm font-medium text-ink-600">
                    years
                  </span>
                </dd>
              </div>
              <div>
                <dt className="text-label text-ink-500">Offices</dt>
                <dd className="mt-2 space-y-2 text-body text-ink-800">
                  {site.locations.map((loc) => (
                    <p key={loc.label}>
                      {loc.address}
                      <br />
                      {loc.cityStateZip}
                    </p>
                  ))}
                </dd>
              </div>
            </dl>

            <div className="mt-8">
              <Button href="/about" variant="inverse" size="lg">
                About Us
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
