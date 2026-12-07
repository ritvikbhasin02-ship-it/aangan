import Script from "next/script";
import { siteConfig } from "@/site.config";

/** Renders nothing unless NEXT_PUBLIC_GA_ID is set. */
export function Analytics() {
  const id = siteConfig.flags.gaId;
  if (!id || !/^[A-Za-z0-9_-]+$/.test(id)) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
      <Script id="ga-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${id}');`}
      </Script>
    </>
  );
}
