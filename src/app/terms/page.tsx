import { pageMeta } from "@/lib/seo";
import { terms } from "@/data/pages";
import { PageHeader } from "@/components/PageHeader";

export const metadata = pageMeta({
  title: terms.title,
  description: "Terms for using the Aangan website. Draft pending legal review.",
  path: "/terms",
});

export default function Page() {
  return (
    <>
      <PageHeader title={terms.title} lede={terms.lede} trail={[{ name: terms.title }]} />
      <div className="wrap-narrow prose-legal py-14 md:py-20">
        {terms.sections.map((s) => (
          <section key={s.heading}>
            <h2>{s.heading}</h2>
            {s.body.map((p) => (
              <p key={p} className="text-ink-soft">
                {p}
              </p>
            ))}
          </section>
        ))}
      </div>
    </>
  );
}
