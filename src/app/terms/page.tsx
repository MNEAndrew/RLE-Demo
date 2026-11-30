import { SiteShell } from "@/components/layout/SiteShell";
import { LegalDocument } from "@/components/pages/LegalDocument";
import { termsOfUse } from "@/data/terms";

export const metadata = {
  title: "Terms & Conditions",
  description:
    "Terms of use for the Resource Lighting & Energy website demonstration. Contact info@resourcele.com for live inquiries.",
};

export default function TermsPage() {
  return (
    <SiteShell transparentHeader={false}>
      <LegalDocument
        title={termsOfUse.title}
        lastUpdated={termsOfUse.lastUpdated}
        notice={termsOfUse.notice}
        sections={termsOfUse.sections}
      />
    </SiteShell>
  );
}
