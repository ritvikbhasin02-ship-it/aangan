import { NextResponse, type NextRequest } from "next/server";
import { newsPosts } from "@/data/news";

/**
 * With Cache Components, unknown /news/[slug] pages would stream with a 200
 * status. Check the slug here so unknown posts get a real 404.
 */
export function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.split("/")[2] ?? "";
  if (!newsPosts.some((p) => p.slug === slug)) {
    return NextResponse.rewrite(new URL("/not-found-404", request.url));
  }
  return NextResponse.next();
}

export const config = { matcher: "/news/:slug" };
