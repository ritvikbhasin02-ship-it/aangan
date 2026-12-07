import Link from "next/link";
import type { Program } from "@/data/programs";
import { SmartImage } from "./SmartImage";
import { ProgramIcon } from "./Art";

export function ProgramCard({ program, priority = false }: { program: Program; priority?: boolean }) {
  return (
    <Link
      href={`/programs/${program.id}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-indigo/15 bg-white no-underline transition-shadow hover:shadow-lg"
    >
      <SmartImage
        src={program.image}
        alt={program.imageAlt}
        ratio="aspect-[4/3]"
        sizes="(min-width: 1024px) 28vw, (min-width: 640px) 45vw, 100vw"
        showLabel={false}
        priority={priority}
        imgClassName="transition-transform duration-[900ms] ease-out motion-safe:group-hover:scale-[1.04]"
      />
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-3">
          <ProgramIcon id={program.id} size={40} />
          <p className="rounded-full bg-sage-light px-3 py-0.5 text-sm font-medium text-ink">{program.status}</p>
        </div>
        <h3 className="mt-4 text-2xl group-hover:underline">{program.title}</h3>
        <p className="mt-2 flex-1 text-ink-soft">{program.description}</p>
        <span className="mt-5 font-medium text-plum">
          Read more<span className="sr-only"> about {program.title}</span> <span aria-hidden="true">&rarr;</span>
        </span>
      </div>
    </Link>
  );
}
