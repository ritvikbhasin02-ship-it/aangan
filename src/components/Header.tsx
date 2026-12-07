"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navItems } from "@/data/nav";
import { siteConfig } from "@/site.config";
import { Logo } from "./Art";

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Close the menu on Escape (links close it on click).
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-40 border-b border-indigo/10 bg-white/95 backdrop-blur">
      <div className="wrap flex items-center justify-between gap-6 py-3">
        <Link href="/" aria-label="Aangan, home" className="flex items-center gap-3 no-underline">
          <Logo />
          <span className="font-display text-2xl font-semibold tracking-tight text-indigo">{siteConfig.name}</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`link-u py-1 text-[0.95rem] font-medium ${isActive(item.href) ? "text-plum" : "text-ink"}`}
            >
              {item.label}
            </Link>
          ))}
          <Link href="/support#updates" className="btn btn-solid !min-h-10 !px-5 !py-2 !text-sm">
            Get updates
          </Link>
        </nav>

        <button
          type="button"
          className="-mr-2 rounded p-2 text-sm font-semibold text-indigo lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-indigo/10 bg-white pb-6 lg:hidden">
          <ul className="wrap flex flex-col">
            {navItems.map((item) => (
              <li key={item.href} className="border-b border-indigo/10">
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className="block py-4 font-display text-2xl font-semibold text-indigo"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="wrap mt-6">
            <Link href="/support#updates" onClick={() => setOpen(false)} className="btn btn-solid w-full">
              Get updates
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
