import { pageMeta } from "@/lib/seo";
import { programsPage } from "@/data/pages";
import { programs } from "@/data/programs";
import { PageHeader } from "@/components/PageHeader";
import { ProgramIcon } from "@/components/Art";

export const metadata = pageMeta({
  title: programsPage.title,
  description: "Four planned focus areas for Aangan: education, nutrition, health and safe spaces. None is running yet.",
  path: "/programs",
});

export default function ProgramsPage() {
  return (
    <>
      <PageHeader title={programsPage.title} lede={programsPage.lede} />
      <ul className="mx-auto max-w-5xl px-5 py-14 grid gap-6 sm:grid-cols-2">
        {programs.map((p) => (
          <li key={p.id} className="rounded-2xl border border-indigo/20 p-7">
            <ProgramIcon id={p.id} />
            <h2 className="mt-4 text-2xl font-semibold">{p.title}</h2>
            <p className="mt-2">{p.description}</p>
            <p className="mt-4 inline-block rounded-full bg-sage/25 px-3 py-0.5 text-sm">{p.status}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
