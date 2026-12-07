import type { Metadata } from "next";
import { siteConfig } from "@/site.config";

/** Build per-page metadata with a canonical URL derived from NEXT_PUBLIC_SITE_URL. */
export function pageMeta(opts: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const canonical = opts.path === "/" ? "/" : opts.path;
  return {
    title: opts.title,
    description: opts.description,
    alternates: { canonical },
    openGraph: {
      title: `${opts.title} | ${siteConfig.name}`,
      description: opts.description,
      url: canonical,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type: "website",
    },
  };
}
