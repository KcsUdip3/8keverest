import { FooterSection } from "@/components/landing/footer-section";
import { Navigation } from "@/components/landing/navigation";

/** Frame for every public page: skip-link target, navigation and footer. */
export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navigation />
      <main id="main">{children}</main>
      <FooterSection />
    </>
  );
}
