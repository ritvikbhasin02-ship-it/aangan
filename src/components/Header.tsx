import Link from "next/link";
import { navItems } from "@/data/nav";
import { siteConfig } from "@/site.config";
import { Logo } from "./Art";

export function Header() {
  return (
    <header className="border-b border-indigo/15 bg-cream">
      <div className="mx-auto max-w-5xl px-5 py-4 flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
        <Link href="/" className="flex items-center gap-3 no-underline">
          <Logo />
          <span className="font-display text-2xl font-semibold text-indigo">{siteConfig.name}</span>
        </Link>
        <nav aria-label="Main">
          <ul className="flex flex-wrap gap-x-5 gap-y-1 text-[0.95rem]">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="py-1 text-ink no-underline hover:text-plum hover:underline"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
