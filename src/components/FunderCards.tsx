import { funders } from "@/data/funders";
import { siteConfig } from "@/site.config";
import { ArcPanel } from "./Art";

function urlFor(envVar: "NEXT_PUBLIC_FASHION_URL" | "NEXT_PUBLIC_DOG_URL"): string {
  const raw = envVar === "NEXT_PUBLIC_FASHION_URL" ? siteConfig.links.fashionUrl : siteConfig.links.dogUrl;
  try {
    const u = new URL(raw);
    return u.protocol === "https:" || u.protocol === "http:" ? u.toString() : "";
  } catch {
    return "";
  }
}

/** Resolved external links for the two funders (empty string when unset). */
export function funderLinks() {
  return funders.map((f) => ({ ...f, href: urlFor(f.envVar) }));
}

export function FunderCards() {
  return (
    <ul className="grid gap-6 md:grid-cols-2">
      {funderLinks().map((f, i) => (
        <li key={f.id} className="overflow-hidden rounded-2xl border border-indigo/15 bg-white">
          <div className="h-36">
            <ArcPanel tone={i === 0 ? "indigo" : "sage"} />
          </div>
          <div className="p-6 sm:p-8">
            <p className="eyebrow text-plum">{f.kind}</p>
            <h3 className="mt-2 text-3xl">{f.name}</h3>
            <p className="mt-3 text-ink-soft">{f.blurb}</p>
            <p className="mt-6">
              {f.href ? (
                <a
                  href={f.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-line"
                >
                  Visit {f.name}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : (
                <span className="text-ink-soft">Website link coming soon.</span>
              )}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
