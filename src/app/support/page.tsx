import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { support } from "@/data/pages";
import { donationGate } from "@/lib/payments";
import { PageHeader } from "@/components/PageHeader";
import { SubscribeForm } from "@/components/SubscribeForm";

export const metadata = pageMeta({
  title: support.title,
  description: "Donations aren't open yet. Leave your email and we'll tell you when.",
  path: "/support",
});

export default function SupportPage() {
  // Only a fully-open gate (live + keys + flag) changes this page. Even then no
  // donation form is shown until the gateway integration exists.
  const gateOpen = donationGate().open;
  return (
    <>
      <PageHeader eyebrow={support.eyebrow} title={support.title} lede={support.lede} trail={[{ name: "Support" }]} />

      {gateOpen ? (
        <section className="wrap pt-16 md:pt-24">
          <p className="max-w-3xl text-lg">{support.liveBody}</p>
        </section>
      ) : (
        <>
          <section id="updates" aria-labelledby="updates-h" className="wrap scroll-mt-24 pt-16 md:pt-24">
            <div className="grid items-start gap-10 rounded-3xl bg-white p-8 sm:p-12 md:grid-cols-2 md:gap-16">
              <div>
                <p className="eyebrow text-plum">Not open yet</p>
                <h2 id="updates-h" className="mt-3 text-4xl sm:text-5xl">Get updates</h2>
                <p className="mt-5 text-lg text-ink-soft">{support.prelaunchBody}</p>
              </div>
              <SubscribeForm source="support" />
            </div>
          </section>

          <section aria-labelledby="now-h" className="wrap pt-20 md:pt-28">
            <h2 id="now-h" className="text-4xl sm:text-5xl">{support.now.heading}</h2>
            <ul className="mt-10 grid gap-6 md:grid-cols-3">
              {support.now.items.map((item, i) => (
                <li key={item.title} className="rounded-2xl border border-indigo/15 bg-white p-7">
                  <p className="eyebrow text-plum">0{i + 1}</p>
                  <h3 className="mt-2 text-2xl">{item.title}</h3>
                  <p className="mt-3 text-ink-soft">{item.body}</p>
                </li>
              ))}
            </ul>
            <p className="mt-8 flex flex-wrap gap-x-8 gap-y-2">
              <Link href="/programs" className="link-u font-medium text-indigo">Programs</Link>
              <Link href="/transparency" className="link-u font-medium text-indigo">Transparency</Link>
              <Link href="/funded-by" className="link-u font-medium text-indigo">Funded by</Link>
            </p>
          </section>

          <section aria-labelledby="later-h" className="on-dark mt-20 bg-indigo py-16 text-white md:mt-28 md:py-24">
            <div className="wrap grid gap-8 md:grid-cols-[1fr_1.4fr] md:gap-20">
              <h2 id="later-h" className="text-4xl">{support.later.heading}</h2>
              <div>
                <p className="text-lg text-white">{support.later.body}</p>
                <p className="mt-5 text-white">
                  Reading from abroad? Please see{" "}
                  <Link href="/foreign-donations" className="underline hover:text-sage-light">Foreign donations</Link>.
                </p>
              </div>
            </div>
          </section>
        </>
      )}
    </>
  );
}
