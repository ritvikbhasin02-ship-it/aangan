import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { transparency } from "@/data/pages";
import { PageHeader } from "@/components/PageHeader";
import { CtaBand } from "@/components/CtaBand";

export const metadata = pageMeta({
  title: transparency.title,
  description:
    "How Aangan, a children's welfare trust in formation, intends to show where every rupee comes from and where it goes. Reports will appear once we are operating.",
  path: "/transparency",
});

export default function TransparencyPage() {
  return (
    <>
      <PageHeader
        eyebrow={transparency.eyebrow}
        title={transparency.title}
        lede={transparency.lede}
        trail={[{ name: "Transparency" }]}
      />

      <section aria-labelledby="promise-h" className="wrap grid gap-12 pt-16 md:grid-cols-[1fr_1.4fr] md:gap-20 md:pt-24">
        <div>
          <p className="eyebrow text-plum">Our promise</p>
          <h2 id="promise-h" className="mt-3 text-4xl sm:text-5xl">Open books, from the start</h2>
        </div>
        <p className="font-display text-2xl leading-snug text-ink sm:text-3xl">{transparency.body}</p>
      </section>

      <section aria-labelledby="flow-h" className="wrap pt-20 md:pt-28">
        <p className="eyebrow text-plum">How funds will flow</p>
        <h2 id="flow-h" className="mt-3 text-4xl sm:text-5xl">In, held, spent, reported</h2>
        <p className="mt-4 max-w-2xl text-ink-soft">
          This is how we intend the money to move once we are operating. No money has moved yet.
        </p>
        <ol className="mt-12 grid gap-6 md:grid-cols-4">
          {transparency.flow.map((f, i) => (
            <li key={f.title} className="relative rounded-2xl border border-indigo/15 bg-white p-7">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo font-display text-lg font-semibold text-white">
                {i + 1}
              </span>
              <h3 className="mt-5 text-3xl">{f.title}</h3>
              <p className="mt-3 text-ink-soft">{f.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="reports-h" className="mt-20 bg-white py-20 md:mt-28 md:py-28">
        <div className="wrap">
          <p className="eyebrow text-plum">{transparency.emptyHeading}</p>
          <h2 id="reports-h" className="mt-3 text-4xl sm:text-5xl">Where the reports will live</h2>
          <p className="mt-4 max-w-2xl text-ink-soft">{transparency.emptyIntro}</p>
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {transparency.emptyStates.map((s) => (
              <li key={s.id} className="flex min-h-56 flex-col rounded-2xl border-2 border-dashed border-indigo/30 bg-paper p-7">
                <h3 className="text-2xl">{s.title}</h3>
                <p className="mt-auto pt-10 text-ink-soft">{s.empty}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="commit-h" className="wrap grid gap-12 pt-20 md:grid-cols-2 md:gap-20 md:pt-28">
        <div>
          <p className="eyebrow text-plum">Commitments</p>
          <h2 id="commit-h" className="mt-3 text-4xl sm:text-5xl">{transparency.commitments.heading}</h2>
          <p className="mt-5 max-w-md text-ink-soft">
            These are the standards we will hold ourselves to. You can read about the funding on the{" "}
            <Link href="/funded-by" className="text-indigo underline hover:text-plum">Funded by</Link> page.
          </p>
        </div>
        <ul className="space-y-3">
          {transparency.commitments.items.map((item) => (
            <li key={item} className="flex gap-4 rounded-xl border border-indigo/15 bg-white p-5">
              <span aria-hidden="true" className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-plum" />
              <span className="text-lg">{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <CtaBand source="transparency" />
    </>
  );
}
