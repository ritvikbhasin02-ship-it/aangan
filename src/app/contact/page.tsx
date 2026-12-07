import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { contact } from "@/data/pages";
import { siteConfig } from "@/site.config";
import { PageHeader } from "@/components/PageHeader";
import { SubscribeForm } from "@/components/SubscribeForm";

export const metadata = pageMeta({
  title: contact.title,
  description: "How to reach the Aangan team while the trust is in formation.",
  path: "/contact",
});

export default function ContactPage() {
  const email = siteConfig.links.contactEmail;
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  return (
    <>
      <PageHeader eyebrow={contact.eyebrow} title={contact.title} lede={contact.lede} trail={[{ name: "Contact" }]} />
      <section className="wrap grid gap-12 pt-16 md:grid-cols-[1.1fr_1fr] md:gap-20 md:pt-24">
        <div>
          <h2 className="text-3xl sm:text-4xl">Write to us</h2>
          {valid ? (
            <>
              <p className="mt-5 max-w-xl text-lg text-ink-soft">{contact.withEmail}</p>
              <p className="mt-5">
                <a href={`mailto:${email}`} className="btn btn-solid">
                  {email}
                </a>
              </p>
            </>
          ) : (
            <p className="mt-5 max-w-xl text-lg text-ink-soft">{contact.withoutEmail}</p>
          )}
          <p className="mt-8 max-w-xl text-ink-soft">
            Aangan is a trust in formation and is not yet able to take calls or run an office. If you would like to
            hear from us rather than write, you can <Link href="/support#updates" className="text-indigo underline hover:text-plum">get updates</Link>.
          </p>
        </div>
        <div>
          <h2 className="text-3xl sm:text-4xl">What you can ask</h2>
          <ul className="mt-6 space-y-4">
            {contact.topics.map((t) => (
              <li key={t.title} className="rounded-2xl border border-indigo/15 bg-white p-6">
                <h3 className="text-xl">{t.title}</h3>
                <p className="mt-2 text-ink-soft">{t.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section aria-labelledby="c-up-h" className="wrap pt-20 md:pt-28">
        <div className="rounded-3xl bg-white p-8 sm:p-12 md:grid md:grid-cols-2 md:items-center md:gap-16">
          <div>
            <h2 id="c-up-h" className="text-3xl sm:text-4xl">Prefer to just hear from us?</h2>
            <p className="mt-4 max-w-md text-ink-soft">Leave your email and we will write when there is something real to share.</p>
          </div>
          <div className="mt-8 md:mt-0">
            <SubscribeForm source="contact" />
          </div>
        </div>
      </section>
    </>
  );
}
