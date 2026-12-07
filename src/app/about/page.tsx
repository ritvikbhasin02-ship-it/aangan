import { pageMeta } from "@/lib/seo";
import { about } from "@/data/pages";
import { PageHeader } from "@/components/PageHeader";
import { ImageSlot } from "@/components/ImageSlot";

export const metadata = pageMeta({
  title: about.title,
  description: "Aangan is a children's welfare trust being set up by its founders, and is in formation.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHeader title={about.title} lede={about.lede} />
      <div className="mx-auto max-w-5xl px-5 py-14 grid gap-10 md:grid-cols-[1.4fr_1fr]">
        <div className="space-y-5 text-lg">
          {about.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <ImageSlot label="Founders' note or illustration" note="Commissioned artwork or an approved photograph goes here." />
      </div>
    </>
  );
}
