import { pageMeta } from "@/lib/seo";
import { trustees } from "@/data/pages";
import { PageHeader } from "@/components/PageHeader";
import { CtaBand } from "@/components/CtaBand";

export const metadata = pageMeta({
  title: trustees.title,
  description:
    "Aangan's trustees will be named after registration. Aangan is a children's welfare trust in formation.",
  path: "/trustees",
});

export default function TrusteesPage() {
  return (
    <>
      <PageHeader
        eyebrow={trustees.eyebrow}
        title={trustees.title}
        lede={trustees.lede}
        trail={[{ name: "Trustees" }]}
      />

      <section aria-label="Trustees" className="wrap pt-16 md:pt-24">
        <div className="rounded-3xl border-2 border-dashed border-indigo/30 bg-white p-8 text-center sm:p-14">
          <p className="eyebrow text-plum">Not yet named</p>
          <p className="mx-auto mt-4 max-w-2xl font-display text-3xl leading-snug text-indigo sm:text-4xl">
            {trustees.body}
          </p>
        </div>
      </section>

      <section aria-labelledby="why-h" className="wrap grid gap-12 pt-20 md:grid-cols-[1fr_1.4fr] md:gap-20 md:pt-28">
        <div>
          <p className="eyebrow text-plum">Honesty first</p>
          <h2 id="why-h" className="mt-3 text-4xl sm:text-5xl">{trustees.why.heading}</h2>
        </div>
        <div className="space-y-5 text-lg text-ink-soft">
          {trustees.why.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </section>

      <section aria-labelledby="expect-h" className="mt-20 bg-white py-20 md:mt-28 md:py-28">
        <div className="wrap grid gap-12 md:grid-cols-2 md:gap-20">
          <div>
            <p className="eyebrow text-plum">Later</p>
            <h2 id="expect-h" className="mt-3 text-4xl sm:text-5xl">{trustees.expect.heading}</h2>
          </div>
          <ul className="space-y-3">
            {trustees.expect.items.map((item) => (
              <li key={item} className="flex gap-4 rounded-xl border border-indigo/15 bg-paper p-5">
                <span aria-hidden="true" className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-plum" />
                <span className="text-lg">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand source="trustees" heading="Be told when trustees are named" />
    </>
  );
}
