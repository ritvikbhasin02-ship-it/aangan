import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { about } from "@/data/pages";
import { programs } from "@/data/programs";
import { PageHeader } from "@/components/PageHeader";
import { SmartImage } from "@/components/SmartImage";
import { PullQuote } from "@/components/PullQuote";
import { CtaBand } from "@/components/CtaBand";

export const metadata = pageMeta({
  title: about.title,
  description:
    "Aangan is a children's welfare trust in formation, being set up by its founders and funded first by two businesses. Our story, vision and values.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow={about.eyebrow} title={about.title} lede={about.lede} trail={[{ name: "About" }]} />

      <section aria-labelledby="story-h" className="wrap grid items-center gap-12 pt-16 md:grid-cols-[1.1fr_1fr] md:gap-20 md:pt-24">
        <div>
          <p className="eyebrow text-plum">{about.story.eyebrow}</p>
          <h2 id="story-h" className="mt-3 text-4xl sm:text-5xl">{about.story.heading}</h2>
          <div className="mt-6 space-y-5 text-lg text-ink-soft">
            {about.story.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
        <SmartImage
          src={about.image}
          alt={about.imageAlt}
          ratio="aspect-[4/5]"
          sizes="(min-width: 768px) 42vw, 100vw"
          priority
          className="rounded-2xl"
        />
      </section>

      <section className="on-dark mt-20 bg-indigo py-20 text-white md:mt-28 md:py-28">
        <div className="wrap-narrow">
          <PullQuote dark cite="Our name">
            {about.quote}
          </PullQuote>
          <p className="mt-8 max-w-xl text-lg text-white">
            An aangan is the open courtyard at the heart of a home. We want the trust to feel like that: ordinary,
            open and always there.
          </p>
        </div>
      </section>

      <section aria-labelledby="vision-h" className="wrap grid gap-12 pt-20 md:grid-cols-[1fr_1.4fr] md:gap-20 md:pt-28">
        <div>
          <p className="eyebrow text-plum">{about.vision.eyebrow}</p>
          <h2 id="vision-h" className="mt-3 text-4xl sm:text-5xl">{about.vision.heading}</h2>
        </div>
        <div className="space-y-5 text-lg text-ink-soft">
          {about.vision.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </section>

      <section aria-labelledby="values-h" className="mt-20 bg-white py-20 md:mt-28 md:py-28">
        <div className="wrap">
          <h2 id="values-h" className="text-4xl sm:text-5xl">What we hold to</h2>
          <ul className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {about.values.map((v, i) => (
              <li key={v.title} className="border-t-[3px] border-plum pt-6">
                <p className="eyebrow text-plum">0{i + 1}</p>
                <h3 className="mt-3 text-2xl">{v.title}</h3>
                <p className="mt-3 text-ink-soft">{v.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="isnt-h" className="wrap grid gap-12 pt-20 md:grid-cols-2 md:gap-20 md:pt-28">
        <div>
          <p className="eyebrow text-plum">Plainly</p>
          <h2 id="isnt-h" className="mt-3 text-4xl sm:text-5xl">{about.isnt.heading}</h2>
          <p className="mt-5 max-w-md text-ink-soft">
            We would rather be exact about where we stand than let anyone assume. This list will change as the
            formal steps are completed, and we will say so here.
          </p>
        </div>
        <ul className="space-y-3">
          {about.isnt.items.map((item) => (
            <li key={item} className="flex gap-4 rounded-xl border border-indigo/15 bg-white p-5">
              <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full bg-plum" />
              <span className="text-lg">{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="next-h" className="wrap pt-20 md:pt-28">
        <h2 id="next-h" className="text-3xl sm:text-4xl">Keep reading</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {programs.map((p) => (
            <li key={p.id}>
              <Link
                href={`/programs/${p.id}`}
                className="block rounded-xl border border-indigo/15 bg-white p-5 no-underline hover:border-plum"
              >
                <span className="eyebrow text-plum">Planned focus area</span>
                <span className="mt-2 block font-display text-2xl font-semibold text-indigo">{p.title}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-8 flex flex-wrap gap-x-8 gap-y-2">
          <Link href="/transparency" className="link-u font-medium text-indigo">How the money will be shown</Link>
          <Link href="/funded-by" className="link-u font-medium text-indigo">Who funds the trust</Link>
          <Link href="/trustees" className="link-u font-medium text-indigo">Trustees</Link>
        </p>
      </section>

      <CtaBand source="about" />
    </>
  );
}
