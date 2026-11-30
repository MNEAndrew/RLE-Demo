import { DemoBanner } from "@/components/layout/DemoBanner";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

type SiteShellProps = {
  children: React.ReactNode;
  transparentHeader?: boolean;
};

export function SiteShell({
  children,
  transparentHeader = true,
}: SiteShellProps) {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <div className="sticky top-0 z-50">
        <DemoBanner />
        <Header transparent={transparentHeader} />
      </div>
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
    </>
  );
}
