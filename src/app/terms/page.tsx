import { pageMeta } from "@/lib/seo";
import { terms } from "@/data/pages";
import { PageHeader } from "@/components/PageHeader";

export const metadata = pageMeta({
  title: terms.title,
  description: "Terms for the Aangan website. Draft pending legal review.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <PageHeader title={terms.title} lede={terms.lede} />
      <div className="mx-auto max-w-3xl px-5 py-14 space-y-8">
        {terms.sections.map((s) => (
          <section key={s.heading}>
            <h2 className="text-2xl font-semibold">{s.heading}</h2>
            {s.body.map((p) => (
              <p key={p} className="mt-3">
                {p}
              </p>
            ))}
          </section>
        ))}
      </div>
    </>
  );
}
