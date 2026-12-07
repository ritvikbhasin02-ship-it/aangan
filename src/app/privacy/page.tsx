import { pageMeta } from "@/lib/seo";
import { privacy } from "@/data/pages";
import { PageHeader } from "@/components/PageHeader";

export const metadata = pageMeta({
  title: privacy.title,
  description: "Privacy for the Aangan website. Draft pending legal review.",
  path: "/privacy",
});

export default function Page() {
  return (
    <>
      <PageHeader title={privacy.title} lede={privacy.lede} trail={[{ name: privacy.title }]} />
      <div className="wrap-narrow prose-legal py-14 md:py-20">
        {privacy.sections.map((s) => (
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
