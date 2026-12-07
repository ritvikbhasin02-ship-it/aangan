import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { home } from "@/data/pages";
import { programs } from "@/data/programs";
import { newsPosts } from "@/data/news";
import { siteConfig } from "@/site.config";
import { SmartImage } from "@/components/SmartImage";
import { ProgramCard } from "@/components/ProgramCard";
import { FunderCards } from "@/components/FunderCards";
import { SubscribeForm } from "@/components/SubscribeForm";
import { Accordion } from "@/components/Accordion";
import { PullQuote } from "@/components/PullQuote";

export const metadata = {
  ...pageMeta({
    title: "Care, passed on.",
    description:
      "Aangan is a children's welfare trust in formation, funded by two working businesses so the work doesn't wait for the next donation.",
    path: "/",
  }),
  title: { absolute: `${siteConfig.name} | ${siteConfig.tagline} A children's welfare trust in formation` },
};

export default function HomePage() {
  const post = newsPosts[0];
  return (
    <>
      {/* 1. Full-bleed hero */}
      <section aria-label="Introduction" className="on-dark relative isolate overflow-hidden bg-indigo-deep text-white">
        <SmartImage
          src="/images/hero.jpg"
          alt="Warm morning light across a quiet school courtyard, with small desks and books set out for the day"
          className="absolute inset-0 -z-10 h-full"
          sizes="100vw"
          priority
          showLabel={false}
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-indigo-deep/90 via-indigo-deep/50 to-indigo-deep/20" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-indigo-deep/70 to-transparent" />
        <div className="wrap flex min-h-[78vh] flex-col justify-end pb-16 pt-32 md:min-h-[84vh] md:pb-24">
          <p className="eyebrow rise text-sage-light">{home.heroEyebrow}</p>
          <h1 className="rise-2 mt-5 max-w-3xl text-6xl leading-[1] md:text-8xl">{home.heroTitle}</h1>
          <p className="rise-3 mt-6 max-w-xl text-lg leading-relaxed text-white sm:text-xl">{home.heroSub}</p>
          <div className="rise-3 mt-9 flex flex-wrap gap-4">
            <Link href={home.ctaPrimary.href} className="btn btn-solid">
              {home.ctaPrimary.label}
            </Link>
            <Link href={home.ctaSecondary.href} className="btn btn-line">
              {home.ctaSecondary.label}
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Values band */}
      <section aria-label="What we stand for" className="border-b border-indigo/10 bg-white">
        <ul className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-5 text-xs font-semibold uppercase tracking-[0.18em] text-indigo">
          {home.values.map((v, i) => (
            <li key={v} className="flex items-center gap-8">
              {v}
              {i < home.values.length - 1 && (
                <span aria-hidden="true" className="hidden h-1.5 w-1.5 rounded-full bg-plum md:block" />
              )}
            </li>
          ))}
        </ul>
      </section>

      {/* 3. The idea */}
      <section id="idea" aria-labelledby="idea-h" className="wrap scroll-mt-24 pt-24 md:pt-32">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
          <div>
            <p className="eyebrow text-plum">{home.idea.eyebrow}</p>
            <h2 id="idea-h" className="mt-3 text-4xl sm:text-5xl">{home.idea.heading}</h2>
            <p className="mt-6 font-display text-2xl leading-snug text-ink sm:text-3xl">{home.idea.lead}</p>
          </div>
          <div className="space-y-5 text-lg text-ink-soft">
            {home.idea.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
        <ol className="mt-14 grid gap-6 md:grid-cols-3">
          {home.idea.steps.map((s, i) => (
            <li key={s.title} className="rounded-2xl border border-indigo/15 bg-white p-7">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo font-display text-lg font-semibold text-white">
                {i + 1}
              </span>
              <h3 className="mt-5 text-2xl">{s.title}</h3>
              <p className="mt-3 text-ink-soft">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* 4. Programs preview */}
      <section id="programs" aria-labelledby="programs-h" className="wrap scroll-mt-24 pt-24 md:pt-32">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow text-plum">{home.programs.eyebrow}</p>
            <h2 id="programs-h" className="mt-3 text-4xl sm:text-5xl">{home.programs.heading}</h2>
            <p className="mt-4 max-w-xl text-ink-soft">{home.programs.intro}</p>
          </div>
          <Link href="/programs" className="link-u font-medium text-indigo">
            About all four programs
          </Link>
        </div>
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {programs.map((p) => (
            <li key={p.id}>
              <ProgramCard program={p} />
            </li>
          ))}
        </ul>
      </section>

      {/* 5. Quote band */}
      <section className="on-dark mt-24 bg-indigo py-20 text-white md:mt-32 md:py-28">
        <div className="wrap-narrow">
          <PullQuote dark cite="The spirit of Aangan">
            Steady care that doesn&apos;t wait for the next appeal.
          </PullQuote>
        </div>
      </section>

      {/* 6. Transparency promise */}
      <section id="transparency" aria-labelledby="promise-h" className="wrap scroll-mt-24 pt-24 md:pt-32">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="eyebrow text-plum">{home.promise.eyebrow}</p>
            <h2 id="promise-h" className="mt-3 text-4xl sm:text-5xl">{home.promise.heading}</h2>
            <p className="mt-6 max-w-xl text-lg text-ink-soft">{home.promise.body}</p>
            <Link href="/transparency" className="btn btn-line mt-8">
              See the transparency page
            </Link>
          </div>
          <ul className="space-y-4">
            {home.promise.points.map((pt, i) => (
              <li key={pt} className="flex items-center gap-5 rounded-2xl border border-indigo/15 bg-white p-6">
                <span className="font-display text-3xl font-semibold text-plum">0{i + 1}</span>
                <span className="text-lg text-ink">{pt}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. Funded by */}
      <section id="funded" aria-labelledby="funded-h" className="wrap scroll-mt-24 pt-24 md:pt-32">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow text-plum">{home.funded.eyebrow}</p>
            <h2 id="funded-h" className="mt-3 text-4xl sm:text-5xl">{home.funded.heading}</h2>
            <p className="mt-4 max-w-xl text-ink-soft">{home.funded.intro}</p>
          </div>
          <Link href="/funded-by" className="link-u font-medium text-indigo">
            How the funding is meant to work
          </Link>
        </div>
        <div className="mt-10">
          <FunderCards />
        </div>
      </section>

      {/* 8. Where we are */}
      <section aria-labelledby="status-h" className="mt-24 bg-greige py-20 md:mt-32 md:py-28">
        <div className="wrap">
          <p className="eyebrow text-plum">{home.status.eyebrow}</p>
          <h2 id="status-h" className="mt-3 text-4xl sm:text-5xl">{home.status.heading}</h2>
          <p className="mt-4 max-w-xl text-ink-soft">{home.status.intro}</p>
          <ol className="mt-12 grid gap-6 md:grid-cols-4">
            {home.status.steps.map((s, i) => (
              <li key={s.title} className="border-t-[3px] border-indigo pt-6">
                <p className={`eyebrow ${i === 0 ? "text-plum" : "text-ink-soft"}`}>{s.state}</p>
                <h3 className="mt-2 text-2xl">{s.title}</h3>
                <p className="mt-3 text-ink-soft">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 9. Plain answers */}
      <section aria-labelledby="faq-h" className="wrap pt-24 md:pt-32">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <div>
            <p className="eyebrow text-plum">Plain answers</p>
            <h2 id="faq-h" className="mt-3 text-4xl sm:text-5xl">Questions we expect</h2>
            <p className="mt-4 max-w-sm text-ink-soft">Short, honest answers about where Aangan stands today.</p>
          </div>
          <Accordion items={home.faqs} />
        </div>
      </section>

      {/* 10. News teaser */}
      <section aria-labelledby="news-h" className="wrap pt-24 md:pt-32">
        <p className="eyebrow text-plum">{home.news.eyebrow}</p>
        <h2 id="news-h" className="mt-3 text-4xl sm:text-5xl">{home.news.heading}</h2>
        <Link
          href={`/news/${post.slug}`}
          className="group mt-10 grid overflow-hidden rounded-2xl border border-indigo/15 bg-white no-underline md:grid-cols-[1.1fr_1fr]"
        >
          <SmartImage
            src={post.image}
            alt={post.imageAlt}
            ratio="aspect-[16/10] md:aspect-auto"
            className="md:min-h-72"
            sizes="(min-width: 768px) 50vw, 100vw"
            showLabel={false}
            imgClassName="transition-transform duration-[900ms] ease-out motion-safe:group-hover:scale-[1.04]"
          />
          <div className="p-7 sm:p-10">
            <p className="text-sm text-ink-soft">
              <time dateTime={post.date}>{post.date}</time>
            </p>
            <h3 className="mt-3 text-3xl group-hover:underline">{post.title}</h3>
            <p className="mt-4 text-ink-soft">{post.excerpt}</p>
            <span className="mt-6 inline-block font-medium text-plum">
              Read the post <span aria-hidden="true">&rarr;</span>
            </span>
          </div>
        </Link>
      </section>

      {/* 11. Get updates */}
      <section id="updates" aria-labelledby="updates-h" className="mt-24 scroll-mt-24 bg-indigo-deep md:mt-32">
        <div className="on-dark wrap grid items-center gap-10 py-16 text-white md:grid-cols-2 md:py-24">
          <div>
            <p className="eyebrow text-sage-light">{home.updates.eyebrow}</p>
            <h2 id="updates-h" className="mt-3 text-4xl sm:text-5xl">{home.updates.heading}</h2>
            <p className="mt-5 max-w-md text-lg text-white">{home.updates.body}</p>
          </div>
          <SubscribeForm source="home" tone="dark" />
        </div>
      </section>
    </>
  );
}
