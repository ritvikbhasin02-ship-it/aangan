import { pageMeta } from "@/lib/seo";
import { trustees } from "@/data/pages";
import { PageHeader } from "@/components/PageHeader";

export const metadata = pageMeta({
  title: trustees.title,
  description: "Trustees will be named here after registration.",
  path: "/trustees",
});

export default function TrusteesPage() {
  return (
    <>
      <PageHeader title={trustees.title} lede={trustees.lede} />
      <div className="mx-auto max-w-5xl px-5 py-14">
        <p className="max-w-3xl text-lg">{trustees.body}</p>
      </div>
    </>
  );
}
