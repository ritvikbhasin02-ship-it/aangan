import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, newsPosts } from "@/data/news";
import { pageMeta } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SmartImage } from "@/components/SmartImage";
import { Rule } from "@/components/Art";
import { CtaBand } from "@/components/CtaBand";

export function generateStaticParams() {
  return newsPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/news/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Not found" };
  return pageMeta({ title: post.title, description: post.excerpt, path: `/news/${post.slug}` });
}

export default async function NewsPostPage({ params }: PageProps<"/news/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const [lead, ...rest] = post.body;
  return (
    <>
      <header className="border-b border-indigo/10 bg-greige/60">
        <div className="wrap-narrow py-12 sm:py-16">
          <Breadcrumbs trail={[{ name: "News", href: "/news" }, { name: post.title }]} className="mb-8" />
          <p className="eyebrow text-plum">
            <time dateTime={post.date}>{post.date}</time>
          </p>
          <h1 className="mt-3 text-4xl sm:text-5xl md:text-6xl">{post.title}</h1>
          <Rule className="mt-6" />
        </div>
      </header>
      <article className="wrap-narrow pt-12">
        <SmartImage
          src={post.image}
          alt={post.imageAlt}
          ratio="aspect-[16/9]"
          sizes="(min-width: 768px) 48rem, 100vw"
          priority
          showLabel={false}
          className="rounded-2xl"
        />
        <p className="mt-10 font-display text-2xl leading-snug text-ink sm:text-3xl">{lead}</p>
        <div className="prose-aangan mt-8 text-ink-soft">
          {rest.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <p className="mt-6 flex flex-wrap gap-x-8 gap-y-2">
          <Link href="/news" className="link-u font-medium text-indigo">Back to news</Link>
          <Link href="/programs" className="link-u font-medium text-indigo">Read about the planned programs</Link>
        </p>
      </article>
      <CtaBand source="news-post" />
    </>
  );
}
