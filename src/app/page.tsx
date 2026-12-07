import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { home } from "@/data/pages";
import { programs } from "@/data/programs";
import { HeroArt, ProgramIcon } from "@/components/Art";
import { FunderCards } from "@/components/FunderCards";
import { SubscribeForm } from "@/components/SubscribeForm";

export const metadata = pageMeta({
  title: "Care, passed on.",
  description:
    "Aangan is a children's welfare trust in formation, funded by two working businesses so the work doesn't wait for the next donation.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <section className="bg-sage/10 border-b border-indigo/15">
        <div className="mx-auto max-w-5xl px-5 py-16 sm:py-24 grid gap-12 md:grid-cols-[1.2fr_1fr] items-center">
          <div>
            <p className="text-sm font-medium uppercase tracking-widest text-plum">Trust in formation</p>
            <h1 className="mt-3 text-5xl sm:text-6xl font-semibold">{home.heroTitle}</h1>
            <p className="mt-5 max-w-xl text-xl text-ink/90">{home.heroSub}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href={home.ctaPrimary.href}
                className="rounded-lg bg-indigo px-6 py-3 font-medium text-cream no-underline hover:bg-plum"
              >
                {home.ctaPrimary.label}
              </Link>
              <Link
                href={home.ctaSecondary.href}
                className="rounded-lg border-2 border-indigo px-6 py-3 font-medium text-indigo no-underline hover:border-plum hover:text-plum"
              >
                {home.ctaSecondary.label}
              </Link>
            </div>
          </div>
          <HeroArt className="w-full h-auto" />
        </div>
      </section>

      <section id="idea" className="mx-auto max-w-5xl px-5 pt-20 scroll-mt-6">
        <h2 className="text-3xl sm:text-4xl font-semibold">{home.idea.heading}</h2>
        <p className="mt-5 max-w-3xl font-display text-2xl leading-snug text-ink">{home.idea.body}</p>
      </section>

      <section id="programs" className="mx-auto max-w-5xl px-5 pt-20 scroll-mt-6">
        <h2 className="text-3xl sm:text-4xl font-semibold">{home.programs.heading}</h2>
        <p className="mt-3 text-ink/85">{home.programs.intro}</p>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2">
          {programs.map((p) => (
            <li key={p.id} className="rounded-2xl border border-indigo/20 bg-cream p-6">
              <ProgramIcon id={p.id} />
              <h3 className="mt-4 text-xl font-semibold">{p.title}</h3>
              <p className="mt-1 text-ink/90">{p.description}</p>
              <p className="mt-3 inline-block rounded-full bg-sage/25 px-3 py-0.5 text-sm text-ink">
                {p.status}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section id="transparency" className="mx-auto max-w-5xl px-5 pt-20 scroll-mt-6">
        <div className="rounded-3xl bg-indigo px-6 py-10 sm:px-12 text-cream">
          <h2 className="text-3xl sm:text-4xl font-semibold text-cream">{home.promise.heading}</h2>
          <p className="mt-4 max-w-2xl text-lg text-cream/95">{home.promise.body}</p>
          <Link href="/transparency" className="mt-6 inline-block font-medium text-cream underline hover:text-sage">
            See the transparency page
          </Link>
        </div>
      </section>

      <section id="funded" className="mx-auto max-w-5xl px-5 pt-20 scroll-mt-6">
        <h2 className="text-3xl sm:text-4xl font-semibold">{home.funded.heading}</h2>
        <p className="mt-3 text-ink/85">{home.funded.intro}</p>
        <div className="mt-8">
          <FunderCards />
        </div>
      </section>

      <section id="updates" className="mx-auto max-w-5xl px-5 pt-20 scroll-mt-6">
        <h2 className="text-3xl sm:text-4xl font-semibold">{home.updates.heading}</h2>
        <p className="mt-3 mb-6 max-w-xl text-ink/90">{home.updates.body}</p>
        <SubscribeForm source="home" />
      </section>
    </>
  );
}
