import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { coopSpotlight } from "@/data/people";
import { DEMO_MODE } from "@/lib/demo";

export function CoopSpotlight() {
  return (
    <Section tone="muted">
      <SectionHeading
        eyebrow="Careers"
        title={coopSpotlight.heading}
        description="Hear from RLE’s CO-OP program. Apply to explore internship or cooperative education opportunities."
      />

      {DEMO_MODE && (
        <p className="mt-6 max-w-2xl border border-ink-950/10 bg-white px-5 py-4 text-body-sm text-ink-600">
          Demo note: third-party video embeds are disabled for this
          presentation. Poster frames are shown for context only.
        </p>
      )}

      <ul className="mt-12 grid gap-px bg-ink-950/10 lg:grid-cols-2">
        {coopSpotlight.videos.map((video) => (
          <li key={video.title + video.poster} className="bg-white">
            <div className="relative aspect-video bg-carbon-900">
              <Image
                src={video.poster}
                alt={video.title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-carbon-950/35" aria-hidden />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="text-label text-ink-300">CO-OP spotlight</p>
                <p className="mt-2 text-body-sm font-semibold text-white">
                  {video.title}
                </p>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-10 flex flex-col items-start justify-between gap-6 border border-ink-950/10 bg-white p-8 md:flex-row md:items-center md:p-10">
        <div>
          <p className="text-label text-ink-500">Join Our Team</p>
          <p className="mt-3 text-display-sm text-ink-950">
            We’re always on the lookout for great talent to add to our team.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button href={coopSpotlight.ctaHref} variant="accent" external>
            {coopSpotlight.ctaLabel}
          </Button>
          <Button href="/contact" variant="ghost">
            Contact for careers
          </Button>
        </div>
      </div>
    </Section>
  );
}
