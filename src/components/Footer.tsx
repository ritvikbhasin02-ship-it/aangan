import Link from "next/link";
import { formationNotice } from "@/data/nav";
import { programs } from "@/data/programs";
import { siteConfig } from "@/site.config";
import { SubscribeForm } from "./SubscribeForm";
import { funderLinks } from "./FunderCards";
import { Logo } from "./Art";

const about = [
  { href: "/about", label: "About" },
  { href: "/transparency", label: "Transparency" },
  { href: "/trustees", label: "Trustees" },
  { href: "/news", label: "News" },
  { href: "/contact", label: "Contact" },
];
const support = [
  { href: "/support", label: "Support" },
  { href: "/foreign-donations", label: "Foreign donations" },
  { href: "/funded-by", label: "Funded by" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
];

function Column({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <h2 className="eyebrow !font-sans text-sage-light">{title}</h2>
      <ul className="mt-5 space-y-3">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="link-u text-sm text-white">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  const funders = funderLinks();
  return (
    <footer className="on-dark mt-24 bg-indigo-deep text-white">
      <div className="wrap py-16 md:py-20">
        <div className="grid gap-14 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <div className="flex items-center gap-3">
              <Logo size={40} />
              <p className="font-display text-3xl font-semibold">{siteConfig.name}</p>
            </div>
            <p className="mt-4 max-w-sm font-display text-2xl italic text-sage-light">{siteConfig.tagline}</p>
            <div className="mt-8">
              <p className="eyebrow text-sage-light">Get updates</p>
              <div className="mt-4">
                <SubscribeForm source="footer" tone="dark" />
              </div>
            </div>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-4">
            <Column title="The trust" links={about} />
            <Column
              title="Programs"
              links={[
                { href: "/programs", label: "All programs" },
                ...programs.map((p) => ({ href: `/programs/${p.id}`, label: p.title })),
              ]}
            />
            <Column title="Help and legal" links={support} />
            <div>
              <h2 className="eyebrow !font-sans text-sage-light">Funded by</h2>
              <ul className="mt-5 space-y-3">
                {funders.map((f) => (
                  <li key={f.id} className="text-sm">
                    {f.href ? (
                      <a href={f.href} target="_blank" rel="noopener noreferrer" className="link-u text-white">
                        {f.name}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    ) : (
                      <span className="text-white">{f.name}</span>
                    )}
                    <span className="block text-sage-light">{f.kind}</span>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>

        <div className="mt-16 border-t border-white/25 pt-8">
          <p className="max-w-3xl font-display text-xl leading-snug text-white sm:text-2xl">{formationNotice}</p>
          <p className="mt-6 text-sm text-sage-light">
            &copy; {siteConfig.name}. A trust in formation. Every program on this site is a planned focus area, and
            none is running yet.
          </p>
        </div>
      </div>
    </footer>
  );
}
