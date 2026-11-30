import { SiteShell } from "@/components/layout/SiteShell";
import { LegalDocument } from "@/components/pages/LegalDocument";
import { privacyPolicy } from "@/data/privacy";

export const metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Resource Lighting and Energy, Inc.—how personal information is collected, used, and shared. Updated July 2023.",
};

export default function PrivacyPage() {
  return (
    <SiteShell transparentHeader={false}>
      <LegalDocument
        title={privacyPolicy.title}
        lastUpdated={privacyPolicy.lastUpdated}
        sections={privacyPolicy.sections}
      />
    </SiteShell>
  );
}
