import { Breadcrumbs } from "./Breadcrumbs";
import { Rule } from "./Art";

export function PageHeader({
  eyebrow,
  title,
  lede,
  trail,
}: {
  eyebrow?: string;
  title: string;
  lede?: string;
  trail?: { name: string; href?: string }[];
}) {
  return (
    <header className="border-b border-indigo/10 bg-greige/60">
      <div className="wrap py-12 sm:py-16 md:py-20">
        {trail && <Breadcrumbs trail={trail} className="mb-8" />}
        {eyebrow && <p className="eyebrow text-plum">{eyebrow}</p>}
        <h1 className="mt-3 max-w-4xl text-4xl sm:text-5xl md:text-6xl">{title}</h1>
        <Rule className="mt-6" />
        {lede && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft sm:text-xl">{lede}</p>}
      </div>
    </header>
  );
}
