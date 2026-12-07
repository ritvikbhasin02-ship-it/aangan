import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";

export default function NotFound() {
  return (
    <>
      <PageHeader title="Page not found" lede="We couldn't find that page." />
      <div className="mx-auto max-w-5xl px-5 py-14">
        <Link href="/" className="text-indigo underline hover:text-plum">
          Back to the home page
        </Link>
      </div>
    </>
  );
}
