import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { programs } from "@/data/programs";

export default function NotFound() {
  return (
    <>
      <PageHeader title="Page not found" lede="We couldn't find that page. It may have moved, or it may not exist yet." />
      <div className="wrap py-14">
        <p className="font-display text-2xl text-indigo">Where would you like to go?</p>
        <ul className="mt-6 flex flex-wrap gap-4">
          <li><Link href="/" className="btn btn-solid">Home</Link></li>
          <li><Link href="/about" className="btn btn-line">About</Link></li>
          <li><Link href="/programs" className="btn btn-line">Programs</Link></li>
          <li><Link href="/transparency" className="btn btn-line">Transparency</Link></li>
        </ul>
        <p className="mt-8 text-ink-soft">
          Planned focus areas:{" "}
          {programs.map((p, i) => (
            <span key={p.id}>
              <Link href={`/programs/${p.id}`} className="text-indigo underline hover:text-plum">{p.title}</Link>
              {i < programs.length - 1 ? ", " : "."}
            </span>
          ))}
        </p>
      </div>
    </>
  );
}
