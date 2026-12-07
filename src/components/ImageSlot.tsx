/**
 * Labelled placeholder for a future photograph or illustration.
 * No images are bundled: supply licensed/commissioned art and consented photos only.
 */
export function ImageSlot({
  label,
  note,
  ratio = "aspect-[4/3]",
}: {
  label: string;
  note: string;
  ratio?: string;
}) {
  return (
    <figure
      className={`${ratio} w-full rounded-2xl border-2 border-dashed border-indigo/40 bg-sage/15 flex items-center justify-center p-6 text-center`}
    >
      <figcaption>
        <span className="block font-display text-lg text-indigo">Image slot: {label}</span>
        <span className="block mt-1 text-sm text-ink/80">{note}</span>
        {/* TODO_REAL_DATA: replace this slot with approved imagery (no stock photos; consent required for any child) */}
      </figcaption>
    </figure>
  );
}
