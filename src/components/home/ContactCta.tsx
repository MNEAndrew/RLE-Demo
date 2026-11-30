import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { companyContact } from "@/data/navigation";

export function ContactCta() {
  return (
    <Section tone="carbon" containerWidth="wide">
      <Reveal className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-8">
        <div className="lg:col-span-8">
          <div className="mb-5 flex items-center gap-3">
            <span className="accent-mark" aria-hidden />
            <span className="text-label text-ink-400">Next step</span>
          </div>
          <h2 className="text-display-xl max-w-3xl text-balance text-white">
            Let’s discuss your commercial energy needs.
          </h2>
          <p className="mt-6 max-w-2xl text-body-lg text-ink-300">
            Schedule a no-cost facility walkthrough and energy audit. We’ll help
            identify conservation opportunities, incentive pathways, and a
            project plan built around your sites.
          </p>
        </div>
        <div className="flex flex-col gap-4 sm:flex-row lg:col-span-4 lg:flex-col lg:items-stretch">
          <Button href="/contact" variant="accent" size="lg" className="w-full">
            Request consultation
          </Button>
          <Button
            href={companyContact.phoneHref}
            variant="secondary"
            size="lg"
            className="w-full"
          >
            Call {companyContact.phoneDisplay}
          </Button>
        </div>
      </Reveal>
    </Section>
  );
}
