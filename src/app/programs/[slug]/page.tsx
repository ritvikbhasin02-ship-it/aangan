import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProgram, programs } from "@/data/programs";
import { pageMeta } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SmartImage } from "@/components/SmartImage";
import { ProgramIcon } from "@/components/Art";
import { CtaBand } from "@/components/CtaBand";

export function generateStaticParams() {
  return programs.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({ params }: PageProps<"/programs/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const program = getProgram(slug);
  if (!program) return { title: "Not found" };
  return pageMeta({
    title: `${program.title}: a planned focus area`,
    description: `${program.lede} A planned focus area of Aangan, a children's welfare trust in formation. Not yet running.`,
    path: `/programs/${program.id}`,
  });
}

export default async function ProgramPage({ params }: PageProps<"/programs/[slug]">) {
  const { slug } = await params;
  const program = getProgram(slug);
  if (!program) notFound();
  const others = programs.filter((p) => p.id !== program.id);

  return (
    <>
      <section className="on-dark relative isolate overflow-hidden bg-indigo-deep text-white">
        <SmartImage
          src={program.image}
          alt={program.imageAlt}
          className="absolute inset-0 -z-10 h-full"
          sizes="100vw"
          priority
          showLabel={false}
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-indigo-deep/90 via-indigo-deep/55 to-indigo-deep/25" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-indigo-deep/70 to-transparent" />
        <div className="wrap flex min-h-[60vh] flex-col justify-end pb-14 pt-10 md:pb-20">
          <Breadcrumbs
            dark
            className="mb-auto"
            trail={[{ name: "Programs", href: "/programs" }, { name: program.title }]}
          />
          <div className="mt-24 flex items-center gap-3">
            <ProgramIcon id={program.id} size={44} />
            <p className="rounded-full bg-white px-3 py-0.5 text-sm font-semibold text-indigo">{program.status}</p>
          </div>
          <h1 className="mt-5 max-w-3xl text-5xl md:text-7xl">{program.title}</h1>
          <p className="mt-5 max-w-2xl text-lg text-white sm:text-xl">{program.lede}</p>
        </div>
      </section>

      <section className="border-b border-indigo/10 bg-greige/70">
        <p className="wrap py-4 text-sm text-ink">
          <strong className="font-semibold">Not running yet.</strong> This is a planned focus area of a trust in
          formation. Nothing here describes work that has begun.
        </p>
      </section>

      <section aria-labelledby="why-h" className="wrap grid gap-12 pt-20 md:grid-cols-[1fr_1.4fr] md:gap-20 md:pt-28">
        <div>
          <p className="eyebrow text-plum">Why it matters</p>
          <h2 id="why-h" className="mt-3 text-4xl sm:text-5xl">Why we are thinking about {program.title.toLowerCase()}</h2>
        </div>
        <div className="space-y-5 text-lg text-ink-soft">
          {program.why.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </section>

      <section aria-labelledby="ideas-h" className="mt-20 bg-white py-20 md:mt-28 md:py-28">
        <div className="wrap">
          <p className="eyebrow text-plum">What we are considering</p>
          <h2 id="ideas-h" className="mt-3 text-4xl sm:text-5xl">Ideas, not commitments</h2>
          <p className="mt-4 max-w-2xl text-ink-soft">
            These are the kinds of support we expect to look at. They may change as we learn, and none has begun.
          </p>
          <ul className="mt-12 grid gap-6 md:grid-cols-2">
            {program.ideas.map((idea, i) => (
              <li key={idea.title} className="rounded-2xl border border-indigo/15 bg-paper p-7">
                <p className="eyebrow text-plum">0{i + 1}</p>
                <h3 className="mt-2 text-2xl">{idea.title}</h3>
                <p className="mt-3 text-ink-soft">{idea.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="principles-h" className="wrap grid gap-12 pt-20 md:grid-cols-2 md:gap-20 md:pt-28">
        <div>
          <p className="eyebrow text-plum">How we intend to work</p>
          <h2 id="principles-h" className="mt-3 text-4xl sm:text-5xl">Principles we will hold ourselves to</h2>
        </div>
        <ul className="space-y-3">
          {program.principles.map((pr) => (
            <li key={pr} className="flex gap-4 rounded-xl border border-indigo/15 bg-white p-5">
              <span aria-hidden="true" className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-plum" />
              <span className="text-lg">{pr}</span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="report-h" className="on-dark mt-20 bg-indigo py-16 text-white md:mt-28 md:py-24">
        <div className="wrap grid items-center gap-8 md:grid-cols-[1.5fr_1fr]">
          <div>
            <p className="eyebrow text-sage-light">Openness</p>
            <h2 id="report-h" className="mt-3 text-4xl">How we will report</h2>
            <p className="mt-5 max-w-2xl text-lg text-white">{program.reporting}</p>
          </div>
          <div className="md:justify-self-end">
            <Link href="/transparency" className="btn btn-solid">
              Our transparency promise
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="more-h" className="wrap pt-20 md:pt-28">
        <h2 id="more-h" className="text-3xl sm:text-4xl">The other planned focus areas</h2>
        <ul className="mt-8 grid gap-6 md:grid-cols-3">
          {others.map((p) => (
            <li key={p.id}>
              <Link
                href={`/programs/${p.id}`}
                className="group block overflow-hidden rounded-2xl border border-indigo/15 bg-white no-underline hover:shadow-lg"
              >
                <SmartImage
                  src={p.image}
                  alt={p.imageAlt}
                  ratio="aspect-[16/10]"
                  sizes="(min-width: 768px) 30vw, 100vw"
                  showLabel={false}
                  imgClassName="transition-transform duration-[900ms] ease-out motion-safe:group-hover:scale-[1.04]"
                />
                <div className="p-5">
                  <p className="eyebrow text-plum">Planned focus area</p>
                  <p className="mt-1 font-display text-2xl font-semibold text-indigo group-hover:underline">{p.title}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <CtaBand source={`program-${program.id}`} />
    </>
  );
}
