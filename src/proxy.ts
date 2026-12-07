import { NextResponse, type NextRequest } from "next/server";
import { newsPosts } from "@/data/news";
import { programs } from "@/data/programs";

/**
 * With Cache Components, unknown dynamic pages would stream with a 200
 * status. Check the slug here so unknown /news/[slug] and /programs/[slug]
 * pages get a real 404.
 */
export function proxy(request: NextRequest) {
  const [, section, slug = ""] = request.nextUrl.pathname.split("/");
  const known =
    section === "news"
      ? newsPosts.some((p) => p.slug === slug)
      : section === "programs"
        ? programs.some((p) => p.id === slug)
        : true;
  if (!known) {
    return NextResponse.rewrite(new URL("/not-found-404", request.url));
  }
  return NextResponse.next();
}

export const config = { matcher: ["/news/:slug", "/programs/:slug"] };
