export type NewsPost = {
  slug: string;
  title: string;
  excerpt: string;
  /** ISO date. TODO_REAL_DATA: confirm the real publish date. */
  date: string;
  image: string;
  imageAlt: string;
  body: string[];
};

export const newsPosts: NewsPost[] = [
  {
    slug: "aangan-is-in-formation",
    title: "Aangan is in formation",
    excerpt:
      "We've begun setting up a children's welfare trust funded by two businesses. Here's the idea and what's next.",
    // TODO_REAL_DATA: real publish date
    date: "2026-12-07",
    image: "/images/news-1.jpg",
    imageAlt: "A sunlit courtyard at the start of the day, with an open door and a row of small sandals",
    body: [
      "We've begun setting up a children's welfare trust funded by two businesses. Here's the idea and what's next.",
      "The idea is simple. Most small charities depend entirely on fundraising, which means the work can stop when the appeals slow down. Aangan is being set up to be funded first by a share of two working businesses' profits, so that steady support for children's education, nutrition, health and safe spaces doesn't wait for the next donation.",
      "We're in formation now. That means we are not yet registered, we are not collecting donations, and we have no programs running. We would rather say that plainly than let anyone assume otherwise.",
      "Six planned focus areas guide our thinking: education, nutrition, health, safe spaces, street dogs and warm clothes. Each is described on the Programs page, and each is marked as planned because none has begun.",
      "What's next: we'll complete the formal steps with professional advisers, and we'll publish each step here as it's done. If you'd like to hear when there is something real to share, you can leave your email on the Support page.",
    ],
  },
];

export function getPost(slug: string): NewsPost | undefined {
  return newsPosts.find((p) => p.slug === slug);
}
