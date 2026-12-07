/** Native <details> accordion: keyboard and screen-reader friendly, no JS. */
export function Accordion({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-indigo/15 border-y border-indigo/15">
      {items.map((item) => (
        <details key={item.q} className="group">
          <summary className="flex cursor-pointer items-center justify-between gap-6 py-5 font-display text-xl font-semibold text-indigo sm:text-2xl">
            {item.q}
            <span aria-hidden="true" className="relative h-4 w-4 shrink-0 text-plum">
              <span className="absolute left-0 top-1/2 h-[2px] w-4 -translate-y-1/2 bg-current" />
              <span className="plus-v absolute left-1/2 top-0 h-4 w-[2px] -translate-x-1/2 bg-current" />
            </span>
          </summary>
          <p className="max-w-3xl pb-6 text-ink-soft">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
