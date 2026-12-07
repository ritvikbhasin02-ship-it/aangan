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
      <PageHeader title={support.title} lede={support.lede} />
      <div className="mx-auto max-w-5xl px-5 py-14">
        {gateOpen ? (
          <p className="max-w-3xl text-lg">{support.liveBody}</p>
        ) : (
          <>
            <p className="max-w-3xl text-lg">{support.prelaunchBody}</p>
            <div className="mt-8">
              <SubscribeForm source="support" />
            </div>
          </>
        )}
      </div>
    </>
  );
}
