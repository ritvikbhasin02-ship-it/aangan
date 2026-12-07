import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { news } from "@/data/pages";
import { newsPosts } from "@/data/news";
import { PageHeader } from "@/components/PageHeader";

export const metadata = pageMeta({
  title: news.title,
  description: "Updates from Aangan as the trust is set up.",
  path: "/news",
});

export default function NewsPage() {
  return (
    <>
      <PageHeader title={news.title} lede={news.lede} />
      <ul className="mx-auto max-w-5xl px-5 py-14 grid gap-6">
        {newsPosts.map((p) => (
          <li key={p.slug} className="rounded-2xl border border-indigo/20 p-7">
            <p className="text-sm text-ink/80">
              <time dateTime={p.date}>{p.date}</time>
            </p>
            <h2 className="mt-1 text-2xl font-semibold">
              <Link href={`/news/${p.slug}`} className="text-indigo no-underline hover:text-plum hover:underline">
                {p.title}
              </Link>
            </h2>
            <p className="mt-2 max-w-2xl">{p.excerpt}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
