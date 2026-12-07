import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { foreign } from "@/data/pages";
import { PageHeader } from "@/components/PageHeader";
import { CtaBand } from "@/components/CtaBand";

export const metadata = pageMeta({
  title: foreign.title,
  description:
    "Aangan is not accepting foreign donations. They can be accepted only after FCRA registration and through a designated bank account.",
  path: "/foreign-donations",
});

export default function ForeignDonationsPage() {
  return (
    <>
      <PageHeader eyebrow={foreign.eyebrow} title={foreign.title} lede={foreign.lede} trail={[{ name: "Foreign donations" }]} />

      <section aria-label="Current status" className="wrap pt-16 md:pt-24">
        <div role="note" className="rounded-3xl border-l-[6px] border-plum bg-white p-8 sm:p-12">
          <p className="eyebrow text-plum">Current status</p>
          <p className="mt-3 font-display text-3xl font-semibold text-indigo sm:text-4xl">{foreign.status}</p>
          <p className="mt-5 max-w-3xl text-lg text-ink-soft">{foreign.body}</p>
        </div>
      </section>

      <section aria-labelledby="why-h" className="wrap grid gap-12 pt-20 md:grid-cols-[1fr_1.4fr] md:gap-20 md:pt-28">
        <div>
          <p className="eyebrow text-plum">The reason</p>
          <h2 id="why-h" className="mt-3 text-4xl sm:text-5xl">{foreign.why.heading}</h2>
        </div>
        <div className="space-y-5 text-lg text-ink-soft">
          {foreign.why.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </section>

      <section aria-labelledby="steps-h" className="mt-20 bg-white py-20 md:mt-28 md:py-28">
        <div className="wrap">
          <p className="eyebrow text-plum">What has to happen first</p>
          <h2 id="steps-h" className="mt-3 text-4xl sm:text-5xl">Before this page changes</h2>
          <ol className="mt-12 grid gap-6 md:grid-cols-4">
            {foreign.steps.map((s, i) => (
              <li key={s.title} className="border-t-[3px] border-indigo pt-6">
                <p className="eyebrow text-plum">Step {i + 1}</p>
                <h3 className="mt-2 text-2xl">{s.title}</h3>
                <p className="mt-3 text-ink-soft">{s.body}</p>
              </li>
            ))}
          </ol>
          <p className="mt-12 text-ink-soft">
            Questions? See the <Link href="/contact" className="text-indigo underline hover:text-plum">Contact</Link> page.
            Please do not send any foreign contribution in the meantime.
          </p>
        </div>
      </section>

      <CtaBand source="foreign" heading="Be told if this ever changes" />
    </>
  );
}
