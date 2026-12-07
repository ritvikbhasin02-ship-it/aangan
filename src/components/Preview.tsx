import { siteConfig } from "@/site.config";

export function PreviewRibbon() {
  if (!siteConfig.flags.isPreview) return null;
  return (
    <div role="note" className="bg-plum text-cream text-sm">
      <p className="mx-auto max-w-5xl px-5 py-2">
        <strong className="font-semibold uppercase tracking-wide">Preview</strong>
        <span className="ml-2">This site is not public yet. Content is placeholder.</span>
      </p>
    </div>
  );
}
