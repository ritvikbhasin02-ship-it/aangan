import { pageMeta } from "@/lib/seo";
import { fundedBy } from "@/data/pages";
import { PageHeader } from "@/components/PageHeader";
import { FunderCards } from "@/components/FunderCards";

export const metadata = pageMeta({
  title: fundedBy.title,
  description: "Aangan is funded first by a share of the profits of two working businesses, Zari and Good Dog.",
  path: "/funded-by",
});

export default function FundedByPage() {
  return (
    <>
      <PageHeader title={fundedBy.title} lede={fundedBy.lede} />
      <div className="mx-auto max-w-5xl px-5 py-14">
        <div className="max-w-3xl space-y-4 text-lg">
          {fundedBy.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <div className="mt-10">
          <FunderCards />
        </div>
      </div>
    </>
  );
}
