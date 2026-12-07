import { pageMeta } from "@/lib/seo";
import { privacy } from "@/data/pages";
import { PageHeader } from "@/components/PageHeader";

export const metadata = pageMeta({
  title: privacy.title,
  description: "Privacy for the Aangan website. Draft pending legal review.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHeader title={privacy.title} lede={privacy.lede} />
      <div className="mx-auto max-w-3xl px-5 py-14 space-y-8">
        {privacy.sections.map((s) => (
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
