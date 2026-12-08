/**
 * Central brand / palette / flags / mode config for Aangan.
 * NEXT_PUBLIC_* values are inlined at build time (re-build after changing them).
 */

export type SiteMode = "preview" | "prelaunch" | "live";

function parseMode(value: string | undefined): SiteMode {
  return value === "prelaunch" || value === "live" ? value : "preview";
}

const mode = parseMode(process.env.NEXT_PUBLIC_SITE_MODE);

function cleanUrl(value: string | undefined, fallback: string): string {
  const v = (value ?? "").trim().replace(/\/+$/, "");
  return v || fallback;
}

export const siteConfig = {
  name: "Aangan",
  tagline: "Care, passed on.",
  descriptor: "A children's welfare trust in formation",
  description:
    "Aangan is a children's welfare trust in formation, funded by two working businesses so the work doesn't wait for the next donation.",
  /** Canonical base URL. Set NEXT_PUBLIC_SITE_URL in production. */
  url: cleanUrl(process.env.NEXT_PUBLIC_SITE_URL, process.env.NODE_ENV === "production" ? "https://aangan-mu.vercel.app" : "http://localhost:3000"),
  locale: "en_IN",

  /** preview (noindex + ribbon) | prelaunch (indexable, no donations) | live */
  mode,

  /**
   * Palette. Keep in sync with the @theme block in src/app/globals.css.
   * Used where CSS variables are unavailable (e.g. the OG image).
   */
  palette: {
    paper: "#F6F7F6",
    white: "#FFFFFF",
    ink: "#1B1E27",
    indigo: "#273469",
    indigoDeep: "#1B2550",
    sage: "#7F9D8A",
    sageLight: "#C6D6CC",
    plum: "#7A3B5E",
    greige: "#E6E7E5",
  },

  flags: {
    isPreview: mode === "preview",
    isPrelaunch: mode === "prelaunch",
    isLive: mode === "live",
    /** One of the three conditions that must hold before /api/donate opens. */
    donationsEnabled: process.env.NEXT_PUBLIC_DONATIONS_ENABLED === "true",
    gaId: (process.env.NEXT_PUBLIC_GA_ID ?? "").trim(),
  },

  links: {
    fashionUrl: (process.env.NEXT_PUBLIC_FASHION_URL ?? "https://zari-tau.vercel.app").trim(),
    dogUrl: (process.env.NEXT_PUBLIC_DOG_URL ?? "https://good-dog-theta.vercel.app").trim(),
    // TODO_REAL_DATA: public contact email (set NEXT_PUBLIC_CONTACT_EMAIL)
    contactEmail: (process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "").trim(),
  },
} as const;

export type SiteConfig = typeof siteConfig;
