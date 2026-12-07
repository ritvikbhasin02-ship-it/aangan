import Link from "next/link";
import { footerLinks, formationNotice } from "@/data/nav";
import { siteConfig } from "@/site.config";

export function Footer() {
  return (
    <footer className="mt-24 bg-indigo text-cream">
      <div className="mx-auto max-w-5xl px-5 py-12 grid gap-8 sm:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="font-display text-2xl font-semibold">{siteConfig.name}</p>
          <p className="mt-1 text-cream/90">{siteConfig.tagline}</p>
          <p className="mt-4 max-w-md text-sm text-cream/90">{formationNotice}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="grid gap-1 text-sm">
            {footerLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-cream underline hover:text-sage">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
