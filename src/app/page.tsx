import { SiteShell } from "@/components/layout/SiteShell";
import {
  Hero,
  ValueProposition,
  ServicesShowcase,
  FeaturedProjects,
  CompanyOverview,
  ContactCta,
} from "@/components/home";

export default function HomePage() {
  return (
    <SiteShell transparentHeader>
      <Hero />
      <ValueProposition />
      <ServicesShowcase />
      <FeaturedProjects />
      <CompanyOverview />
      <ContactCta />
    </SiteShell>
  );
}