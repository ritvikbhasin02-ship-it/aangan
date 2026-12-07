import { pageMeta } from "@/lib/seo";
import { fundedBy } from "@/data/pages";
import { PageHeader } from "@/components/PageHeader";
import { FunderCards } from "@/components/FunderCards";
import { CtaBand } from "@/components/CtaBand";

export const metadata = pageMeta({
  title: fundedBy.title,
  description:
    "Aangan, a children's welfare trust in formation, is funded first by a share of the profits of two businesses, Zari and Good Dog.",
  path: "/funded-by",
});

export default function FundedByPage() {
  return (
    <>
      <PageHeader eyebrow={fundedBy.eyebrow} title={fundedBy.title} lede={fundedBy.lede} trail={[{ name: "Funded by" }]} />

      <section aria-label="The two businesses" className="wrap pt-16 md:pt-24">
        <div className="max-w-3xl space-y-5 text-lg text-ink-soft">
          {fundedBy.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <div className="mt-12">
          <FunderCards />
        </div>
      </section>

      <section aria-labelledby="why-h" className="wrap grid gap-12 pt-20 md:grid-cols-[1fr_1.4fr] md:gap-20 md:pt-28">
        <div>
          <p className="eyebrow text-plum">The thinking</p>
          <h2 id="why-h" className="mt-3 text-4xl sm:text-5xl">{fundedBy.why.heading}</h2>
        </div>
        <div className="space-y-5 text-lg text-ink-soft">
          {fundedBy.why.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </section>

      <section aria-labelledby="safe-h" className="mt-20 bg-white py-20 md:mt-28 md:py-28">
        <div className="wrap grid gap-12 md:grid-cols-2 md:gap-20">
          <div>
            <p className="eyebrow text-plum">Clear lines</p>
            <h2 id="safe-h" className="mt-3 text-4xl sm:text-5xl">{fundedBy.safeguards.heading}</h2>
          </div>
          <ul className="space-y-3">
            {fundedBy.safeguards.items.map((item) => (
              <li key={item} className="flex gap-4 rounded-xl border border-indigo/15 bg-paper p-5">
                <span aria-hidden="true" className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-plum" />
                <span className="text-lg">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand source="funded-by" />
    </>
  );
}
