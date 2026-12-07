import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { news } from "@/data/pages";
import { newsPosts } from "@/data/news";
import { PageHeader } from "@/components/PageHeader";
import { SmartImage } from "@/components/SmartImage";
import { CtaBand } from "@/components/CtaBand";

export const metadata = pageMeta({
  title: news.title,
  description: "Updates from Aangan, a children's welfare trust in formation, as the trust is set up.",
  path: "/news",
});

export default function NewsPage() {
  return (
    <>
      <PageHeader eyebrow={news.eyebrow} title={news.title} lede={news.lede} trail={[{ name: "News" }]} />
      <section aria-label="Posts" className="wrap pt-16 md:pt-24">
        <ul className="grid gap-8">
          {newsPosts.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/news/${p.slug}`}
                className="group grid overflow-hidden rounded-2xl border border-indigo/15 bg-white no-underline md:grid-cols-[1.1fr_1fr]"
              >
                <SmartImage
                  src={p.image}
                  alt={p.imageAlt}
                  ratio="aspect-[16/10] md:aspect-auto"
                  className="md:min-h-72"
                  sizes="(min-width: 768px) 50vw, 100vw"
                  showLabel={false}
                  imgClassName="transition-transform duration-[900ms] ease-out motion-safe:group-hover:scale-[1.04]"
                />
                <div className="p-7 sm:p-10">
                  <p className="text-sm text-ink-soft">
                    <time dateTime={p.date}>{p.date}</time>
                  </p>
                  <h2 className="mt-3 text-3xl group-hover:underline sm:text-4xl">{p.title}</h2>
                  <p className="mt-4 text-ink-soft">{p.excerpt}</p>
                  <span className="mt-6 inline-block font-medium text-plum">
                    Read the post <span aria-hidden="true">&rarr;</span>
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-ink-soft">More posts will appear here as the formal steps are completed.</p>
      </section>
      <CtaBand source="news" />
    </>
  );
}
