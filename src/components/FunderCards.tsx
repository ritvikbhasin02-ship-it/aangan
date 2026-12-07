import { funders } from "@/data/funders";
import { siteConfig } from "@/site.config";

function urlFor(envVar: "NEXT_PUBLIC_FASHION_URL" | "NEXT_PUBLIC_DOG_URL"): string {
  const raw = envVar === "NEXT_PUBLIC_FASHION_URL" ? siteConfig.links.fashionUrl : siteConfig.links.dogUrl;
  try {
    const u = new URL(raw);
    return u.protocol === "https:" || u.protocol === "http:" ? u.toString() : "";
  } catch {
    return "";
  }
}

export function FunderCards() {
  return (
    <ul className="grid gap-5 sm:grid-cols-2">
      {funders.map((f) => {
        const href = urlFor(f.envVar);
        return (
          <li key={f.id} className="rounded-2xl border border-indigo/20 bg-sage/10 p-6">
            <h3 className="text-2xl font-semibold">{f.name}</h3>
            <p className="mt-1 text-ink/90">{f.kind}</p>
            <p className="mt-4">
              {href ? (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-indigo underline hover:text-plum"
                >
                  Visit {f.name}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : (
                <span className="text-ink/85">Website link coming soon.</span>
              )}
            </p>
          </li>
        );
      })}
    </ul>
  );
}
