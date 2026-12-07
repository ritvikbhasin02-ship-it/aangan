import { pageMeta } from "@/lib/seo";
import { foreign } from "@/data/pages";
import { PageHeader } from "@/components/PageHeader";

export const metadata = pageMeta({
  title: foreign.title,
  description: "Foreign contributions are not enabled. Please don't send foreign donations until this page says it's open.",
  path: "/foreign-donations",
});

export default function ForeignDonationsPage() {
  return (
    <>
      <PageHeader title={foreign.title} lede={foreign.lede} />
      <div className="mx-auto max-w-5xl px-5 py-14">
        <p className="max-w-3xl text-lg rounded-2xl border-l-4 border-plum bg-sage/10 p-6">{foreign.body}</p>
      </div>
    </>
  );
}
