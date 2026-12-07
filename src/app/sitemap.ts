import type { MetadataRoute } from "next";
import { siteConfig } from "@/site.config";
import { newsPosts } from "@/data/news";

const paths = [
  "/",
  "/about",
  "/programs",
  "/transparency",
  "/trustees",
  "/support",
  "/foreign-donations",
  "/funded-by",
  "/news",
  "/contact",
  "/privacy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  // Preview is noindex: publish an empty sitemap.
  if (siteConfig.flags.isPreview) return [];
  return [
    ...paths.map((p) => ({ url: `${siteConfig.url}${p === "/" ? "" : p}` })),
    ...newsPosts.map((n) => ({ url: `${siteConfig.url}/news/${n.slug}`, lastModified: n.date })),
  ];
}
