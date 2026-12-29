import Image from "next/image";
import Link from "next/link";
import footerArt from "@/public/images/footer.jpeg";
import { navLinks, site } from "@/lib/site";

const serviceLinks = [
  { name: "Label services", href: "/services#label-services" },
  { name: "Compare services", href: "/services#comparison" },
  { name: "Royalty estimator", href: "/distribution#royalties" },
  { name: "Delivery times", href: "/platforms#delivery" },
  { name: "Release checklist", href: "/how-it-works#checklist" },
  { name: "Questions", href: "/how-it-works#faq" },
];

const linkClass = "inline-flex min-h-11 items-center underline-offset-4 hover:underline lg:min-h-9";

export function FooterSection() {
  return (
    <footer className="relative isolate overflow-hidden">
      <div className="wrap grid gap-x-10 gap-y-12 pt-20 lg:grid-cols-12 lg:pt-28">
        <div className="lg:col-span-6">
          <p className="font-display text-display-md">
            Talk to us
            <br />
            in {site.location.split(",")[0]}.
          </p>
          <ul className="mt-6 text-lead">
            <li><a href={`mailto:${site.email}`} className="link inline-flex min-h-11 items-center">{site.email}</a></li>
            <li><a href={site.phoneHref} className="link inline-flex min-h-11 items-center">{site.phone}</a></li>
          </ul>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-6">
          <ul>
            {navLinks.map((link) => (
              <li key={link.href}><Link href={link.href} className={linkClass}>{link.name}</Link></li>
            ))}
          </ul>
          <ul>
            {serviceLinks.map((link) => (
              <li key={link.href}><Link href={link.href} className={linkClass}>{link.name}</Link></li>
            ))}
          </ul>
          <ul>
            <li><Link href="/signup" className={linkClass}>Create account</Link></li>
            <li><Link href="/login" className={linkClass}>Artist login</Link></li>
            <li><a href={site.instagram} className={linkClass}>Instagram</a></li>
            <li><a href={site.youtube} className={linkClass}>YouTube</a></li>
          </ul>
        </nav>
      </div>

      <div className="relative mt-4 h-[clamp(15rem,34vw,38rem)]">
        <Image src={footerArt} alt="" fill sizes="100vw" className="engraving object-cover object-[50%_72%]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,var(--ground),transparent_35%,transparent_70%,var(--ground))]" />
      </div>
      <div className="wrap flex flex-wrap justify-between gap-x-8 gap-y-2 py-6 text-sm text-bone-soft">
        <p>© {new Date().getFullYear()} {site.legalName}</p>
        <p>{site.location}</p>
      </div>
    </footer>
  );
}
