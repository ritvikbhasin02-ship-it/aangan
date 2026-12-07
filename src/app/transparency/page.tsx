import { pageMeta } from "@/lib/seo";
import { transparency } from "@/data/pages";
import { PageHeader } from "@/components/PageHeader";

export const metadata = pageMeta({
  title: transparency.title,
  description: "We'll publish where every rupee comes from and where it goes. Reports will appear once Aangan is operating.",
  path: "/transparency",
});

export default function TransparencyPage() {
  return (
    <>
      <PageHeader title={transparency.title} lede={transparency.lede} />
      <div className="mx-auto max-w-5xl px-5 py-14">
        <p className="max-w-3xl text-lg">{transparency.body}</p>
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {transparency.emptyStates.map((s) => (
            <li key={s.id} className="rounded-2xl border-2 border-dashed border-indigo/40 bg-sage/10 p-6">
              <h2 className="text-xl font-semibold">{s.title}</h2>
              <p className="mt-3 text-ink/85">{s.empty}</p>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
