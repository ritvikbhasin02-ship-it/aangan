import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, newsPosts } from "@/data/news";
import { pageMeta } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { ImageSlot } from "@/components/ImageSlot";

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
  return (
    <>
      <PageHeader title={post.title} />
      <article className="mx-auto max-w-3xl px-5 py-14">
        <p className="text-sm text-ink/80">
          <time dateTime={post.date}>{post.date}</time>
        </p>
        <div className="mt-6 space-y-5 text-lg">
          {post.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <div className="mt-10">
          <ImageSlot label="Post illustration" note="Optional. Commissioned art only." ratio="aspect-[16/7]" />
        </div>
        <p className="mt-10">
          <Link href="/news" className="text-indigo underline hover:text-plum">
            Back to news
          </Link>
        </p>
      </article>
    </>
  );
}
