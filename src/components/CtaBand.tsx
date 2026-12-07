import { SubscribeForm } from "./SubscribeForm";

/** Closing "Get updates" band used at the foot of inner pages. */
export function CtaBand({
  heading = "Hear when there is something real to share",
  body = "Aangan is in formation. Leave your email and we will write when there is news. Nothing more.",
  source = "page",
}: {
  heading?: string;
  body?: string;
  source?: string;
}) {
  return (
    <section aria-labelledby={`cta-${source}-h`} className="mt-24 bg-greige md:mt-28">
      <div className="wrap grid items-center gap-10 py-16 md:grid-cols-2 md:py-20">
        <div>
          <p className="eyebrow text-plum">Get updates</p>
          <h2 id={`cta-${source}-h`} className="mt-3 text-3xl sm:text-4xl">
            {heading}
          </h2>
          <p className="mt-4 max-w-md text-ink-soft">{body}</p>
        </div>
        <SubscribeForm source={source} />
      </div>
    </section>
  );
}
