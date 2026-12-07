import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { programsPage } from "@/data/pages";
import { programs } from "@/data/programs";
import { PageHeader } from "@/components/PageHeader";
import { SmartImage } from "@/components/SmartImage";
import { ProgramIcon } from "@/components/Art";
import { CtaBand } from "@/components/CtaBand";

export const metadata = pageMeta({
  title: programsPage.title,
  description:
    "Six planned focus areas for Aangan, a welfare trust in formation: education, nutrition, health, safe spaces, street dogs and warm clothes. None is running yet.",
  path: "/programs",
});

export default function ProgramsPage() {
  return (
    <>
      <PageHeader
        eyebrow={programsPage.eyebrow}
        title={programsPage.title}
        lede={programsPage.lede}
        trail={[{ name: "Programs" }]}
      />

      <section aria-label="Planned focus areas" className="wrap pt-16 md:pt-24">
        <ul className="space-y-16 md:space-y-24">
          {programs.map((p, i) => (
            <li key={p.id} className="grid items-center gap-8 md:grid-cols-2 md:gap-16">
              <Link href={`/programs/${p.id}`} className={`group block no-underline ${i % 2 === 1 ? "md:order-2" : ""}`} aria-label={`${p.title}: read more`} tabIndex={-1}>
                <SmartImage
                  src={p.image}
                  alt={p.imageAlt}
                  ratio="aspect-[4/3]"
                  sizes="(min-width: 768px) 45vw, 100vw"
                  showLabel={false}
                  className="rounded-2xl"
                  imgClassName="transition-transform duration-[900ms] ease-out motion-safe:group-hover:scale-[1.04]"
                />
              </Link>
              <div>
                <div className="flex items-center gap-3">
                  <ProgramIcon id={p.id} size={44} />
                  <p className="rounded-full bg-sage-light px-3 py-0.5 text-sm font-medium text-ink">{p.status}</p>
                </div>
                <h2 className="mt-5 text-4xl sm:text-5xl">{p.title}</h2>
                <p className="mt-4 text-lg text-ink-soft">{p.lede}</p>
                <ul className="mt-5 space-y-2 text-ink-soft">
                  {p.ideas.slice(0, 3).map((idea) => (
                    <li key={idea.title} className="flex gap-3">
                      <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-plum" />
                      {idea.title}
                    </li>
                  ))}
                </ul>
                <Link href={`/programs/${p.id}`} className="btn btn-line mt-8">
                  Read about {p.title.toLowerCase()}
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="approach-h" className="mt-24 bg-white py-20 md:mt-32 md:py-28">
        <div className="wrap grid gap-12 md:grid-cols-[1fr_1.4fr] md:gap-20">
          <div>
            <p className="eyebrow text-plum">Our approach</p>
            <h2 id="approach-h" className="mt-3 text-4xl sm:text-5xl">{programsPage.approach.heading}</h2>
          </div>
          <div className="space-y-5 text-lg text-ink-soft">
            {programsPage.approach.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
        <ol className="wrap mt-14 grid gap-6 md:grid-cols-4">
          {programsPage.steps.map((s, i) => (
            <li key={s.title} className="border-t-[3px] border-indigo pt-6">
              <p className="eyebrow text-plum">Step {i + 1}</p>
              <h3 className="mt-2 text-2xl">{s.title}</h3>
              <p className="mt-3 text-ink-soft">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <CtaBand source="programs" />
    </>
  );
}
