import { Container } from "@/components/ui/Container";

type LegalSection = {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  paragraphsAfter?: string[];
  bulletsAfter?: string[];
  paragraphsFinal?: string[];
};

type LegalDocumentProps = {
  title: string;
  lastUpdated?: string;
  notice?: string;
  sections: LegalSection[];
};

export function LegalDocument({
  title,
  lastUpdated,
  notice,
  sections,
}: LegalDocumentProps) {
  return (
    <div className="bg-offwhite-50">
      <Container width="narrow" className="py-16 md:py-24">
        <div className="mb-6 flex items-center gap-3">
          <span className="accent-mark" aria-hidden />
          <span className="text-label text-ink-500">Legal</span>
        </div>
        <h1 className="text-display-xl text-ink-950">{title}</h1>
        {lastUpdated && (
          <p className="mt-4 text-body-sm text-ink-500">
            Updated {lastUpdated}
          </p>
        )}
        {notice && (
          <p className="mt-8 border border-ink-950/10 bg-white p-5 text-body text-ink-600">
            {notice}
          </p>
        )}

        <div className="mt-12 space-y-12">
          {sections.map((section) => (
            <section key={section.title} className="scroll-mt-28">
              <h2 className="text-display-sm text-ink-950">{section.title}</h2>
              <div className="mt-4 space-y-4 text-body text-ink-600">
                {section.paragraphs?.map((paragraph) => (
                  <p key={paragraph.slice(0, 64)}>{paragraph}</p>
                ))}
                {section.bullets && (
                  <ul className="list-disc space-y-2 pl-5">
                    {section.bullets.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
                {section.paragraphsAfter?.map((paragraph) => (
                  <p key={paragraph.slice(0, 64)}>{paragraph}</p>
                ))}
                {section.bulletsAfter && (
                  <ul className="list-disc space-y-2 pl-5">
                    {section.bulletsAfter.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
                {section.paragraphsFinal?.map((paragraph) => (
                  <p key={paragraph.slice(0, 64)}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </Container>
    </div>
  );
}
