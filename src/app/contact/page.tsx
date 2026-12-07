import { pageMeta } from "@/lib/seo";
import { contact } from "@/data/pages";
import { siteConfig } from "@/site.config";
import { PageHeader } from "@/components/PageHeader";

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
      <PageHeader title={contact.title} lede={contact.lede} />
      <div className="mx-auto max-w-5xl px-5 py-14">
        {valid ? (
          <>
            <p className="max-w-3xl text-lg">{contact.withEmail}</p>
            <p className="mt-4 text-lg">
              <a href={`mailto:${email}`} className="font-medium text-indigo underline hover:text-plum">
                {email}
              </a>
            </p>
          </>
        ) : (
          <p className="max-w-3xl text-lg">{contact.withoutEmail}</p>
        )}
      </div>
    </>
  );
}
